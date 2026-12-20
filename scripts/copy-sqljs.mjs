// sql.js muss als statische Datei unter /public liegen
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
const src = "node_modules/sql.js/dist/";
if (existsSync(src)) {
  mkdirSync("public/sqljs", { recursive: true });
  for (const f of ["sql-wasm.js", "sql-wasm.wasm"]) copyFileSync(src + f, "public/sqljs/" + f);
}
