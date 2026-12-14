// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I dreamed I'd worked a full shift and clocked out, so getting up felt like a double booking.";

// Gate self-check: UTF-8 text of 1-120 characters, not only white space,
// one line, and squarely an excuse for oversleeping.
const chars = [...entry].length;
if (chars < 1 || chars > 120) throw new Error(`entry length ${chars} outside 1-120`);
if (!entry.trim()) throw new Error("entry is only white space");
if (/[\r\n]/.test(entry)) throw new Error("entry must be one line");
if (!/dreamed|getting up/.test(entry)) throw new Error("entry must excuse oversleeping");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
