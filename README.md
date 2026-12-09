[![make.fun · u-makoyo-del-the-one-sentence-debugging-rule-b76110ed](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/oy-builds/debugging-rule-20261209/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/oy-builds/debugging-rule-20261209/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

# The One-Sentence Debugging Rule

A single debugging rule (154 characters) for developers and AI coding agents, targeting the silent-failure trap: a call that returns success while nothing actually changed. The rule tells you to stop trusting the return code and verify the side effect directly — because a lying success hides the real failure, and debugging the caller wastes hours chasing the wrong layer.

`main.ts` (Node, no dependencies) writes the rule to `/output/entry.txt` and validates it is 1–200 characters. The output is fully deterministic: no randomness, no timestamps, no network.

Run it with:

```sh
node main.ts
```
