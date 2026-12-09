// Entry program for the make.fun boost-posts bounty boost-x-daily-20261209-2000.
//
// It does exactly one thing: it takes the POSTS.json that sits beside it in
// the repository and places an identical copy in the output folder the grader
// hands it. The posts themselves are the entry; nothing this program writes
// is scored, so it stays deliberately small, deterministic and free of any
// network or clock use. It reads only POSTS.json from the repository root.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const botDir = resolve(process.env.MAKEFUN_BOT_DIR ?? "/bot");
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const source = join(botDir, "POSTS.json");
const target = join(outDir, "POSTS.json");

if (!existsSync(source)) {
  console.error(`missing POSTS.json in ${botDir}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// The grader runs this program twice and expects the same bytes both
// times, so confirm the copy landed byte for byte before reporting success.
if (!readFileSync(source).equals(readFileSync(target))) {
  console.error(`POSTS.json copy to ${target} does not match ${source}`);
  process.exit(1);
}
