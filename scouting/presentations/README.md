# Requirement presentations

Browser-based slide decks for the Scouts BSA Tenderfoot, Second Class and First Class requirements, **one deck per skill area**. Each deck lists its requirements in rank order (Tenderfoot, then Second Class, then First Class), each labeled with its rank and requirement number.

Live: <https://scottsummers.github.io/scouting/presentations/>

Plain HTML, CSS and JavaScript. No build step, no external libraries (only the same Google Fonts the rest of the site uses). It works on a projector and on a phone: arrow keys, space, on-screen Prev/Next, swipe, `F` for full screen, `M` for the slide list. The URL hash (`#7`) is the slide number.

## How it fits together

```
scouting/presentations/
  index.html, index.js, presentations.css   Index page: deck cards + requirement crosswalk
  <deck-slug>/index.html                    One tiny page per deck (generated from a template)
  engine/slides-model.js                    Turns deck data into a list of slides (shared by browser and Node)
  engine/present.js, present.css            The slide player
  data/requirements.json                    Official requirement text + which deck (category) each one belongs to
  data/decks.json                           Deck list (order, title, tagline, file)
  data/decks/<deck-slug>.json               Teaching content for one deck
  exports/                                  Generated plain slide lists + crosswalk (for Google Slides etc.)
  tools/                                    validate.js, export-slides.js, make-deck-pages.js, page template
```

Every slide is generated from data, so the layout is the same everywhere. For each lesson a deck shows:

1. one **requirement** slide per requirement, with the official text (and footnote, and a "verify" flag if there is one),
2. a **Teach it** slide (teaching points, plus an optional safety note),
3. a **Try it and sign off** slide (a demo or activity idea, and a check for understanding).

Each deck also gets a title slide, an overview, a wrap-up, and a sources slide.

## Rules for the content

- **Requirement text is official and verbatim.** It lives only in `data/requirements.json`, copied from the Scouts BSA Requirements book on scouting.org (cross-checked against the rank PDFs). Handbook page references are left out and footnote markers are removed; the footnotes themselves are kept in `note`. Never paraphrase or invent a requirement. If you can't verify a requirement's exact text, add a `verify` message to it and the slide shows a "Verify against the current Scouts BSA Requirements book" flag.
- **Teaching points are your own words**, not Handbook text. For anything with a safety rule (swimming, boating, knives and axes, fire, weather, youth protection) point to Safe Swim Defense, Safety Afloat and the Guide to Safe Scouting instead of writing rules of your own.
- **Keep it generic.** The site is public and the audience includes minors: no troop number, no Scout or leader names, no photos, no meeting places or dates. `tools/validate.js` runs a simple check for some of this, but read your own text too.
- Every requirement belongs to **exactly one** deck. `tools/validate.js` fails if one is missing, duplicated, or taught in the wrong deck.

## Add or edit a lesson in an existing deck

1. Open `data/decks/<deck-slug>.json`.
2. Add a lesson object to `lessons` (order is the order of the slides):

```json
{
  "id": "short-id",
  "title": "Lesson title",
  "reqs": ["TF-3a", "SC-2f", "FC-3b"],
  "teach": ["Teaching point", "Another point"],
  "safety": "Optional safety note shown on the teaching slide",
  "activity": ["A quick demo or activity idea"],
  "check": ["A check-for-understanding question for sign-off"]
}
```

`reqs` use `<rank>-<number>` keys: `TF-` (Tenderfoot), `SC-` (Second Class), `FC-` (First Class), then the requirement id exactly as in `data/requirements.json`. List them in rank order. A requirement's deck is set by its `category` in `requirements.json`; the lesson must be in the deck with the same category.

3. Run the checks and refresh the exports (below), then open the deck locally.

## Add a new deck (a new skill area, a merit badge, a new rank)

1. **New requirements?** Add the rank (or merit badge) to `data/requirements.json`: an entry in `ranks` with `id`, `name`, and a `requirements` list. Each requirement has `id` (like `3a`), `key` (like `ST-3a`), the verbatim `text`, optional `bullets` and `note`, optional `verify`, and a `category`. Add the source to `sources`. (The player labels requirements with the rank `name`. For a merit badge, use the badge name as the "rank" and its requirement numbers.)
2. **New skill area?** Pick a short category id (for example `survival`). Set it as the `category` of each requirement it covers. Create `data/decks/<slug>.json`:

```json
{
  "slug": "survival-skills",
  "category": "survival",
  "title": "Survival Skills",
  "tagline": "One sentence shown under the title.",
  "safetyNote": "Optional note shown on the title and sources slides.",
  "lessons": [ { "id": "...", "title": "...", "reqs": ["..."], "teach": [], "activity": [], "check": [] } ],
  "resources": [ { "title": "Link text", "url": "https://..." } ]
}
```

3. Add the deck to `data/decks.json` (`slug`, `category`, `title`, `tagline`, `file`: `decks/<slug>.json`). The order there is the order on the index page.
4. Generate the deck's web page: `node scouting/presentations/tools/make-deck-pages.js` (creates `<slug>/index.html` from `tools/deck-page.template.html`).
5. Check and export:

```sh
node scouting/presentations/tools/validate.js        # every requirement in exactly one deck, nothing unknown
node scouting/presentations/tools/export-slides.js   # refreshes exports/*.json and exports/crosswalk.*
```

6. Preview locally from the repo root (the pages load JSON, so they need http, not a `file://` URL):

```sh
python3 -m http.server 8000
# open http://localhost:8000/scouting/presentations/
```

7. Open a pull request. The crosswalk on the index page updates itself from the data.

## Reusing the data for Google Slides or other formats

`exports/<deck-slug>.slides.json` is the flat slide list for each deck (type, labels, text), generated by the same code that drives the web player. `exports/crosswalk.json` and `exports/crosswalk.csv` list rank, requirement number, deck, lesson, and slide number. Slide types are `title`, `roadmap`, `requirement`, `teach`, `try`, `recap`, and `sources`. Re-run `tools/export-slides.js` after any data change and commit the result.

## Sources

- Scouts BSA Requirements book: <https://www.scouting.org/wp-content/uploads/2026/02/3321625-Scouts-BSA-Requirements.pdf>
- Rank requirement PDFs (cross-check): <https://www.scouting.org/wp-content/uploads/2025/12/Scouts-BSA-Rank-Requirements.pdf>, <https://www.scouting.org/wp-content/uploads/2025/12/Second-Class-v2.pdf>, <https://www.scouting.org/wp-content/uploads/2025/12/First-Class.pdf>
- Advancement and Awards: <https://www.scouting.org/programs/scouts-bsa/advancement-and-awards/>
- Guide to Safe Scouting: <https://www.scouting.org/health-and-safety/gss/>

When Scouting America updates the requirements, update `data/requirements.json` from the new book, re-run the tools, and check the "verify" flags.
