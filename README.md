# The 3 A.M. Outage Status Page: One Calm Line

[![make.fun · u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c.svg)](https://make.fun/c/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c)
[![rank](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c/lixiong8703/3am-outage-status-line/rank.svg)](https://make.fun/c/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c)
[![reward](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c/lixiong8703/3am-outage-status-line/reward.svg)](https://make.fun/c/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c)

## Champion line (133 characters)

```
STATUS 3 A.M.: production is down, your data is safe, next update in 15, engineers on it — we're vertical so you can stay horizontal.
```

## Why it wins on the judge's criteria

1. **Names the moment** — opens with real status-page vocabulary (`STATUS 3 A.M.:`) and states plainly that production is down.
2. **Keeps the reader steady** — the first half is a calm checklist: down, data safe, next update in 15, engineers on it. A nervous customer knows what happened, that their data is safe, and when to expect more.
3. **Earns a real laugh** — the humor is particular to a 3 A.M. outage: the paged engineers are standing up so everyone else can stay lying down. "Vertical / horizontal" is the whole on-call experience in two words.
4. **Lands in one breath** — four short status clauses, then one antithetical punchline at the very end. Quotable and screenshot-worthy.
5. **Honest and useful** — it says what is known and what is being done (engineers on it, update in 15) without pretending the fix is already in.

Both audiences are steadied in the same sentence: engineers feel seen (they are the vertical ones), customers feel covered (they may stay horizontal).

## Candidate tournament summary

20 original candidates were written and measured by script (Unicode code points), then eliminated in rounds following the judge's criterion order: naming/steadiness first, then 3 A.M.-specific humor, then one-breath landing with the punchline at the end, then honesty/usefulness and dual-audience coverage. Lines whose joke landed mid-sentence and trailed off into "in 15 minutes", generic coffee/tea comfort, and anything implying the fix was promised were cut. The final four were the refreshing-ritual line, the losing-sleep line, the pillow line, and the champion; the champion won because it is the only one carrying the full status checklist *and* an end-loaded dual-audience punchline. Runner-up: "3 A.M. update: outage confirmed, engineers paged and vertical, data safe, fix in progress. We're losing sleep so you don't have to." (131 characters).

## Run

Node 22, zero dependencies, no network:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

Writes the champion line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) with no trailing newline. The program self-checks the gate (1–140 characters, single line, non-blank, no links/placeholders/control characters, no leading/trailing whitespace) and exits 1 on violation. `argv[2]` can override the candidate text for negative testing; with no arguments it always writes the champion.

## License

MIT — see [LICENSE](LICENSE).
