# Matta (まった) — Minna no Nihongo Visual Game

A cozy Japanese watercolor visual novel, Visual Match Studio, and interactive grammar game covering **all 25 chapters of _Minna no Nihongo I_**.

**Play live:** https://mattaereal.github.io/matta-jp-game/

## Highlights

- **All 25 Chapters of _Minna no Nihongo I_:** Explore hand-painted Tokyo & Kyoto watercolor scenes with Haruka, Kenji, and Mika through interactive story acts, point-and-click hotspots, sentence tile building, and typing practice.
- **Visual Match Studio (40 Watercolor Cards):** Build direct image-to-Japanese recall across everyday objects, actions, and places with illustrated match quizzes, audio challenges, and a spotlight gallery.
- **2,163 Bundled Neural Japanese Audio Clips:** Crisp native Japanese narration in both female (`Nanami`) and male (`Keita`) neural voices with normal and slow-speed playback.
- **Leitner SRS Notebook & Review Arcade:** Save phrases as you learn, practice active recall with spaced-repetition intervals, and reinforce particles, verbs, and grammar patterns in arcade drills.
- **Bilingual EN / LatAm ES Toggle:** Switch instantaneously between English and Latin American Spanish explanations, prompts, and UI.
- **Flexible Script Controls:** Toggle between Kana + Furigana, Kanji + Furigana, Kanji only, or Romaji helpers as your reading confidence grows.

## Local Development

Requires Node.js 22+.

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check and build for production
npm run build

# Run the linter
npm run lint

# Preview the production build locally
npm run preview
```

### Subpath Deployment

`vite.config.ts` reads `VITE_BASE_PATH` and defaults to `'./'` so builds work cleanly on both root domains and subpath hosts. To build specifically for GitHub Pages under `/matta-jp-game/`:

```bash
VITE_BASE_PATH=/matta-jp-game/ npm run build
```

## Tech Stack

- **React 19** + **TypeScript** + **Vite 8**
- **Oxlint** for fast static linting
- **Lucide React** icons & Google Fonts (`Shippori Mincho`, `Noto Sans JP`, `DM Sans`)
- Pure static bundle deployed to **GitHub Pages**
