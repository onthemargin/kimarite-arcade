# Kimarite Arcade

See exactly how a sumo bout is won. Sumo has 87 named ways to win: 82 winning techniques
(kimarite) and 5 non-technique wins. Each one here is a short cartoon that plays on a loop,
captioned in plain English, with one sentence on what happens and what to watch for. Made
for people who are new to sumo. Blue always wins, red always loses.

All 87 have their cartoon.

There are no player controls. A move plays, an end card names it for a couple of seconds,
and it plays again. One move is always selected when the page opens (yorikiri, the force
out, which ends more bouts than any other). The choices sit beside the cartoon: one flag
per group of moves, with only the chosen group laid out, so on a wide screen the whole page
fits without scrolling.

Static site: plain HTML, CSS and JavaScript. No build step, no dependencies. The only media
files are the cartoon clips in `public/video/` and one small font in `public/fonts/`.

```
npm test                                # node --test, needs Node 20+
python3 -m http.server -d public 8000   # then open localhost:8000
```

## How it works

- `public/catalog.js` — all 87 moves with plain English names, grouped in 7 categories; the
  list of moves that can be watched (`READY`); `pick()` chooses the move to show and `find()`
  narrows the list; `shelf()` lays it out by category.
- `public/moves/<id>.js` — one file per move: key poses, captions, and one sentence saying
  what happens. Blue (a) always wins; red (b) always loses.
- `public/video/<id>.mp4` — the cartoon of a move: AI-generated clips between key poses
  taken from the pixel animation, joined into one silent 768x432 video of about 150 KB. A move
  file declares it with `video: { at, t }`, which maps the video's timeline to the move's so
  the captions stay in step.
- `public/rig.js` — a wrestler is a pose (a handful of joint angles). `solve()` turns a pose
  into joint positions and rests the body on the ground; `sample()` blends between key poses.
- `public/raster.js` — draws the hall and both wrestlers into a 176 x 104 buffer of palette
  colours. This pixel animation is the source for the cartoon's key frames, and the page
  shows it in place of a video that cannot play.
- `public/player.js` — loop timing (hold the stance, play the move, hold the end card) and
  what the screen shows: a short wait while a cartoon loads, never the pixel animation first.
- `public/app.js` — the page.

The page runs under a strict Content-Security-Policy: scripts, styles and video from the
same origin only, no inline scripts, no data: URIs.

## Making a move and its video

1. Write `public/moves/<id>.js` (copy `yorikiri.js`): key poses, captions, one sentence on
   what happens. `node tools/check.js <id>` holds it to `tests/contract.js`: both wrestlers
   start on their feet inside the ring, nobody leaves the screen, the winner never touches
   down or steps out first, and red ends the way `result` says (`out` of the ring, or `down`
   on the clay). `tools/sheet.sh <id> out.png` puts eight frames on one sheet to look at.
2. Write `tools/shots/<id>.json`: what the picture shows half way and at the finish, and
   what happens in each of the two clips.
3. `tools/film.py <id>` makes `public/video/<id>.mp4`. It renders the mid and finish frames
   of the pixel animation as pose guides, has an image model redraw them in the style of
   `tools/ref/start.jpg`, has a video model animate start to mid (4 s) and mid to finish
   (3 s), and joins the clips. It runs on a Google Cloud VM with access to Vertex AI, costs
   well under a dollar a move, and can be started again after a failure: finished steps are
   kept in `.film/`. `tools/sheet.sh --video <id> out.png` shows eight frames of the result;
   `tools/film.py --redo clips <id>` takes the clips again when the motion came out wrong.

A move is listed as playable when its id is in `READY` in `catalog.js`; add it there once
its video is in `public/video/` and you have watched it.

## Credits

The code, the pixel animation and all wording are original. The cartoon clips and the
reference picture in `tools/ref/` are AI-generated (Google Gemini image and video models)
from that pixel animation; the wrestlers are invented characters, not real people. The
reference picture carries Google's content credentials marking it as AI-generated. The move names and their grouping are the standard list used in
professional sumo.

Headings are set in Dela Gothic One (a Latin subset, in `public/fonts/`), copyright the Dela
Gothic Project Authors, under the SIL Open Font License 1.1; its licence is beside the file.

Everything else is licensed under the MIT license; see `LICENSE`.
