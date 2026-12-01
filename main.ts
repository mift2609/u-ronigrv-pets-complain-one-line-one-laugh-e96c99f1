// SPDX-License-Identifier: MIT
// Pets Complain: One Line, One Laugh — make.fun entry.
// The program writes a single original complaint, in a cat's voice,
// to /output/entry.txt. No network, no input, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I brought you a dead bird as rent, and you threw it away and then complained that I contribute nothing.";

// The gate requires 1 to 140 characters of UTF-8 text; refuse to write
// anything outside that range rather than submit an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
