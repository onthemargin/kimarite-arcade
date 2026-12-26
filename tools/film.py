#!/usr/bin/env python3
"""Make the cartoon video for one or more moves.

    tools/film.py [--jobs N] [--redo keys|clips|join] <id> [<id> ...]

For each move: render the pixel animation's mid and finish frames as pose guides, have an
image model redraw them in the cartoon style of tools/ref/start.jpg, have a video model
animate start -> mid (4 s) and mid -> finish (3 s), and join the two clips into
public/video/<id>.mp4 (silent, 768x432, about 170 KB).

Each step is skipped when its output already exists in the work folder (.film/<id>/, not
committed), so a failed run can simply be started again. Runs on a Google Cloud VM: the
access token and project come from the metadata server. Needs node and ffmpeg.
"""
import base64, json, os, subprocess, sys, threading, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
REF = os.path.join(HERE, 'ref', 'start.jpg')
# The first image model is preferred; when it is out of capacity the next one is tried.
IMAGE_MODELS, VIDEO_MODEL = ('gemini-nano-banana-3', 'gemini-3.1-flash-image', 'gemini-3-pro-image'), 'gemini-omni-1.2-flash'
CLIP_SECONDS = (4, 3)
CHECK_MODEL = 'gemini-3.8-flash'   # counts the people in each key picture
# The models are rate limited: however many moves are in flight, only this many calls run at once.
IMAGE_CALLS, VIDEO_CALLS = threading.Semaphore(4), threading.Semaphore(6)
TRIES, WAIT = 150, 8   # a rate-limited call is tried again every 8 s for up to 20 minutes


def meta(path):
    r = urllib.request.Request('http://metadata.google.internal/computeMetadata/v1/' + path, headers={'Metadata-Flavor': 'Google'})
    return urllib.request.urlopen(r, timeout=10).read().decode()


def call(url, body=None, timeout=240, tries=None):
    """POST (or GET when body is None) with a fresh token; retries on rate limits and server errors."""
    tries = tries or TRIES
    for attempt in range(tries):
        tok = json.loads(meta('instance/service-accounts/default/token'))['access_token']
        req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None,
                                     headers={'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json'})
        try:
            return json.load(urllib.request.urlopen(req, timeout=timeout))
        except urllib.error.HTTPError as e:
            text = e.read().decode()[:500].replace(PROJECT, 'PROJECT')
            if e.code not in (429, 500, 502, 503, 504) or attempt == tries - 1:
                raise RuntimeError('HTTP %d %s' % (e.code, text))
            if os.environ.get('FILM_DEBUG'):
                print(time.strftime('%H:%M:%S'), 'retry', e.code, url.rsplit('/', 1)[-1][:40], text[:160].replace('\n', ' '), file=sys.stderr, flush=True)
        except (urllib.error.URLError, TimeoutError) as e:
            if attempt == tries - 1:
                raise RuntimeError(str(e))
        time.sleep(WAIT)


PROJECT = meta('project/project-id')
b64 = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
run = lambda *cmd: subprocess.run(cmd, check=True, capture_output=True)


def to_jpeg(raw, out):
    tmp = out + '.raw'
    open(tmp, 'wb').write(raw)
    run('ffmpeg', '-v', 'error', '-y', '-i', tmp, '-q:v', '3', '-f', 'image2', out + '.part')
    os.replace(out + '.part', out)
    os.remove(tmp)


def pose_guide(mid, t, out):
    ppm = out + '.ppm'
    run('node', os.path.join(HERE, 'frame.js'), mid, str(t), ppm)
    run('ffmpeg', '-v', 'error', '-y', '-i', ppm, '-vf', 'scale=iw*6:ih*6:flags=neighbor', out)
    os.remove(ppm)


