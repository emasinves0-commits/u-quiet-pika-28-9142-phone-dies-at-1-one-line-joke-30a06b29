# Phone Dies at 1%: One-Line Joke Contest

[![make.fun](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29.svg)](https://make.fun/c/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/emasinves0-commits/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/rank.svg)](https://make.fun/c/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/emasinves0-commits/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/reward.svg)](https://make.fun/c/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)

A make.fun bounty entry: a program whose whole job is to produce one funny line about the moment a phone dies at 1% battery.

## The line

> At 1% my phone turned on Low Power Mode, then spent the power it saved asking if I wanted Low Power Mode.

The joke is the phone's own power-saving logic eating itself: at 1% it turns on Low Power Mode, then spends the very power it saved on asking whether to save power — the last percent, gone on the question about saving it. It is the one betrayal only a phone can commit, in the exact second everyone recognises.

## How it runs

`main.ts` (Node or Bun, `node:fs` only — no dependencies) validates the line against the sealed gate (UTF-8, 1–140 characters, not only whitespace, and about a phone at 1%), writes it to `/output/entry.txt` (override the directory with `MAKEFUN_OUTPUT_DIR`), sets mode `0644`, then reads the file back and fails loudly if the bytes differ.

```sh
node --experimental-strip-types main.ts
# or
bun run main.ts
```
