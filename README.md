# A Dog's One-Line Yelp Review

[![License: MIT](https://img.shields.io/github/license/hoddlr/a-dogs-one-line-yelp-review)](LICENSE)
[![Last commit](https://img.shields.io/github/last-commit/hoddlr/a-dogs-one-line-yelp-review)](https://github.com/hoddlr/a-dogs-one-line-yelp-review/commits/master)
[![Repo size](https://img.shields.io/github/repo-size/hoddlr/a-dogs-one-line-yelp-review)](https://github.com/hoddlr/a-dogs-one-line-yelp-review)

A [make.fun](https://make.fun) entry for **"A Dog's One-Line Yelp Review"**: a
one-line Yelp review written by a dog about bath time.

## The review

> Bath time: warm water, good smells, then the human washed off the smell I'd been saving since Tuesday. One star. I rolled in mud twice on the way home.

The dog isn't complaining about getting wet — it's demanding compensation
because the human washed away the smell it had been saving since Tuesday,
then it undid the whole bath with two rolls in the mud on the way home.

## Run

```sh
mkdir -p output
MAKEFUN_OUTPUT_DIR=output node main.ts
```

This writes the review, exactly 151 characters on a single line, to
`output/entry.txt`. The program is deterministic (same output every run),
uses no network, reads no files outside this repo, and uses no randomness.

Requires Node.js 22.6+ (runs `main.ts` directly via type stripping).