def key_image(guide, out, desc):
    parts = [
        {"text": "IMAGE A (character and style sheet): two cartoon sumo wrestlers in an arena. Use these exact characters, drawing style, colours and background."},
        {"inlineData": {"mimeType": "image/jpeg", "data": b64(REF)}},
        {"text": "IMAGE B (pose guide, crude pixel art): shows where each wrestler stands and how every limb is placed in the NEW frame."},
        {"inlineData": {"mimeType": "image/png", "data": b64(guide)}},
        {"text": "Draw a NEW frame of the same cartoon: the characters, style and arena of IMAGE A, but posed and positioned exactly as in IMAGE B. "
                 + desc + " Match IMAGE B's horizontal positions precisely; do NOT reuse the pose or position from IMAGE A. "
                 "The wrestler in the blue belt is the one who starts on the left in IMAGE A; the wrestler in the red belt starts on the right. "
                 "The raised clay ring, its two straw bales, the purple canopy and the crowd stay exactly where they are in IMAGE A. "
                 "Same fixed side-on camera and framing as IMAGE A. Both wrestlers fully visible. No text. "
                 "There are EXACTLY TWO people in the picture: one wrestler in a blue belt and one in a red belt. "
                 "Each wrestler appears once, where IMAGE B puts him; do not also leave a copy of a wrestler where he stood in IMAGE A."}]
    body = {"contents": [{"role": "user", "parts": parts}],
            "generationConfig": {"responseModalities": ["TEXT", "IMAGE"], "imageConfig": {"aspectRatio": "16:9", "imageSize": "1K"}}}
    for round_ in range(20):
        for model in IMAGE_MODELS:
            url = f"https://aiplatform.googleapis.com/v1/projects/{PROJECT}/locations/global/publishers/google/models/{model}:generateContent"
            try:
                d = call(url, body, tries=2)
            except RuntimeError as e:
                if 'HTTP 429' not in str(e):
                    raise
                continue
            for p in (d.get('candidates') or [{}])[0].get('content', {}).get('parts', []):
                if 'inlineData' in p:
                    to_jpeg(base64.b64decode(p['inlineData']['data']), out + '.try.jpg')
                    if count_people(out + '.try.jpg') != 2:   # the image model sometimes leaves a copy of a wrestler behind
                        os.remove(out + '.try.jpg')
                        break
                    os.replace(out + '.try.jpg', out)
                    return dict(d.get('usageMetadata', {}), model=model)
        time.sleep(WAIT)
    raise RuntimeError('image model returned no picture')


def count_people(jpg):
    """How many people a text model sees in a picture; -1 when it cannot say."""
    body = {"contents": [{"role": "user", "parts": [
        {"inlineData": {"mimeType": "image/jpeg", "data": b64(jpg)}},
        {"text": "Count the sumo wrestlers drawn in the foreground of this cartoon (ignore the crowd silhouettes in the background). Answer with the number only."}]}]}
    url = f"https://aiplatform.googleapis.com/v1/projects/{PROJECT}/locations/global/publishers/google/models/{CHECK_MODEL}:generateContent"
    try:
        d = call(url, body)
        text = ''.join(p.get('text', '') for p in d['candidates'][0]['content']['parts'])
        return int(''.join(c for c in text if c.isdigit())[:1] or -1)
    except (RuntimeError, KeyError, IndexError, ValueError):
        return -1


def find_video(o):
    if isinstance(o, dict):
        if o.get('type') == 'video' and 'data' in o:
            return o['data']
        o = list(o.values())
    if isinstance(o, list):
        for v in o:
            r = find_video(v)
            if r:
                return r
    return None


def clip(first, last, out, prompt, seconds):
    img = lambda p: {"type": "image", "data": b64(p), "mime_type": "image/jpeg"}
    body = {"model": VIDEO_MODEL, "background": True,
            "input": [{"type": "text", "text": "2D cartoon animation, fixed side-on camera that never moves, pans or zooms. Start exactly on the first image and end exactly on the second image. "
                       + prompt + " Heavy, weighty, believable motion at natural speed. Keep both characters, the drawing style, the ring and the background identical throughout. No cuts, no text, no new people."},
                      img(first), img(last)],
            "response_format": [{"type": "video", "delivery": "inline", "aspect_ratio": "16:9", "resolution": "720p", "duration": "%ds" % seconds}],
            "generation_config": {"video_config": {"task": "image_to_video"}}}
    base = f"https://aiplatform.googleapis.com/v1beta1/projects/{PROJECT}/locations/global/interactions"
    for _ in range(2):
        d = call(base, body)
        t0 = time.time()
        while d.get('status') in ('in_progress', 'queued', 'pending') and time.time() - t0 < 600:
            time.sleep(10)
            d = call(base + '/' + d['id'])
        data = find_video(d)
        if data:
            open(out + '.part', 'wb').write(base64.b64decode(data))
            os.replace(out + '.part', out)
            return d.get('usage', {})
        last_status = json.dumps(d)[:300].replace(PROJECT, 'PROJECT')
    raise RuntimeError('video model returned no video: ' + last_status)


