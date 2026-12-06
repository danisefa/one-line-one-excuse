// One Line, One Excuse — make.fun entry (program/v1).
// The program writes one funny sentence to /output/entry.txt:
// a studio's excuse for delaying its biggest game yet again.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "The dragon we motion-captured filed for workers' comp after its third fire-breathing take, so legal has frozen the release date until the claim settles.";

// The gate only accepts 1 to 200 characters of non-blank UTF-8 text,
// so refuse to write anything that would fail it instead of
// submitting a line the judge never sees.
if (excuse.trim().length === 0 || excuse.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${excuse.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`wrote ${excuse.length} characters to /output/entry.txt`);
