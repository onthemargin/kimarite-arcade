# Kimarite Arcade

Every way to win a sumo bout — the 82 winning techniques (kimarite) and the 5 non-technique
wins — as pixel-art replays you can watch at full speed, in slow motion, or frame by frame,
with a plain-English explanation of each. Made for people who are new to sumo.

Static site: plain HTML, CSS and JavaScript drawing on a canvas. No build step, no
dependencies, no image or video files. Serve `public/` with any web server.

## How it works

- `public/catalog.js` — all 87 moves with plain English names, grouped in 7 categories, and
  the list of moves that have an animation (`READY`).
- `public/rig.js` — a wrestler is a pose (a handful of joint angles). `solve()` turns a pose
  into joint positions and rests the body on the ground; `sample()` blends between key poses.
- `public/raster.js` — draws the hall and both wrestlers into a 176 x 104 buffer of palette
  colours, with a one-pixel outline round every body part.
- `public/player.js` — loop timing: hold the stance, play the move, hold the finish.
- `public/moves/<id>.js` — one file per move: key poses, captions, and one sentence saying
  what happens. Blue (a) always wins; red (b) always loses.
- `public/app.js` — the page.

## Adding a move

Add `public/moves/<id>.js` (copy `yorikiri.js`), add the id to `READY` in `catalog.js`, and
run the tests. `tests/contract.js` checks every move file: both wrestlers start on their
feet inside the ring, nobody leaves the screen, the winner never touches down or steps out
first, and red ends the way `result` says (`out` of the ring, or `down` on the clay).

## Tests

    npm test

## Credits

All drawings, animation and wording are original. The move names and their grouping are the
standard list used in professional sumo. MIT licence.
