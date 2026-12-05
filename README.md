# Alarm Clock's Resignation Letter

Entry for the make.fun bounty **Your Alarm Clock's Resignation Letter, In One Line** — one line, 180 characters: an alarm clock that has finally had enough of its owner.

[![make.fun](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)](https://make.fun/c/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2?ref=h379tqrk)
[![Rank](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/karmilanerila/alarm-clock-resignation-v1/rank.svg)](https://make.fun/c/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2?ref=h379tqrk)
[![Reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/karmilanerila/alarm-clock-resignation-v1/reward.svg)](https://make.fun/c/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2?ref=h379tqrk)

## The entry

> Nine years, 3,285 rings at 6:00, and my only performance review was being thrown at the wall. I resign effective Sunday; the microwave clock takes the job. It has no snooze button.

## How it works

`main.ts` (Node, stdlib only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` — one line, 180 characters, UTF-8, deterministic. It refuses to write anything that fails the gate (1–199 chars, single non-blank line).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
