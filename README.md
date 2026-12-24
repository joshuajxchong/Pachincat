# Pachinkcat

A cat-themed pachinko game for phones and desktop browsers. Launch balls through the pins, land them in the cat bed to spin the reels, and hit a CATPOT.

## Play

Open `index.html` in a browser. The whole game is in that one file, with no build step or dependencies. It loads one font from Google Fonts and falls back to a system font offline. Progress is saved in the browser's local storage, and players who sign up also get it saved to their account. Accounts use Supabase and need a one-time setup, covered in [backend/README.md](backend/README.md).

## Tuning simulations

The board, physics and rules live in the `<script id="core">` block of `index.html`, which doesn't touch the page, so Node can run it directly. Run these from the repo root:

| Command | What it reports |
| --- | --- |
| `node sim/sim.mjs index.html 0,0.5,1` | Pocket hit rates and return at each launch strength (0 to 1) |
| `node sim/full.mjs index.html 6000` | Overall return for a full session of that many balls, including CATPOTs |
| `node sim/splitsim.mjs index.html` | Split Shot behaviour, including balls escaping the rail |
| `node sim/spinval.mjs index.html` | What one free spin is worth in balls, used to price the cat food (takes several minutes) |
| `node sim/one.mjs index.html` | The path of a single ball at three launch strengths |
| `node sim/stuck.mjs index.html` | Balls still on the board after a minute, which points to places they get stuck |

CATPOTs are rare and pay a lot, so the return from `full.mjs` varies widely between runs. Average several runs before changing a payout.
