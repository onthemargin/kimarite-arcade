# Kimarite Arcade

A static site that shows every way to win a sumo bout (the 82 kimarite and the 5 non-technique
wins) as a short looping cartoon with plain-English captions, for people new to sumo. Plain
HTML, CSS and JavaScript in `public/`. No build step, no dependencies, no server code.

## Commands

    npm test                                  # all tests (node --test, Node 20+); must pass before every commit
    node tools/check.js <id> [<id> ...]       # hold move files to the move contract
    tools/sheet.sh <id> out.png               # eight frames of a move's pixel animation (needs ffmpeg)
    tools/sheet.sh --video <id> out.png       # eight frames of a move's cartoon video (needs ffmpeg)
    python3 -m http.server -d public 8000     # run the site locally

## Layout

- `public/index.html`, `style.css`, `app.js` — the page: value proposition, the player (no
  controls: the cartoon plays, an end card names the move, it plays again), the list of moves by category.
- `public/catalog.js` — the 87 moves, 7 categories, `READY` (moves that are playable),
  `pick()` (which move is selected) and `find()` and `shelf()` (the list by category). No DOM.
- `public/player.js` — timing and what the screen shows (`screen()`). No DOM.
- `public/rig.js`, `public/raster.js` — the pixel animation: poses to joints, joints to pixels. No DOM.
- `public/moves/<id>.js` — one file per move: key poses, captions, `what`, `watch`, `video`.
- `public/video/<id>.mp4` — the cartoon for each move.
- `tools/shots/<id>.json` — the descriptions the video pipeline uses for each move.
- `tools/film.py` — makes a move's video. See "What needs the owner's machine".
- `tests/` — `contract.js` is the contract every move file must meet.

## UI changes

Most work here is on the look and layout. That is three files: `public/index.html`
(structure), `public/style.css` (all styling) and `public/app.js` (wiring).

- The look is a night at the sumo hall drawn like the cartoon: an arena-dark page, a paper
  board for the choices, ink outlines with hard offset shadows, one flag colour per category.
  Colours and the two type stacks are CSS variables at the top of `style.css`; change a token
  before adding a colour. Headings use the bundled display font (`public/fonts/`, Dela Gothic
  One, Latin subset, SIL Open Font License, its licence beside it); body text is the system font.
- The choices: one flag button per category, nothing else (no search box, no other filter).
  Only the chosen category's moves are laid out (`shelf()` in `catalog.js` decides which).
- The headline block carries the pitch and, under it, how a bout is won and what a kimarite
  is. That explanation appears once, there.
- Three layouts: a phone held upright (the cartoon sticks to the top; the choices follow the
  move's description), a short or landscape phone (nothing sticks), and 900 px and wider: one
  page that does not scroll, choices on the left, cartoon on the right. On a wide screen every
  category must fit without scrolling at 1366x768; check that after any change to the board.
- The end card (`.banner`) is the same for every move: name stamp, English name, a bar that
  drains before the replay. Its hold time comes from `DONE_MS` in `player.js`.
- With all 87 moves playable the "coming soon" styles and the legend are unused; keep them,
  they come back whenever a move is pulled from `READY`.
- `tests/page.test.js` holds the page's shape: every id `app.js` looks up exists once, the
  value proposition is the `h1.pitch` in the header above the player, the player has no
  controls, the seven categories are the only choices, wide screens put the choices on the left of a page that
  does not scroll, and the page fits the content security policy. If a
  redesign needs to break one of these on purpose, change the test in the same commit and
  say why.
- To look at a change, serve `public/` and open it; say in your summary whether you saw it
  in a browser or only ran the tests.

## How to work here

- Test first: write a failing test, then the code, then tidy. Logic that can be tested without
  a browser goes in `catalog.js` or `player.js` (no DOM) with a test; `app.js` only wires it up.
- The page runs under a strict Content-Security-Policy: scripts, styles and video from the
  same origin only. No inline scripts or event attributes, no data: URIs, no images, fonts or
  libraries loaded from another site, no `fetch`.
- Wording is for beginners: plain English first, the Japanese name second, no jargon. Blue
  always wins, red always loses.
- Keep the README in step with what the code does.

## This repository is public

Never commit names, email addresses, file paths from anyone's machine, cloud project ids,
hostnames, the address of any site this is published on, API keys, or links to assistant
sessions, in files or in commit messages. `tests/repo.test.js` checks the files; commit
messages are on you. Describe the change and nothing else.

## What needs the owner's machine

- **Videos.** `tools/film.py` calls Google's image and video models and only runs on the
  owner's cloud VM. From anywhere else you can change the page, the catalog, captions and
  wording, the pixel animation and the tests, but not make or retake a video. If a change
  needs a new video (a move's poses or `tools/shots/<id>.json` changed in a way that matters),
  say so in the summary of your work so it can be made there. A move without a finished video
  must be left out of `READY`.
- **Publishing.** Pushing to `main` does not publish anything. The owner publishes the site
  separately. Do not add deployment code, hosting configuration or analytics here.

## Git

Small commits with a plain message saying what changed and why. When working from a cloud
session, work on a branch and open a pull request unless asked to push to `main`.
