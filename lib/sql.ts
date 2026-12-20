"use client";
import type { Database, SqlJsStatic, QueryExecResult } from "sql.js";
import { SEED_SQL } from "./seed";
import type { Lang } from "./i18n";

declare global {
  interface Window {
    initSqlJs?: (cfg: { locateFile: (f: string) => string }) => Promise<SqlJsStatic>;
  }
}

let sqlPromise: Promise<SqlJsStatic> | null = null;

export function loadSqlJs(): Promise<SqlJsStatic> {
  if (sqlPromise) return sqlPromise;
  const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/sqljs/";
  sqlPromise = new Promise((resolve, reject) => {
    const start = () =>
      window.initSqlJs!({ locateFile: (f) => base + f }).then(resolve, reject);
    if (typeof window.initSqlJs === "function") return start();
    const s = document.createElement("script");
    s.src = base + "sql-wasm.js";
    s.onload = start;
    s.onerror = () => reject(new Error("SQL.js konnte nicht geladen werden"));
    document.head.appendChild(s);
  });
  sqlPromise.catch(() => (sqlPromise = null));
  return sqlPromise;
}

export async function createSeededDb(): Promise<Database> {
  const SQL = await loadSqlJs();
  const db = new SQL.Database();
  db.exec(SEED_SQL);
  return db;
}

export type RunResult =
  | { ok: true; results: QueryExecResult[]; changes: number; ms: number }
  | { ok: false; error: string };

export function runSql(db: Database, sql: string, lang: Lang = "de"): RunResult {
  const t = performance.now();
  try {
    const results = db.exec(sql);
    return { ok: true, results, changes: db.getRowsModified(), ms: performance.now() - t };
  } catch (e) {
    return { ok: false, error: translateError((e as Error).message, lang) };
  }
}

const RULES: [RegExp, string, string][] = [
  [/no such table: (\S+)/, "Tabelle „$1“ existiert nicht. Tipp: Schreibweise prüfen.", "Table “$1” does not exist. Tip: check the spelling."],
  [/no such column: (\S+)/, "Spalte „$1“ existiert nicht. Tipp: Spaltennamen im Schema prüfen.", "Column “$1” does not exist. Tip: check the column names in the schema."],
  [/near "(.+?)": syntax error/, "Syntaxfehler in der Nähe von „$1“.", "Syntax error near “$1”."],
  [/incomplete input/, "Die Abfrage ist unvollständig (fehlt z. B. eine Klammer?).", "The query is incomplete (missing a bracket?)."],
  [/UNIQUE constraint failed: (\S+)/, "UNIQUE-Verletzung: Der Wert in $1 existiert bereits.", "UNIQUE violation: the value in $1 already exists."],
  [/FOREIGN KEY constraint failed/, "Fremdschlüssel-Verletzung: Der referenzierte Datensatz existiert nicht (oder wird noch verwendet).", "Foreign key violation: the referenced record doesn't exist (or is still in use)."],
  [/NOT NULL constraint failed: (\S+)/, "$1 darf nicht leer (NULL) sein.", "$1 must not be empty (NULL)."],
  [/table (\S+) already exists/, "Tabelle „$1“ existiert bereits.", "Table “$1” already exists."],
  [/misuse of aggregate/, "Aggregatfunktion falsch verwendet – Aggregate gehören in SELECT/HAVING, nicht in WHERE.", "Aggregate function used wrongly – aggregates belong in SELECT/HAVING, not in WHERE."],
  [/a GROUP BY clause is required before HAVING/, "HAVING braucht ein GROUP BY davor.", "HAVING needs a GROUP BY before it."],
  [/ambiguous column name: (\S+)/, "Spalte „$1“ ist mehrdeutig – Tabellennamen davor schreiben (z. B. k.$1).", "Column “$1” is ambiguous – put the table name in front (e.g. k.$1)."],
];

export function translateError(msg: string, lang: Lang = "de"): string {
  for (const [re, de, en] of RULES) {
    const m = msg.match(re);
    if (m) return (lang === "en" ? en : de).replace(/\$1/g, m[1] ?? "");
  }
  return msg;
}
