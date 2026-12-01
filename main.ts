import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "1 star: tilted 23° so winter keeps happening, gravity smashes all I drop, mosquitoes run the night shift, and rent is air, food and water daily or you die.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
console.log(`wrote ${review.length} chars to entry.txt`);
