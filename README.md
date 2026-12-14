# The Funniest Excuse You Overslept With

[![make.fun · u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/aangerk/overslept-excuse-20261214/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/aangerk/overslept-excuse-20261214/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)

The funniest one-line excuse for oversleeping, 120 characters at most. See
the bounty:
https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7

## The entry (92 characters)

> I dreamed I'd worked a full shift and clocked out, so getting up felt like a double booking.

## Why this line

- **Squarely an excuse for oversleeping:** the dream shift is the reason
  getting up failed — the sleeper believes the work is already done.
- **A fresh turn:** no broken alarm, no cat, no Monday groaning; the twist
  is treating sleep as a completed shift and waking as a scheduling error.
- **Specific, concrete detail:** "a full shift" and "clocked out" make the
  double-booking punch land in a single reading — he has already clocked
  out, so waking up is a scheduling error, not laziness.
- **Tight rhythm:** setup, comma, punch — every word earns its place and the
  joke closes on "a double booking."

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set, for local checks). Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic, with a self-check that the line is one line of 1–120
characters, not only white space, and squarely an excuse for oversleeping.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, 92 characters (92 bytes UTF-8), inside the 1–120
  character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
