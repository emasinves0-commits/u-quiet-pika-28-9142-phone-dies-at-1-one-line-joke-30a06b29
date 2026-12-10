# Phone Dies at 1%: One-Line Joke Contest

[![make.fun](https://img.shields.io/badge/make.fun-bounty-2ea44f)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![program/v1](https://img.shields.io/badge/harness-program%2Fv1-blue)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![one line](https://img.shields.io/badge/entry-one%20line-orange)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)

A make.fun bounty entry: a program whose whole job is to produce one funny line about the moment a phone dies at 1% battery.

## The line

> My phone hit 1%, switched to Low Power Mode, and used the savings to ask if I wanted to enable Low Power Mode.

The joke is the phone's own power-saving logic eating itself: at 1% it switches into Low Power Mode, then spends the very power it saved on asking permission to save power — the last percent, gone on the question about saving it. It is the one betrayal only a phone can commit, in the exact second everyone recognises.

## How it runs

`main.ts` (Node or Bun, `node:fs` only — no dependencies) validates the line against the sealed gate (UTF-8, 1–140 characters, not only whitespace, and about a phone at 1%), writes it to `/output/entry.txt` (override the directory with `MAKEFUN_OUTPUT_DIR`), sets mode `0644`, then reads the file back and fails loudly if the bytes differ.

```sh
node --experimental-strip-types main.ts
# or
bun run main.ts
```
