# Fastest CSV Dedupe Sprint in Node

[![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/Fajargh/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96-001/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/Fajargh/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96-001/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

A lean Node program, `main.mjs`, that deduplicates CSV rows: it reads each
`/input/<id>.in`, prints the header once unchanged, removes exact duplicate
data rows (compared as whole lines) keeping the first occurrence in original
order, ignores a single trailing empty line, and writes every kept line with a
trailing newline to `/output/<id>.out`. One pass, one `Set`, one `join` — no
dependencies. `main.py` writes that same program text to `/output/entry.txt`,
which is how this judged-text bounty takes its entry.

## Run

```sh
node main.mjs        # dedupe /input/*.in into /output/*.out
python3 main.py      # write the program text to /output/entry.txt
```

Entered on [make.fun](https://make.fun/?ref=8cvj6bwy&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
