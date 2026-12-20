// Kopiert die SQL.js-Dateien (WebAssembly) nach /public, damit der Browser sie laden kann.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
const src = "node_modules/sql.js/dist/";
if (existsSync(src)) {
  mkdirSync("public/sqljs", { recursive: true });
  for (const f of ["sql-wasm.js", "sql-wasm.wasm"]) copyFileSync(src + f, "public/sqljs/" + f);
}
