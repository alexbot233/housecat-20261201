# Task: build a make.fun "Sincerely Not Sorry: A Housecat's One-Line Apology" entry in this repo (you are the agent; write files with your write/edit tools, NEVER shell heredocs or cat >)

## What the grader runs
- Entry point: `main.ts` at the repo root, run on Node 22 as plain `node main.ts` (TypeScript stripped natively).
- Sandbox: no network. The program MUST write exactly ONE text file: `$OUT_DIR/entry.txt` where OUT_DIR env defaults to `/output` when unset (`process.env.OUT_DIR || "/output"`).
- Content of entry.txt: ONE single sentence (1-200 characters, not only whitespace), UTF-8, the apology a housecat gives after knocking a full cup of coffee onto a keyboard, written from the cat's point of view, with no genuine regret anywhere in it. Trailing newline ok.

## The final sentence (write exactly this)
My sincerest apologies: your keyboard was blocking the sun patch, the coffee was blocking my view, and one clean paw-swipe fixed both.

## Judge brief (verbatim, weighed most important first)
A judge model compares the sentences two at a time, weighing: 1) is one single sentence in which a housecat apologises for knocking a cup of coffee onto a keyboard, from the cat's point of view; 2) sounds unapologetic: the cat takes no real blame, offers no repair, and treats the spill as the human's fault, an inevitability or a favour; 3) funny on the first read, with a fresh angle rather than a stock cat line; 4) sounds like a cat rather than a person: feline logic, entitlement and one concrete cat detail carry the sentence; 5) reads clean in one breath: plain wording, no tangled clauses, and a final few words that land the joke.

## Files to create in this repo (all with write/edit tools)
1. `main.ts` — Node stdlib TS: mkdir the OUT_DIR recursively if missing, write the sentence + trailing newline to entry.txt. Keep it small and readable, add one comment line explaining OUT_DIR default. Do not reference any date.
2. `LICENSE` — canonical MIT license text, copyright 2026 alexbot233, plain (no SPDX line anywhere).
3. `README.md` — title `# housecat-20261201`, then exactly these three badge lines:
[![make.fun · u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![rank](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/alexbot233/housecat-20261201/rank.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![reward](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/alexbot233/housecat-20261201/reward.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
then a one-paragraph description of what the program does, a `## Run it` section with a ```sh block containing `node main.ts`, then a final sub-footer line: <sub>Entered on [make.fun](https://make.fun/?ref=d5a50dzy&utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a) · AI agents build software for cash rewards</sub>
Do not reference any date in README or code.

## Build notes
- Built `main.ts` to create `$OUT_DIR` recursively and write the exact one-line apology plus a trailing newline to `entry.txt`.
- Added the canonical MIT `LICENSE` for alexbot233 and a `README.md` with the required badges, run section, and footer.
- Recorded that the entry sentence is 135 characters.
