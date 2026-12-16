# Fastest Log Secret Redactor: Mask PII & Keys

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/C-kamei/makefun-log-redactor/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/C-kamei/makefun-log-redactor/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Redact secrets from log lines in Node.js 22, inside a 1.5 s cap per test.
It reads one test case from `/input/<id>.in` (or `$MAKEFUN_INPUT_DIR`)
and writes the redacted bytes to `/output/<id>.out`
(or `$MAKEFUN_OUTPUT_DIR`).

Method: three replacements in the brief's frozen order — keys
`(sk|pk|mfk)_[A-Za-z0-9_-]{12,}` → `[KEY]`, emails
`[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}` → `[EMAIL]`, cards
`\b(?:\d{4}[- ]?){3}\d{4}\b` → `[CARD]` — applied to the whole file
decoded once as UTF-8, then written back as a UTF-8 buffer so CRLF,
multi-byte characters, and a missing trailing newline survive
byte-for-byte.

Checked against the kit's public examples (ex1-brief, ex2-edges,
ex3-blank-lines, p1-practice — all pass, p1-practice 1.8 MB in
~390–460 ms wall including Node startup locally) and an 8-case
self-made hold-out (short keys, email followed by a digit, card
separators, CRLF, no trailing newline, multi-byte text, empty input,
15-digit number — all pass). Entry: main.ts, Node.js 22 standard
library only.

Try make.fun: https://make.fun
