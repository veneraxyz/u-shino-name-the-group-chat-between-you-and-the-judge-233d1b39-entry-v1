import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outdir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outdir, { recursive: true });
writeFileSync(join(outdir, "entry.txt"), "me & the judge haggling over 70¢\n");
