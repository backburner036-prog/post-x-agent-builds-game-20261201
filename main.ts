// post-x-agent-builds-game-20261201 — entrypoint.
// The entry's work is the X post named in POST.json, so this program only
// copies POST.json from the repository into the output directory.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(repoDir, "POST.json"), join(outDir, "POST.json"));
console.log(`POST.json -> ${join(outDir, "POST.json")}`);
