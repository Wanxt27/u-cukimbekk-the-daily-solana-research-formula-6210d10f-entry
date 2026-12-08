// The Daily Solana Research Formula — writes the entry text to /output/entry.txt.
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "Daily 07:00 UTC: 1) Pull SOL price and volume (CoinGecko, Binance), on-chain activity (Solscan, Helius RPC), sentiment (LunarCrush, X search). 2) Score momentum: 24h change, volume spike over 2x the 7-day median, new-wallet inflow. 3) Alert only if 2+ signals agree and the move tops 3%: Telegram @sol-desk, one message per coin per 6h, dedup by coin plus signal. 4) Log every alert with its reason to a daily sheet; silence repeats. 5) If a source fails twice, retry once, then alert DATA GAP and hold. Never alert on a single tweet.\n";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const target = join(outDir, "entry.txt");
  if (existsSync(target)) {
    rmSync(target);
  }
  writeFileSync(target, FORMULA, "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== FORMULA) {
    throw new Error("entry.txt read-back mismatch");
  }
  if (FORMULA.length < 1 || FORMULA.length > 600 || FORMULA.trim().length === 0) {
    throw new Error("entry.txt fails the 1-600 char gate");
  }
  console.log(`wrote ${target} (${FORMULA.length} chars)`);
}

main();
