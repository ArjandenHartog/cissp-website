// Builds the page data from the HTML sources in the repository root when they
// are there (a full checkout); a deploy of this folder alone uses the committed
// data/pages. Then the database migration (skipped without a database URL).
import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const pages = path.resolve(import.meta.dirname, "../../scripts/build-pages.mjs");
const run = (file) => execFileSync(process.execPath, [file], { stdio: "inherit" });

if (existsSync(pages)) run(pages);
else console.log("build-pages skipped: using the committed data/pages");
run(path.resolve(import.meta.dirname, "migrate.mjs"));
