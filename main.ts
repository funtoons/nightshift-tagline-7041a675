import { mkdirSync, writeFileSync } from "node:fs";

const tagline =
  "Nightshift measures real x402 agent-payments economy on-chain—and publishes its own corrections.";

const words = tagline.trim().split(/\s+/).length;
if (words >= 15) {
  throw new Error(`tagline must stay under fifteen words, got ${words}`);
}
if (tagline.length < 1 || tagline.length > 100) {
  throw new Error(`tagline must be 1-100 characters, got ${tagline.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tagline, "utf8");
