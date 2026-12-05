// SOL Tomorrow: The Sharpest Call Wins.
// Writes one SOL price call for tomorrow to /output/entry.txt.
// Node 22, standard library only. Deterministic: same bytes on every run.
import * as fs from "node:fs";
import * as path from "node:path";

const TEXT =
  "SOL closes tomorrow at $57–$59: after yesterday's -18% flush to $52 on $10B volume, the low was defended twice and sellers are exhausted, so an oversold bounce toward the $58–$60 gap is the higher-probability path. Wrong if SOL closes below $52.";

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

// Gate: the entry must be UTF-8 text of 1-300 characters, not only whitespace.
// Rejecting a bad text here keeps a broken entry from ever being written.
if (TEXT.length < 1 || TEXT.length > 300 || TEXT.trim().length === 0) {
  throw new Error("entry text must be 1-300 characters and not only whitespace");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, TEXT, "utf8");
