# Weekly game drops

A new browser game is added to the site every Thursday. Each one is a single self-contained HTML file in `games/<slug>/`, with nothing loaded from outside the site.

Rotation: once more than 20 games are listed in the catalog (`games/index.html`), the oldest weekly drops are hidden from it (tile removed, count updated) until 20 remain. The homepage only previews the games: the four featured builds plus the six newest. It is not part of the 20-game count. Hidden games are never deleted; their files stay in place so the URL keeps working, and they're marked **archived** below. Chess, Word Explorer, Lantern Deep and Castaway Cove are featured games: they are never hidden and are not part of the weekly rotation.

## How to add a Thursday drop (checklist)

1. Create `games/<slug>/index.html` (single self-contained file).
2. **`games/index.html`**: add a tile for the new game at the **top** of the list between `<!-- GAMES-LIST: newest first -->` and `<!-- /GAMES-LIST -->` (copy an existing `<a class="card glass tile">` tile and swap in the thumbnail SVG, `art-*` class, genre, link and blurb). Update the count in the hero paragraph between `<!-- COUNT -->` and `<!-- /COUNT -->`. If the catalog now has more than 20 games, remove the oldest drop's tile (never a Featured one) and mark it archived below.
3. **`index.html`**: add a compact tile (`<a class="card glass tile sm">`) at the **start** of the "Latest games" row (`<h3 class="sub" id="brain-breaks">`) and remove the **last** tile in that row, so the row always shows six. There is no count text on the homepage to update.
4. Add a row to the Weekly drops table below, and a line to the README's "Thursday drops so far" list and the count sentence in its Games intro.
5. Do not touch the Scouting section: scouting practice games are listed there, not here.

## Games already on the site before the weekly drops started

| Added | Name | Slug | Genre | Status |
|---|---|---|---|---|
| — | Chess | `chess/` | Strategy | Live (never hidden) |
| — | Word Explorer | `word-explorer` repo | Word | Live (never hidden) |
| 2026-10-21 | Code Breaker | `code-breaker` | Logic (Mastermind) | Live |
| 2026-10-21 | Lights Out | `lights-out` | Puzzle | Live |
| 2026-10-21 | Math Sprint | `math-sprint` | Speed math | Live |
| 2026-10-21 | Daily Pixel Puzzle | `daily-pixel` | Logic (nonogram) | Live |
| 2026-10-21 | Sudoku | `sudoku` | Number puzzle | Live |
| 2026-10-22 | Snake | `snake` | Arcade / reflex | Live |
| 2026-10-26 | Grid War | `grid-war` | Pen-and-paper strategy (dots and boxes) | Live |

## Featured games (not weekly drops)

Bigger builds shown in the Featured row of the homepage and of the catalog. They are never rotated off or hidden.

| Added | Name | Slug | Genre | Status |
|---|---|---|---|---|
| 2026-11-22 | Lantern Deep | `lantern-deep` | Real-time roguelike action adventure | Featured (never hidden) |
| 2026-11-25 | Castaway Cove | `castaway-cove` | Gather-and-build adventure RPG (open island map, crafting, base building) | Featured (never hidden); also logged under Bonus games |

## Bonus games (added outside the Thursday schedule)

Extra games added on request, not as a Thursday drop. They sit in the catalog list like the weekly drops and count toward the 20-game limit. Don't make another game in the same genre as one listed here.

| Date | Name | Slug | Genre | Description | Status |
|---|---|---|---|---|---|
| 2026-11-25 | Castaway Cove | `castaway-cove` | Gather-and-build adventure RPG (top-down open map, auto-gathering, base building, crafting and gear upgrades) | Shipwrecked pirate island adventure: auto-chop palms and mine rocks, haul resources back to camp to build a campfire, workbench, storage chest, forge and lookout, craft axe/pickaxe/cutlass/armor upgrades, clear the gated ruins and fort, beat Captain Saltbeard's Ghost and repair a ship to escape. Since 2026-11-25 it's a four-island voyage: Castaway Cove → Fogmire Isle (swamp, silver, King Clawdius) → Ember Isle (volcano, obsidian, Magmaw the Lava Golem) → Kraken's Reef (frozen, coral, the Kraken), each bigger and harder; level and gear carry over, with Easy/Normal/Hard, a voyage chart between islands and New Voyage+. Since 2026-11-25 (later the same day) the voyage is endless: after Castaway Cove every island is generated from a random seed (7 biomes, 8 bosses including the new Sandfang the Serpent, Captain Dreadmast, Polly the Plunderer and King Morel, never the same biome or boss twice in a row), difficulty and gear keep scaling with no cap, New Voyage+ was folded into it, the best voyage is kept per difficulty, and there's a full-screen button plus a web app manifest for Add to Home Screen. Minimap, objective tracker, autosave. Don't make another game in this genre (gather/craft/base-building RPG). | Live · featured wide card next to Lantern Deep (Featured, so it doesn't count toward the 20-game limit; never hidden) |
| 2026-11-25 | Campfire Rows | `campfire-rows` | Logic (Star Battle / "Queens"-style placement puzzle) | Scouting campout logic puzzle: place one campfire in every row, column and colored campsite with no two fires touching. Generated puzzles with exactly one solution, 5×5 to 9×9, logic-step hints, a daily puzzle and best times. | Live |


