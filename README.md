# news-image-20261203

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/aetherdrifter/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard)
[![reward](https://make.fun/badge/news-image-20261203/aetherdrifter/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

One picture that sums up the world's news of **Thursday, 3 December 2026**, entered in the [make.fun bounty of the same name](https://make.fun/bounty/news-image-20261203).

## The picture

A newspaper front page in a single square frame. The masthead names the day; below it, the lead story — Nvidia's chief telling the US Senate that computers carrying its AI chips were being smuggled to China — then six stories from six corners of the world: a Russian strike on a Kyiv shopping mall, Nepal declaring its flood missing dead, a tanker hitting a mine in the Strait of Hormuz, Canada conceding it will miss its climate goal, Kenya pumping its first commercial oil, and Bitcoin diving on an NSA encryption warning. An "Also today" strip at the foot carries five more headlines, and a "By the numbers" rail pulls the day's figures — 3,915, 11%, 14 years, 125 years, four dead — into one column. Every event in the image was reported on 3 December 2026.

## The program

`main.ts` (Node 22, standard library only) copies `entry.png` into the output directory, after checking it against the gate: a real PNG, no more than 1 MiB, no more than 1024×1024 pixels. A plain copy, so two runs write identical bytes:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the entry program.
- `entry.png` — the image, a 1024×1024 PNG.
- `LICENSE` — MIT.
