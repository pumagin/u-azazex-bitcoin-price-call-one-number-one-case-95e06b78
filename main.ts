// Bitcoin Price Call: One Number, One Case (make.fun)
// Writes one definite BTC/USD forecast for 21:00 WIB (14:00 UTC) on
// 5 December 2026 to /output/entry.txt.
//
// The call (researched 4 Dec 2026, ~03:50 UTC): BTC was trading around
// $52,300 after Thursday's 14% capitulation to $50,823 — its lowest since
// August 2024 — triggered by the US quantum-encryption warning (NSA/CISA/
// White House, 2 Dec). RSI at 17.38 is extremely oversold and the low held,
// so the base case is a relief bounce toward the $56,720 7-day midpoint,
// capped below the $60,000 reclaim level. A daily close below $49,500
// (which opens $44,000) would invalidate the call.
import { isAbsolute, join, resolve } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)));
const env = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = env === undefined || env === ""
  ? join(ROOT, "out")
  : isAbsolute(env)
    ? env
    : resolve(ROOT, env);

const FORECAST =
  "BTC $54,800 at 21:00 WIB 5 Dec. Thursday's 14% washout to $50,823 " +
  "left RSI at 17.38, extremely oversold, and the low held — a relief " +
  "bounce halfway toward the $56,720 7-day midpoint, far below the " +
  "$60,000 reclaim level. Wrong on a daily close below $49,500, which " +
  "opens $44,000.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORECAST, "utf8");
