"use client";
import type { QueryExecResult } from "sql.js";
import { createSeededDb, translateError } from "./sql";
import type { Exercise } from "./exercises";
import type { Lang } from "./i18n";

export type Grade = {
  correct: boolean;
  hints: string[];
  user?: QueryExecResult;
  expected?: QueryExecResult;
  error?: string;
};

const norm = (v: unknown) => (typeof v === "number" ? (Math.round(v * 100) / 100).toString() : String(v));
const rowsOf = (r?: QueryExecResult) => (r ? r.values.map((row) => row.map(norm).join("‖")) : []);
const emptyRes: QueryExecResult = { columns: [], values: [] };

async function execute(sql: string, ex: Exercise) {
  const db = await createSeededDb();
  try {
    const res = db.exec(sql);
    if (ex.check) return ex.check.map((c) => db.exec(c)[0] ?? emptyRes);
    return [res[res.length - 1] ?? emptyRes];
  } finally {
    db.close();
  }
}

// vergleicht Ergebnis (bzw. DB-Zustand nach DML/DDL) mit der Musterlösung
export async function grade(ex: Exercise, sql: string, lang: Lang = "de"): Promise<Grade> {
  const tr = (de: string, en: string) => (lang === "en" ? en : de);
  if (!sql.trim()) return { correct: false, hints: [tr("Bitte eine SQL-Anweisung eingeben.", "Please enter an SQL statement.")] };
  const expected = await execute(ex.loesung, ex);
  let user: QueryExecResult[];
  try {
    user = await execute(sql, ex);
  } catch (e) {
    return { correct: false, hints: [], error: translateError((e as Error).message, lang), expected: expected[0] };
  }
  const hints: string[] = [];
  let correct = true;
  expected.forEach((exp, i) => {
    const u = user[i];
    let a = rowsOf(u), b = rowsOf(exp);
    if (!ex.ordered) { a = [...a].sort(); b = [...b].sort(); }
    if (JSON.stringify(a) !== JSON.stringify(b)) correct = false;
  });
  if (!correct && !ex.check) {
    const u = user[0], e = expected[0];
    if (u.columns.length !== e.columns.length) hints.push(tr(`Du gibst ${u.columns.length} Spalte(n) aus, erwartet sind ${e.columns.length}.`, `You return ${u.columns.length} column(s), expected ${e.columns.length}.`));
    if (u.values.length !== e.values.length) hints.push(tr(`Dein Ergebnis hat ${u.values.length} Zeile(n), erwartet sind ${e.values.length}.`, `Your result has ${u.values.length} row(s), expected ${e.values.length}.`));
    else if (ex.ordered) hints.push(tr("Prüfe die Sortierung (ORDER BY) und die Werte.", "Check the sort order (ORDER BY) and the values."));
    else hints.push(tr("Anzahl stimmt, aber die Werte unterscheiden sich – prüfe Bedingungen und Berechnungen.", "The row count is right but the values differ – check your conditions and calculations."));
  }
  if (!correct && ex.check) hints.push(tr("Der Zustand der Datenbank nach deiner Anweisung entspricht nicht der Erwartung.", "The database state after your statement is not what was expected."));
  return { correct, hints, user: user[0], expected: expected[0] };
}
