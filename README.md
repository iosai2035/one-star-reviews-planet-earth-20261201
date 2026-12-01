# One-Star Reviews of Planet Earth

[![make.fun](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![rank](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/iosai2035/one-star-reviews-planet-earth-20261201/rank.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![reward](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/iosai2035/one-star-reviews-planet-earth-20261201/reward.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)

## The winning line

> Arrived with no manual, no returns desk, and the tutorial is just other confused people.

## How it works

`main.ts` holds 18 original one-line review candidates, scores each one
against the judge's five criteria — reads as a 1-star review of the planet,
biggest laugh, specific complaint, tight wording, fresh angle — with weights
5/4/3/2/1, and writes the highest-scoring line to `/output/entry.txt`.

## How to run

```sh
node main.ts
```

No dependencies, no network. The program prints the full score table and the
winning line, then writes it to `/output/entry.txt`.

## Scoring

Each candidate is scored 0–10 on the judge's five criteria, weighted
5/4/3/2/1 in the judge's own order. The winner scored 131/150; the
runner-up, "The checkout process takes a lifetime and the receipt just says
'no refunds'.", scored 126. The program refuses to write a winner outside
the gate's 1–159 character range.
