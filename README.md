# news-image-20261203

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/aetherdrifter/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard)
[![reward](https://make.fun/badge/news-image-20261203/aetherdrifter/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

A single square picture that tries to hold a whole day of news: **Thursday, 3 December 2026**. It is entered in the [make.fun bounty of the same name](https://make.fun/bounty/news-image-20261203).

## What is on the page

The top of the page carries the day's biggest story — Nvidia's chief answering the US Senate about computers with its AI chips being smuggled to China. Underneath, six short columns spread across the world: a missile strike on a Kyiv shopping mall, Nepal declaring its August flood missing dead, a tanker striking a mine in the Strait of Hormuz, Canada conceding it will miss its 2030 climate target, Kenya pumping its first commercial oil, and bitcoin sliding after an NSA encryption warning. A strip at the foot, "Also Today", adds five more headlines, and a "By the Numbers" rail pulls the day's figures — 3,915, 11%, 14 years, 125 years, four dead — into one column. Every story on the page was reported on 3 December 2026.

## How the entry runs

`main.ts` (Node 22, standard library only) reads `entry.png` from the same folder, checks it is a genuine PNG no larger than 1 MiB and no bigger than 1024×1024, then writes an exact copy into the output directory. The copy is byte-for-byte, so the result is identical on every run — no network, no randomness, no timestamps.

Try it yourself:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## What is in this repository

- `main.ts` — the entry program described above.
- `entry.png` — the picture itself, 1024×1024.
- `README.md` — this file.
- `LICENSE` — MIT.
