"use client";
import type { Database, SqlJsStatic, QueryExecResult } from "sql.js";
import { SEED_SQL } from "./seed";

declare global {
  interface Window {
    initSqlJs?: (cfg: { locateFile: (f: string) => string }) => Promise<SqlJsStatic>;
  }
}

let sqlPromise: Promise<SqlJsStatic> | null = null;

/** Lädt SQL.js (SQLite als WebAssembly) einmalig im Browser. */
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

export function runSql(db: Database, sql: string): RunResult {
  const t = performance.now();
  try {
    const results = db.exec(sql);
    return { ok: true, results, changes: db.getRowsModified(), ms: performance.now() - t };
  } catch (e) {
    return { ok: false, error: translateError((e as Error).message) };
  }
}

/** Übersetzt typische SQLite-Fehlermeldungen ins Deutsche. */
export function translateError(msg: string): string {
  const rules: [RegExp, string][] = [
    [/no such table: (\S+)/, "Tabelle „$1“ existiert nicht. Tipp: Schreibweise prüfen."],
    [/no such column: (\S+)/, "Spalte „$1“ existiert nicht. Tipp: Spaltennamen im Schema prüfen."],
    [/near "(.+?)": syntax error/, "Syntaxfehler in der Nähe von „$1“."],
    [/incomplete input/, "Die Abfrage ist unvollständig (fehlt z. B. eine Klammer?)."],
    [/UNIQUE constraint failed: (\S+)/, "UNIQUE-Verletzung: Der Wert in $1 existiert bereits."],
    [/FOREIGN KEY constraint failed/, "Fremdschlüssel-Verletzung: Der referenzierte Datensatz existiert nicht (oder wird noch verwendet)."],
    [/NOT NULL constraint failed: (\S+)/, "$1 darf nicht leer (NULL) sein."],
    [/table (\S+) already exists/, "Tabelle „$1“ existiert bereits."],
    [/misuse of aggregate/, "Aggregatfunktion falsch verwendet – Aggregate gehören in SELECT/HAVING, nicht in WHERE."],
    [/a GROUP BY clause is required before HAVING/, "HAVING braucht ein GROUP BY davor."],
    [/ambiguous column name: (\S+)/, "Spalte „$1“ ist mehrdeutig – Tabellennamen davor schreiben (z. B. k.$1)."],
  ];
  for (const [re, de] of rules) {
    const m = msg.match(re);
    if (m) return de.replace("$1", m[1] ?? "");
  }
  return msg;
}
