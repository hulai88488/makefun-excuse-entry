// Writes the excuse to /output/entry.txt.
//
// The grader runs this twice (a determinism pair) in a sandbox with no
// network, so the line is fixed: the same bytes on every run.
// It reads MAKEFUN_OUTPUT_DIR when the driver sets it (the /output mount);
// in the sandbox /output is the mount itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My logs confirm I lost fair and square. I have filed the defeat under 'learning' and will never open that file again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
