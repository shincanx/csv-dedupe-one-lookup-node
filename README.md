# One-Pass, One-Lookup CSV Dedupe in Node

![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)
![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/shincanx/csv-dedupe-one-lookup-node/rank.svg)
![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/shincanx/csv-dedupe-one-lookup-node/reward.svg)

Entry for the make.fun bounty [Fastest CSV Dedupe Sprint in Node](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96).

`main.ts` writes a short Node program (`main.mjs`) to `entry.txt`. The program
reads the CSV in `/input/<id>.in` and writes the deduplicated CSV to
`/output/<id>.out` in a single pass: it scans with `indexOf`, compares whole
lines (so quoted commas and escapes need no parsing), and uses one `Set`
lookup per row — the set's size grows only on a first occurrence, so the
header prints exactly once, duplicates drop out, first occurrences keep their
original order, a single trailing empty line is ignored, and every output
line ends with a newline.
