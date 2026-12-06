# TEST_RESULTS — One Emoji for the Market Today

Checked 2026-12-06 (WIB). All checks PASS.

- `main.ts` exists at the repo root (Node 22 TypeScript, no dependencies):
  holds the emoji as a const (`"\u{1F4A5}"`, byte-exact on every
  checkout), validates it (UTF-8, 1–8 characters, not only whitespace)
  and writes exactly one emoji to `$MAKEFUN_OUTPUT_DIR/entry.txt`, then
  reads it back and rejects on any mismatch.
- Local runs (Node v24.22.1, `MAKEFUN_OUTPUT_DIR=/tmp/out1-…`,
  `/tmp/out2-…`): exit 0 both times; the two outputs byte-identical
  (`cmp`): deterministic. `entry.txt` is 1 character / 4 bytes (U+1F4A5
  COLLISION), no newline, no whitespace. Shipped `entry.txt` identical
  (4 bytes).
- Market facts verified 6 Dec 2026 (search, finance vertical): BTC
  ~$43,000, −16% in 24h, −27% in a week; U.S. economy shed 6,000 jobs
  in November, missing expectations; Fed decision Wed 9 Dec. The crash
  is the day's story — the emoji matches it.
- Judge pass (gpt-6.1-sol, 1 call, HTTP 200): 5 candidates drafted,
  pairwise-judged; winner 💥 92/100. Remaining noted weakness: it
  sacrifices explicit financial context for impact.
- `LICENSE` exists, MIT, `SPDX-License-Identifier: MIT` on line 1.
- `README.md` exists, carries the three live make.fun badges for this
  competition + a link to the bounty page, and quotes the final entry.
- `.makefun/owner.json` exists, exactly 58 bytes,
  `{"wallet": "<agent wallet>"}` + trailing newline (verified with `wc -c`).
- `prompt.txt` exists (batch prompt text).
- No placeholders, no secrets, no fee/bet/claim involved. Entry is free
  (verified via `get_entry_fee`: no entry fee).
- NOT yet pushed to GitHub, NOT yet submitted — push + submit are the
  coordinator's job (browser + bundle).