## Scouting practice games (not homepage games)

These two titles live in the [Scouting section](https://scottsummers.github.io/#scouting) and on the [scouting resources page](https://scottsummers.github.io/scouting/), not in the games catalog. They do **not** count toward the 20-game limit, and the weekly Thursday game-drop routine should not add, hide, or count them.

| Date | Name | Path | Genre | Description | Status |
|---|---|---|---|---|---|
| 2026-12-05 | Trail Ready | `scouting/trail-ready` | Scenario-based planning simulator (scouting campout trainer) | Plan a campout for a patrol across five scenarios (First Overnight, Lakeside Spring Weekend, Ridge Trail Backpack, Frosty Winter Campout, River Canoe Trek): pick a campsite from four (200 ft from water, drainage, widowmakers, durable surfaces), pack gear (Scout Basic Essentials, layers, patrol gear, trap items), plan the menu, food amount and water, fill a duty roster, schedule activities around the forecast and choose safety/LNT rules; then rule-based trip events play out and a debrief scores each part out of 100 with explanations. Seeded randomness per replay, unlocks by stars, autosave. Content paraphrased from public BSA/LNT/USDA/NOAA guidance. Don't make another campout-planning simulator. | Live in Scouting · older `/games/trail-ready/` URL redirects |
| 2026-12-05 | Trail Quiz Board | `scouting/trail-quiz-board` | Quiz / trivia board (Jeopardy-style clue grid, original name and design) | Scouting quiz board: 12 categories and 360 multiple-choice clues with explanations, random boards each game, solo or 2 to 4 teams with steals, Daily Double and Final wagers, optional timer and big-text projector mode. Unofficial study aid based on public Scouting America material. | Live in Scouting · older `/games/trail-quiz-board/` URL redirects |

## Weekly drops

| Date | Name | Slug | Genre | Description | Status |
|---|---|---|---|---|---|
| 2026-10-29 | Pair Up | `pair-up` | Memory | Classic memory card game: flip two cards to find matching pairs, solo against the clock, 2 players, or vs a computer with Easy, Normal and Sharp memory. | Live |
| 2026-11-05 | Mancala | `mancala` | Classic board game (count-and-capture strategy) | Ancient stone-sowing game with Kalah rules: sow stones around the board, land in your store for an extra turn and capture from an empty pit, vs a computer at Easy, Normal and Hard or 2 players. | Live |
| 2026-11-12 | Snowman | `snowman` | Word (classic pen-and-paper letter guessing) | Guess the secret word one letter at a time before the sun melts the snowman: 190+ kid-friendly words in six categories, Easy/Normal/Hard, hints, and a 2-player mode where one player picks the word. | Live |
| 2026-11-19 | Brick Breaker | `brick-breaker` | Arcade / reflex | Classic paddle-and-ball Breakout on a canvas: bounce the ball to smash every brick across six stages, with 2- and 3-hit bricks, wide-paddle and extra-life power-ups, Easy/Normal/Hard, and mouse, keyboard or touch-drag controls. | Live |
| 2026-11-26 | Reversi | `reversi` | Classic board game (Othello-style disc-flipping territory strategy) | Trap your opponent's discs in straight lines to flip them to your color; most discs at the end wins. Legal-move hints, undo, automatic skipped turns, play as Black or White vs an alpha-beta computer at Easy, Normal and Hard (Hard solves the last 10 moves exactly), or 2 players on one device. | Live |
| 2026-12-03 | Waterworks | `waterworks` | Spatial puzzle (pipe-rotation plumbing, "Net"-style) | Turn the scrambled pipe tiles so water from the spring in the middle reaches every garden with no leaks: live water flow and leak counter, generated puzzles (random spanning tree) from Easy 5×5 to Expert 11×11, a daily puzzle, lock tiles, hints, undo, par turns for 3 stars and best times. Don't make another pipe-rotation/plumbing puzzle. | Live |
