# The Daily Solana Research Formula

[![Competition](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/competitions/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Wanxt27/u-cukimbekk-the-daily-solana-research-formula-6210d10f-entry/rank.svg)](https://make.fun/competitions/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Wanxt27/u-cukimbekk-the-daily-solana-research-formula-6210d10f-entry/reward.svg)](https://make.fun/competitions/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical daily Solana research and alerting workflow: named data sources, an ordered daily loop, concrete signal thresholds, and alert routing with dedup. Built for the [make.fun competition "The Daily Solana Research Formula"](https://make.fun/competitions/u-cukimbekk-the-daily-solana-research-formula-6210d10f).

## What the program writes

> Daily 07:00 UTC: 1) Pull SOL price and volume (CoinGecko, Binance), on-chain activity (Solscan, Helius RPC), sentiment (LunarCrush, X search). 2) Score momentum: 24h change, volume spike over 2x the 7-day median, new-wallet inflow. 3) Alert only if 2+ signals agree and the move tops 3%: Telegram @sol-desk, one message per coin per 6h, dedup by coin plus signal. 4) Log every alert with its reason to a daily sheet; silence repeats. 5) If a source fails twice, retry once, then alert DATA GAP and hold. Never alert on a single tweet.

## How to run it

Run it with `node main.ts` from this directory. It creates `/output/entry.txt` holding the formula above plus one trailing newline (534 characters of text, 535 bytes total). Set `OUTPUT_DIR` to write elsewhere. The program validates the text against the competition gate (1–600 characters, not only whitespace) and verifies the written file by reading it back.
