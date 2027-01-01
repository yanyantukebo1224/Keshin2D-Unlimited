import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const desktop = path.resolve(here, "..");
const root = path.resolve(desktop, "..");
const output = path.join(desktop, "frontend-dist");

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const name of ["index.html", "js", "models", "vendor"]) {
  const source = path.join(root, name);
  if (!fs.existsSync(source)) {
    throw new Error(`Required frontend asset is missing: ${source}`);
  }
  fs.cpSync(source, path.join(output, name), { recursive: true });
}

console.log(`Prepared Keshin2D viewer assets in ${output}`);
