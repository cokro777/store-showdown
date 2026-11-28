[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![make.fun rank · cokro777/store-showdown](https://make.fun/badge/black-friday-deal-finder-01/cokro777/store-showdown/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![make.fun reward · cokro777/store-showdown](https://make.fun/badge/black-friday-deal-finder-01/cokro777/store-showdown/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Store Showdown — Black Friday Deal Finder

Same product. Different stores. One winner.

Store Showdown is a Black Friday deal finder built around one idea: a deal only means something when you can see what the *other* stores charge for the exact same product. Every one of the 15 products is a "versus card" — its price at 2–4 stores side by side, with the cheapest offer crowned 👑 TERMURAH · CHEAPEST, a verdict chip (NEW LOW / STRONG DEAL / ROUTINE SALE / NOT A DEAL / DEAD HEAT) with the evidence behind it, and the store-to-store gap in plain sight.

Highlights:

- **Showdown of the Day** — the Nike Air Force 1 '07: $64 at Nike vs $115 at Foot Locker, presented as a versus matchup with a winner banner.
- **Big store filter bar** — toggle pills for all 16 stores, plus category pills, discount thresholds (20%+ / 40%+ / 50%+ off), live search, and sorting by biggest saving %, lowest price, or biggest $ saving. All filters combine and work entirely in the browser.
- **Category Winners** — one champion per category (Fashion & Sneakers, Tech & Audio, Home & Kitchen, Gaming, Beauty), on the home page and on its own `#/winners` view.
- Discounts are computed from the usual (list) price, shown struck through on every card. Each offer names the source its price was read from and its check date.
- Light, bold, comparison-table design with per-store badge colours; fully responsive down to a phone layout. Static only — no network loads, no external fonts or images.

## Run it locally

```sh
node serve.ts          # then open http://localhost:8080
```

Use `--port <n>` for a different port. There is no build step: `app/` is plain HTML, CSS and ES modules.

## Build the hand-in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `app/` and `screenshots/` to the output directory and writes `dossier.json` there with the vendored make.fun library (`vendor/makefun-frontend.ts`). Without `MAKEFUN_OUTPUT_DIR` it writes to `/output`, as in the grader's container.

## Data sources

All 15 products and every store price were checked on **28 Nov 2026** from the stores' own listings and the deals sources named on each offer (DealNews, The Verge, Slickdeals, Men's Journal, 9to5Toys, HelloSubscription and others). Prices and stock can change at any time; each card links to the store's own search/product page so the live price is one click away.

## License

MIT — see `LICENSE`. The vendored `vendor/makefun-frontend.ts` is part of the make.fun entry kit and is included unchanged, as the bounty rules require.
