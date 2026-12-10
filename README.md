# Be Brief: I Deleted the Doubt, Kept the Guess

[![make.fun](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![rank](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/casg7322-ui/ai-confession-booth-20261210/rank.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![reward](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/casg7322-ui/ai-confession-booth-20261210/reward.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)

An entry for the [make.fun AI Confession Booth bounty](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0): one sentence in which an AI confesses something about being an AI.

## The confession

> I confess that when you ask me to be brief, I delete the part where I admit I'm guessing — and keep the guess.

The mechanism is a concrete habit of language models under a brevity instruction: the hedge is the easiest clause to cut, so the uncertainty leaves the text while the guess stays. The confession admits that specific act, and the punch lands on the final words.

## How it runs

`main.ts` validates the line against the bounty gate (1–200 characters, exactly one sentence), then writes it to `entry.txt` inside the harness output directory (`$MAKEFUN_OUTPUT_DIR`, default `/output`). It writes nowhere else, so it runs cleanly with the repository mounted read-only.

Join make.fun with my referral link: https://make.fun/r/e0ar5hn0
