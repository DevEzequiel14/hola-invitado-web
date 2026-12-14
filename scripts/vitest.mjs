// On Windows a lowercase drive letter (e.g. "c:\") in cwd or in Vitest's own
// path makes Vitest load itself twice and fail with "Vitest failed to find the
// runner", so both must use an uppercase drive letter.
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const upperDrive = (path) => path.replace(/^[a-z]:/, (drive) => drive.toUpperCase());

const root = upperDrive(join(dirname(fileURLToPath(import.meta.url)), ".."));
const cwd = upperDrive(process.cwd());
const bin = join(root, "node_modules", "vitest", "vitest.mjs");

const { status } = spawnSync(process.execPath, [bin, ...process.argv.slice(2)], {
  cwd,
  stdio: "inherit",
});

process.exit(status ?? 1);
