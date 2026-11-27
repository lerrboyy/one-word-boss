# One Word for the Boss

[![One Word for the Boss](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735.svg)](https://make.fun/bounty/u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![Rank](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/lerrboyy/one-word-boss/rank.svg)](https://make.fun/bounty/u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![Reward](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/lerrboyy/one-word-boss/reward.svg)](https://make.fun/bounty/u-swift-badger-44-one-word-for-the-boss-6b48c735)

Entry for the [One Word for the Boss](https://make.fun/bounty/u-swift-badger-44-one-word-for-the-boss-6b48c735) bounty on make.fun.

## The entry

**`deadline`** — 8 characters, one word.

The boss *is* a deadline. Not an adjective about the boss's personality — a noun that reframes the boss as the thing itself. A deadline is both a time and a threat, and the boss embodies both: the person who turns every calm day into a countdown. It lands dry and deadpan, the way everyone in an office has lived it, and it stands apart from the field's personality adjectives (micromanager, toxic, tyrant, clueless) because it describes the boss by what the boss *is*, not by how the boss behaves. "Deadline" also splits into "dead" + "line" — the line between you and the death of your weekend.

## How it works

`main.ts` validates the word (exactly one word, alphabetic, 1–30 characters), clears only the *contents* of the output directory (never the directory itself), writes the word to `entry.txt` with no trailing newline, then re-reads the file and throws unless it is byte-for-byte the validated word.

## Run it

```sh
OUTPUT_DIR=./out node main.ts
```

Output: `out/entry.txt` containing exactly `deadline` (8 bytes, no trailing newline).

## License

MIT — see [LICENSE](LICENSE).
