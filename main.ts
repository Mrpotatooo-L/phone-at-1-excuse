// One percent left, and somehow that still feels like a deliberate choice.
const fs = require("fs");
const path = require("path");

const line = "Phone's at 1%. It spent the last 99% ignoring your ex.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n");
console.log(line);
