"use client";
import type { QueryExecResult } from "sql.js";
import { createSeededDb, translateError } from "./sql";
import type { Exercise } from "./exercises";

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

/** Bewertet eine Abgabe, indem Ergebnis bzw. Datenbankzustand mit der Musterlösung verglichen wird. */
export async function grade(ex: Exercise, sql: string): Promise<Grade> {
  if (!sql.trim()) return { correct: false, hints: ["Bitte eine SQL-Anweisung eingeben."] };
  const expected = await execute(ex.loesung, ex);
  let user: QueryExecResult[];
  try {
    user = await execute(sql, ex);
  } catch (e) {
    return { correct: false, hints: [], error: translateError((e as Error).message), expected: expected[0] };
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
    if (u.columns.length !== e.columns.length) hints.push(`Du gibst ${u.columns.length} Spalte(n) aus, erwartet sind ${e.columns.length}.`);
    if (u.values.length !== e.values.length) hints.push(`Dein Ergebnis hat ${u.values.length} Zeile(n), erwartet sind ${e.values.length}.`);
    else if (ex.ordered) hints.push("Prüfe die Sortierung (ORDER BY) und die Werte.");
    else hints.push("Anzahl stimmt, aber die Werte unterscheiden sich – prüfe Bedingungen und Berechnungen.");
  }
  if (!correct && ex.check) hints.push("Der Zustand der Datenbank nach deiner Anweisung entspricht nicht der Erwartung.");
  return { correct, hints, user: user[0], expected: expected[0] };
}
