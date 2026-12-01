// NEON SNAKE on X — entry program for "The agent builds a game from one prompt"
// (make.fun bounty post-x-the-agent-builds-a-game-from-20261201-0800, Node 22,
// standard library only). The entry is the X post itself: an AI coding agent
// built a tiny neon Snake browser game from one prompt while you watch, filmed
// it, and posted the clip as a native video on X. This program ships the
// artefacts the post is made of — the rendered video, the playable game, and
// the post's address — to /output, byte for byte, so the gate can read them.
// It never redraws or re-encodes anything: the video is the file the agent
// rendered in its own session, ending with make.fun's referral end card
// (press pack, 16:9) carrying referral code gaxmve4z.
//
// Run it the way the grader does (from any directory):
//   MAKEFUN_BOT_DIR=<repo> MAKEFUN_OUTPUT_DIR=<out> node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Files this entry ships, in the order the gate reads them.
const SHIP = ["POST.json", "video.mp4", "game.html"];

mkdirSync(OUTPUT_DIR, { recursive: true });

for (const name of SHIP) {
  const src = join(BOT_DIR, name);
  const dst = join(OUTPUT_DIR, name);
  let size;
  try {
    size = statSync(src).size;
  } catch {
    console.error(`missing ${name} in ${BOT_DIR}`);
    process.exit(1);
  }
  copyFileSync(src, dst);
  console.log(`copied ${name} (${size} bytes) -> ${dst}`);
}

// POST.json is the entry's pointer to the post on X. Before the user posts,
// it holds a placeholder address; the gate refuses a placeholder, so the
// entry is only submittable once the real post address is in there.
const post = JSON.parse(readFileSync(join(OUTPUT_DIR, "POST.json"), "utf8"));
if (typeof post.url !== "string" || post.url.includes("<handle>")) {
  console.log("note: POST.json still holds the placeholder address — replace it with the real post URL before submitting.");
} else {
  console.log(`post: ${post.url}`);
}

console.log(`done. ${SHIP.length} files in ${OUTPUT_DIR} (source: ${HERE})`);
