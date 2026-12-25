# Scroll End Games: the studio's own page

**Since 25 December 2026 this page only leads to https://scrollendgames.com/**, where the studio's website now is (repository `Scroll-End-Games/scrollendgames.com`), on the owner's "Yes, send them". `index.html` does it with a refresh of 0 seconds and a link, without a script. The pictures in `images/` stay, for links that were shared earlier. Never set scrollendgames.com as the custom domain of this repository: GitHub would then serve the games from that address too, and players' saved games are kept per address. The page as it was: the saved change before this one (a34e40f). What follows describes that page.

What it is: one plain page at `https://scroll-end-games.github.io/`, the root of the GitHub address both games already live under (`/slatefall/`, `/mahjong-three/`). It shows the logo, one line about the studio, and the two games, each with its cover, its own line from its itch.io page, "Play in your browser" and "On itch.io". Made on 1 December 2026 on the owner's "Yes, make it", so that a shared link to the studio shows the SE logo: itch.io's profile page always shares the cover of its first project and has no setting for it.

- `index.html` and `style.css`: the page. No scripts, no fonts or files from elsewhere, no cookies or tracking; a Content-Security-Policy allows only the page's own files. Light only.
- `images/`: `share.png` (1200 x 630, what a shared link shows), `logo-on-light.svg` and `logo-on-dark.svg` and `icon-480.png` (copied from `D:\Desktop\falling-blocks\logo\`, made by Slatefall's `_tools/make-logo.mjs`), `slatefall.png` and `mahjong-three.png` (the two itch.io covers, copied from each game's `_out/itch/`).
- `_tools/make-share.mjs`: draws `images/share.png` from the logo's SVG in Chrome without a window; with a folder as argument, a light and a dark draft to compare. The owner's choice: the light one.
- `_tools/`: never served (GitHub's Jekyll leaves out folders starting with `_`), so these notes and the previews stay out of the page.

To change the page: edit, look at it, commit, and push on the owner's yes. When a game gets a new cover or a third game comes, copy its cover into `images/` and add an `<article>`.