def join(c1, c2, out):
    # 768x432 at this quality is about 170 KB a move, half the size of 960x540, with no visible
    # loss on flat cartoon shading; the player is never wider than about 620 CSS pixels.
    f = ''.join('[%d:v]trim=duration=%d,setpts=PTS-STARTPTS,fps=24,scale=768:432:flags=lanczos,setsar=1[v%d];' % (i, s, i) for i, s in enumerate(CLIP_SECONDS))
    for crf in (30, 33, 36):
        run('ffmpeg', '-v', 'error', '-y', '-i', c1, '-i', c2, '-filter_complex', f + '[v0][v1]concat=n=2:v=1:a=0[v]',
            '-map', '[v]', '-an', '-c:v', 'libx264', '-preset', 'veryslow', '-tune', 'animation', '-crf', str(crf), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-f', 'mp4', out + '.part')
        if os.path.getsize(out + '.part') < 1.9 * 1024 * 1024:
            os.replace(out + '.part', out)
            return
    raise RuntimeError('joined video is over 2 MB')


def film(mid_id, redo):
    work = os.path.join(ROOT, '.film', mid_id)
    os.makedirs(work, exist_ok=True)
    w = lambda name: os.path.join(work, name)
    need = lambda name, step: step in redo or not os.path.exists(w(name))
    log = []
    out = os.path.join(ROOT, 'public', 'video', mid_id + '.mp4')
    if os.path.exists(out) and not redo and not os.path.exists(w('c1.mp4')):
        print('kept ', mid_id, '(has a video and no work files; use --redo keys to remake it)', flush=True)
        return True
    try:
        shots = json.load(open(os.path.join(HERE, 'shots', mid_id + '.json')))
        t_mid = json.loads(subprocess.run(['node', '-e', "console.log(JSON.stringify(require(process.argv[1]).video.t))",
                                           os.path.join(ROOT, 'public', 'moves', mid_id + '.js')], check=True, capture_output=True).stdout)[1]
        for name, t, desc in (('mid', t_mid, shots['midPose']), ('end', 1, shots['endPose'])):
            if need(name + '.jpg', 'keys'):
                pose_guide(mid_id, t, w(name + '.png'))
                with IMAGE_CALLS:
                    log.append(('image', key_image(w(name + '.png'), w(name + '.jpg'), desc)))
        made = False
        for name, a, b, prompt, secs in (('c1.mp4', REF, w('mid.jpg'), shots['clip1'], CLIP_SECONDS[0]),
                                        ('c2.mp4', w('mid.jpg'), w('end.jpg'), shots['clip2'], CLIP_SECONDS[1])):
            if need(name, 'clips') or 'keys' in redo:
                with VIDEO_CALLS:
                    log.append(('video', clip(a, b, w(name), prompt, secs)))
                made = True
        if made or 'join' in redo or not os.path.exists(out):
            join(w('c1.mp4'), w('c2.mp4'), out)   # --redo join: encode again from the kept clips, no model calls
        json.dump(log, open(w('usage.json'), 'a'))
        print('done ', mid_id, os.path.getsize(out) // 1024, 'KB', flush=True)
        return True
    except Exception as e:   # one move failing must not stop the others
        err = e.stderr.decode()[-300:] if isinstance(e, subprocess.CalledProcessError) else str(e)
        print('FAIL ', mid_id, err.replace('\n', ' '), flush=True)
        return False


if __name__ == '__main__':
    args, jobs, redo = sys.argv[1:], 1, set()
    while args and args[0].startswith('--'):
        flag, value = args[0], args[1]
        args = args[2:]
        if flag == '--jobs': jobs = int(value)
        elif flag == '--redo': redo.add(value)
        else: sys.exit('unknown option ' + flag)
    if not args:
        sys.exit(__doc__)
    with ThreadPoolExecutor(jobs) as pool:
        ok = list(pool.map(lambda i: film(i, redo), args))
    sys.exit(0 if all(ok) else 1)
