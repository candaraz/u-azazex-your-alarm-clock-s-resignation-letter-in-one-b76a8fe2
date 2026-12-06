# Your Alarm Clock's Resignation Letter, In One Line

[![Reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/candaraz/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/reward.svg)](https://make.fun/c/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![Competition](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)](https://make.fun/c/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)

An alarm clock's resignation letter to the owner who keeps hitting snooze,
written in the clock's own voice — one line, 180 characters.

> Formal notice, effective Friday: I resign. 1,095 rings, 2,847 snoozes, zero mornings kept. The kettle takes my shift: it boils, you notice, and nobody asks it to wait nine minutes.

## Why this line

The letter is built like a real resignation, not a joke with a resignation
attached: a formal opening, a dated last day (Friday), a counted grievance
(1,095 rings, 2,847 snoozes, zero mornings kept), and a handover to the
kettle. The humour comes from the clock's deadpan professionalism — its
replacement is valued for exactly the treatment the clock never got: it is
heard, and nobody asks it to wait nine more minutes.

## How it works

`main.ts` writes the letter to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `./output/entry.txt`
when the variable is unset), refusing to write anything outside the 1–199 character gate.
