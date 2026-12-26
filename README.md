# scottsummers.github.io

Personal site of [Scott Summers](https://github.com/scottsummers), a Senior Solutions Architect at Cloudera. By day I work on large-scale data platforms. In my spare time I build small tools and browser games, many of them with AI as a pair programmer.

**Live site:** https://scottsummers.github.io/

This repo is a static GitHub Pages site. There is no build step.

## Games

Eighteen games you can play in the browser — no install, no sign-in. The homepage [Games](https://scottsummers.github.io/#games) section shows the four featured builds and the six newest games, with a link to the full catalog at [`/games/`](https://scottsummers.github.io/games/), which lists all eighteen. Two more practice games live in the [Scouting](https://scottsummers.github.io/#scouting) section and are not part of this count.

### Featured

- **[Castaway Cove](https://scottsummers.github.io/games/castaway-cove/)** — Shipwrecked pirate voyage that never ends. Chop, mine and haul resources back to camp, build a campfire, workbench, forge and lookout, craft better tools and cutlasses, open up the ruins and the boss's lair, beat the boss, fix the ship and sail on. After Castaway Cove, every sail lands on a new random island (7 biomes: tropical, swamp, volcano, frozen, desert, mushroom, ghost-ship graveyard) with a random boss from 8 (Saltbeard, Clawdius, Magmaw, the Kraken, Sandfang, Captain Dreadmast, Polly the Plunderer, King Morel), never the same biome or boss twice in a row. Each island is bigger and tougher with no cap; level and gear carry over and keep upgrading (+1, +2…). Easy/Normal/Hard with the best voyage kept per difficulty, a full-screen button and an Add to Home Screen app mode for iPhone. Autosaves so it can be played a few minutes at a time. (`games/castaway-cove/`)
- **[Lantern Deep](https://scottsummers.github.io/games/lantern-deep/)** — Real-time roguelike dungeon adventure. Every run builds a new dungeon: explore by lantern light, fight, grab loot, pick perks at the campfire, and beat two bosses across ten floors. (`games/lantern-deep/`)
- **[AI-Built Chess](https://scottsummers.github.io/chess/)** — Full chess game in one HTML file, with castling, promotion, undo, and a computer opponent at Easy, Medium, and Hard. (`chess/`)
- **[Word Explorer](https://scottsummers.github.io/word-explorer/)** — Customizable classroom word game, built as a teaching aid. Source lives in a [separate repo](https://github.com/scottsummers/word-explorer).

### Weekly drops

A new game is added every Thursday. It goes at the top of the full catalog (`games/index.html`) and into the homepage's "Latest games" row, which always shows the six newest. Once more than about 20 games are in the catalog, the oldest weekly drops are hidden from it until 20 remain. Hidden games are never deleted — their URLs keep working. The four featured games above are never rotated off.

The drop log and rotation rules live in [`games/weekly-drops.md`](games/weekly-drops.md).

**Thursday drops so far**

- **[Pair Up](https://scottsummers.github.io/games/pair-up/)** (2026-10-29) — Memory card matching, solo, 2-player, or vs the computer.
- **[Mancala](https://scottsummers.github.io/games/mancala/)** (2026-11-05) — Kalah-rules stone-sowing, vs the computer or a friend.
- **[Snowman](https://scottsummers.github.io/games/snowman/)** (2026-11-12) — Guess the word before the snowman melts. Kid-friendly word lists, hints, and a 2-player mode.
- **[Brick Breaker](https://scottsummers.github.io/games/brick-breaker/)** (2026-11-19) — Paddle-and-ball Breakout with stages, power-ups, and touch controls.
- **[Reversi](https://scottsummers.github.io/games/reversi/)** (2026-11-26) — Classic Othello-rules disc-flipping board game, vs the computer (Easy, Normal, Hard) or a friend.
- **[Waterworks](https://scottsummers.github.io/games/waterworks/)** (2026-12-03) — Pipe-rotation puzzle: turn the pipes so water from the spring reaches every garden with no leaks. Four sizes, a daily puzzle, hints and par turns.

**Bonus games**

- **[Castaway Cove](https://scottsummers.github.io/games/castaway-cove/)** (2026-11-25) — Also featured above. Shipwrecked pirate gather-and-build adventure; now an endless voyage of random islands and bosses.
- **[Campfire Rows](https://scottsummers.github.io/games/campfire-rows/)** (2026-11-25) — Campout logic puzzle: one campfire per row, column and campsite, and no two fires touching. Daily puzzle, hints, 5×5 to 9×9.

**Also on the site**

- [Code Breaker](https://scottsummers.github.io/games/code-breaker/) — Mastermind-style logic
- [Lights Out](https://scottsummers.github.io/games/lights-out/) — Tile-flip puzzle
- [Math Sprint](https://scottsummers.github.io/games/math-sprint/) — 60-second speed math
- [Daily Pixel Puzzle](https://scottsummers.github.io/games/daily-pixel/) — Daily nonogram
- [Sudoku](https://scottsummers.github.io/games/sudoku/) — Classic Sudoku with a daily puzzle
- [Snake](https://scottsummers.github.io/games/snake/) — Arcade Snake
- [Grid War](https://scottsummers.github.io/games/grid-war/) — Dots and boxes, 2-player or vs the computer

### How games are built

Each game in this repo is a single self-contained HTML file (`games/<slug>/index.html`, or `chess/index.html`). Nothing is loaded from outside the site, so they work on locked-down school networks. They're written to play well on a phone as well as a desktop.

## Scouting resources

[scottsummers.github.io/scouting](https://scottsummers.github.io/scouting/) is an unofficial library of briefs, presentations, handouts, and how-tos that scouts can open or download. Free to use, nothing to sign in to. It isn't affiliated with or endorsed by any scouting organization.

**Requirement presentations:** [scottsummers.github.io/scouting/presentations](https://scottsummers.github.io/scouting/presentations/) has browser-based slide decks for the Tenderfoot, Second Class and First Class requirements, one deck per skill area, with a requirement crosswalk. They are plain HTML, CSS and JS driven by JSON files; see [`scouting/presentations/README.md`](scouting/presentations/README.md) for how to add or change a deck.

Two practice games live in this section and do not count toward the 20-game homepage limit or the Thursday game-drop rotation:

- **[Trail Ready](https://scottsummers.github.io/scouting/trail-ready/)** — Campout planning trainer: choose a campsite, pack gear, plan the menu, duty roster, schedule and safety rules, then play out the trip (rain, heat, storms, critters, scrapes) and get a scored debrief that explains why. Five scenarios from a first overnight to a river canoe trek. (`scouting/trail-ready/`; the older `/games/trail-ready/` URL still redirects here.)
- **[Trail Quiz Board](https://scottsummers.github.io/scouting/trail-quiz-board/)** — Scouting quiz board for Scouts BSA practice: 12 categories (knots, first aid, navigation, Outdoor Ethics, camping and cooking, Oath and Law, citizenship, nature, water safety, tools, troop life and rank requirements), 360 multiple-choice clues with explanations, solo or 2 to 4 teams, Daily Double and Final round. Unofficial study aid. (`scouting/trail-quiz-board/`; the older `/games/trail-quiz-board/` URL still redirects here.)

Files live in `scouting/files/` and are listed in `scouting/resources.json`. See [`scouting/HOW_TO_ADD.md`](scouting/HOW_TO_ADD.md) for the format. Because the page is public and used by minors, resources stay generic: no troop numbers, names, photos, or places.

## Repo layout

```
index.html             Homepage (hero, Games, Scouting, Projects, About)
assets/                Shared CSS and favicon
chess/                 Featured chess game
games/                 Browser games, one folder per title
  index.html           Full games catalog (all games, newest first)
  weekly-drops.md      Thursday drop log and rotation rules
scouting/              Scouting resources page and practice games
  presentations/       Requirement slide decks (engine + JSON data)
  trail-ready/         Campout planning trainer
  trail-quiz-board/    Scouting quiz board
```

The homepage is a short overview with four sections, each a compact preview with a link to the full list:

1. **Games** — the four featured builds (Castaway Cove, Lantern Deep, AI-Built Chess, Word Explorer), the six newest games, and an "All games" link to `/games/`.
2. **Scouting** — the resources library and the two practice games (Trail Ready, Trail Quiz Board).
3. **Projects** — six selected repositories, with a link to the rest on GitHub.
4. **About** — a short intro and the data-platform technologies I work with.

Anchors `#games`, `#brain-breaks`, `#scouting`, `#projects`, `#about` and `#focus` (plus the old `#cat-hadoop`, `#cat-data` and `#cat-games`) all still resolve.

## Run locally

From the repo root:

```bash
python3 -m http.server
```

Then open http://localhost:8000/
