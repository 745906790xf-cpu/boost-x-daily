// Entry program for make.fun's boost-x-daily bounty (Node 22, standard library only).
// The entry itself is the four X posts named in POSTS.json; this program validates
// POSTS.json, copies it from the repository root into the output directory, and exits 0.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate POSTS.json before copying: it must be an object whose "posts" is an
// array of 1-4 X post URLs of the form https://x.com/<handle>/status/<id>.
// Anything else means the entry payload is malformed, so fail loudly instead
// of handing the grader a file it cannot score.
const POST_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

function fail(reason: string): never {
  console.error(`POSTS.json is invalid: ${reason}`);
  process.exit(1);
}

function validatePosts(postsPath: string): string[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(postsPath, 'utf8'));
  } catch (err) {
    fail(`could not read/parse ${postsPath}: ${(err as Error).message}`);
  }
  const posts = (parsed as { posts?: unknown })?.posts;
  if (!Array.isArray(posts)) fail('"posts" must be an array of X post URLs');
  if (posts.length < 1 || posts.length > 4) {
    fail(`expected 1-4 post URLs, found ${posts.length}`);
  }
  for (const post of posts) {
    if (typeof post !== 'string' || !POST_URL.test(post)) {
      fail(`not an X post URL: ${JSON.stringify(post)}`);
    }
  }
  return posts as string[];
}

const postsPath = join(BOT_DIR, 'POSTS.json');
const posts = validatePosts(postsPath);

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`could not copy POSTS.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
console.log(`copied POSTS.json to ${OUTPUT_DIR} (${posts.length} post${posts.length === 1 ? '' : 's'}):`);
for (const post of posts) console.log(`  ${post}`);
