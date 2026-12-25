# Kimarite Arcade

See exactly how a sumo bout is won. Sumo has 87 named ways to win: 82 winning techniques
(kimarite) and 5 non-technique wins. Each one here is a short cartoon that plays on a loop,
captioned in plain English, with one sentence on what happens and what to watch for. Made
for people who are new to sumo. Blue always wins, red always loses.

Two moves are ready so far (yorikiri and uwatenage); the rest are listed as coming soon.

There are no player controls. A move plays, an end card names it for a couple of seconds,
and it plays again. One move is always selected when the page opens; the list of all 87
can be searched by name and narrowed by group.

Static site: plain HTML, CSS and JavaScript. No build step, no dependencies. The only media
files are the cartoon clips in `public/video/`.

```
npm test                                # node --test, needs Node 20+
python3 -m http.server -d public 8000   # then open localhost:8000
```

## How it works

- `public/catalog.js` — all 87 moves with plain English names, grouped in 7 categories; the
  list of moves that can be watched (`READY`); `pick()` chooses the move to show and `find()`
  searches and filters the list.
- `public/moves/<id>.js` — one file per move: key poses, captions, and one sentence saying
  what happens. Blue (a) always wins; red (b) always loses.
- `public/video/<id>.mp4` — the cartoon of a move: AI-generated clips between key poses
  taken from the pixel animation, joined into one silent 960x540 video under 2 MB. A move
  file declares it with `video: { at, t }`, which maps the video's timeline to the move's so
  the captions stay in step.
- `public/rig.js` — a wrestler is a pose (a handful of joint angles). `solve()` turns a pose
  into joint positions and rests the body on the ground; `sample()` blends between key poses.
- `public/raster.js` — draws the hall and both wrestlers into a 176 x 104 buffer of palette
  colours. This pixel animation is the source for the cartoon's key frames, and the page
  shows it in place of a video that cannot play.
- `public/player.js` — loop timing: hold the stance, play the move, hold the end card.
- `public/app.js` — the page.

The page runs under a strict Content-Security-Policy: scripts, styles and video from the
same origin only, no inline scripts, no data: URIs.

## Adding a move

Add `public/moves/<id>.js` (copy `yorikiri.js`), add the id to `READY` in `catalog.js`, and
run the tests. `tests/contract.js` checks every move file: both wrestlers start on their
feet inside the ring, nobody leaves the screen, the winner never touches down or steps out
first, and red ends the way `result` says (`out` of the ring, or `down` on the clay). A move
that declares `video` must ship `public/video/<id>.mp4`, and the other way round.

## Credits

The pixel animation and all wording are original. The cartoon clips are AI-generated from
that pixel animation. The move names and their grouping are the standard list used in
professional sumo.

Licensed under the MIT license; see `LICENSE`.
