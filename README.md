# Signal Deck

Signal Deck is a static React dashboard for tracking a small watchlist of public companies. It is inspired by the card-based investor-research style of TrackASTS, with technical analysis, risk signals, options flow, ownership, insider activity, catalysts, and hiring activity in one deployable page.

## Features

- Multi-ticker watchlist with static, baked-in sample data
- Lightweight Charts price panel
- Technical metric cards for RSI, moving averages, range, volume, short interest, and market cap
- Swing-trade risk, support/resistance, max-pain, analyst target, scoring, options-flow, ownership, insider, catalyst, and hiring sections
- GitHub Pages-ready static build

## Tech Stack

- React
- Vite
- Lightweight Charts
- indicatorts
- Lucide React

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production build is written to `dist/`.

## Data Note

The current project uses static demo data in `src/main.jsx`. It is structured so curated datasets, build-time data snapshots, or technical-analysis calculations can be swapped in without requiring runtime API calls.
