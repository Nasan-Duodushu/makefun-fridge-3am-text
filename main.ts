// 3 a.m. fridge: dry, needy, and the pasta saw everything.
const fs = await import("node:fs/promises");

const timestamp = "3:07 a.m.";
const complaint = "You opened me, stared, and left.";
const witness = "The leftover pasta saw everything. We'll be processing this together.";
const text = [timestamp, complaint, witness].join(" ");

if (text.length > 160) throw new Error(`text is ${text.length} chars, cap is 160`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await fs.mkdir(outDir, { recursive: true });
await fs.writeFile(`${outDir}/entry.txt`, text + "\n", "utf8");
console.log(`fridge text: ${text.length} chars`);
