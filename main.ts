// Phone at 1%: the battery did not die on calls, it died on
// emotional labour, and it would do it all again.
const fs = require("fs");
const excuse = "Phone's at 1%. It spent the last 99% ignoring your ex.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outDir + "/entry.txt", excuse + "\n", "utf8");
process.stdout.write(excuse + "\n");
