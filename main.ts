// The Daily Solana Research Formula — writes the entry text to /output/entry.txt.
//
// The formula is assembled from a header plus five labelled steps joined with
// single spaces and one trailing newline, then validated against the
// competition gate (1-600 chars, not only whitespace), written to entry.txt,
// and verified by reading it back.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADER = "Daily 07:00 UTC:";

const STEPS: string[] = [
  "1) Pull SOL price and volume (CoinGecko, Binance), on-chain activity (Solscan, Helius RPC), sentiment (LunarCrush, X search).",
  "2) Score momentum: 24h change, volume spike over 2x the 7-day median, new-wallet inflow.",
  "3) Alert only if 2+ signals agree and the move tops 3%: Telegram @sol-desk, one message per coin per 6h, dedup by coin plus signal.",
  "4) Log every alert with its reason to a daily sheet; silence repeats.",
  "5) If a source fails twice, retry once, then alert DATA GAP and hold. Never alert on a single tweet.",
];

function buildFormula(): string {
  const parts = [HEADER, ...STEPS];
  for (const part of parts) {
    if (part.trim().length === 0) {
      throw new Error("empty formula part");
    }
  }
  return parts.join(" ") + "\n";
}

function validateFormula(text: string): void {
  if (text.length < 1 || text.length > 600) {
    throw new Error(`entry length ${text.length} outside the 1-600 char gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("  ")) {
    throw new Error("entry contains a double space");
  }
  if (!text.endsWith("\n")) {
    throw new Error("entry lacks its trailing newline");
  }
}

function writeEntry(outDir: string, text: string): string {
  const target = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  if (existsSync(target)) {
    rmSync(target);
  }
  writeFileSync(target, text, "utf8");
  return target;
}

function verifyEntry(target: string, expected: string): void {
  const back = readFileSync(target, "utf8");
  if (back !== expected) {
    throw new Error("entry.txt read-back mismatch");
  }
}

function main(): void {
  const formula = buildFormula();
  validateFormula(formula);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const target = writeEntry(outDir, formula);
  verifyEntry(target, formula);
  console.log(`wrote ${target} (${formula.length} chars)`);
}

main();
