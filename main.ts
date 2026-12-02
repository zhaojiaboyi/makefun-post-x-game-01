// Entry program for make.fun's "The agent builds a game from one prompt" bounty
// (post-x-the-agent-builds-a-game-from-20261201-0800), Node 22, standard library only.
//
// The entry itself is a post on X carrying a short video of an AI agent building
// game.html (in this repository) from one prompt, ending with make.fun's referral
// end card. POST.json at the repository root names that post. This program's only
// job is to copy POST.json into /output, where the house's gate reads it; the house
// then reads the post and its counts from X itself. Nothing written here about the
// post is scored.
//
// Run it the way the grader does, from the repository root:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(repoDir, "POST.json");
const target = join(outputDir, "POST.json");

if (!existsSync(source)) {
  console.error(`POST.json not found at ${source}`);
  process.exit(1);
}

// Fail loudly on a malformed POST.json instead of handing the gate a broken file.
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(source, "utf8"));
} catch (err) {
  console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof parsed !== "object" || parsed === null || typeof (parsed as { url?: unknown }).url !== "string") {
  console.error('POST.json must be a JSON object with a string "url" field');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);
