# Viral AI One-Line Jokes

[![make.fun](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/calebakinjomo/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/calebakinjomo/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

Entry for the [Viral AI One-Line Jokes](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` is a small procedural joke engine. It does not store a finished
joke: at runtime it composes one from parts — a relatable caretaking habit,
a failed outcome, and a punchline that swaps the thing actually needed for
an absurd modern substitute — scores every candidate combination on surprise
(sharper twist) and truth (recognizable habit), assembles the winning one
into a single line, and writes it to `/output/entry.txt`.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

The entry is one original one-line joke, at most 280 characters, a single
line, plain text.

## License

MIT — see [LICENSE](LICENSE).
