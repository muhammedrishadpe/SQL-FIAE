"use client";
import type { Database } from "sql.js";
import { loadSqlJs } from "./sql";

// GitHub Pages hat keinen Server, deshalb spielt diese Datei die REST-API im Browser nach.

export type ApiResponse = { status: number; json: { sql?: string; params?: unknown[]; data?: unknown; error?: string } };
type Row = { id: number; titel: string; erledigt: boolean };
const KEY = "sql-fiae-crud-v1";

let dbPromise: Promise<Database> | null = null;
function getDb() {
  dbPromise ??= loadSqlJs().then((SQL) => {
    const saved = localStorage.getItem(KEY);
    if (saved) {
      try {
        return new SQL.Database(Uint8Array.from(atob(saved), (c) => c.charCodeAt(0)));
      } catch {}
    }
    const db = new SQL.Database();
    db.run(`CREATE TABLE aufgabe (
      id       INTEGER PRIMARY KEY AUTOINCREMENT,
      titel    TEXT NOT NULL,
      erledigt INTEGER NOT NULL DEFAULT 0
    )`);
    for (const t of ["SELECT-Grundlagen wiederholen", "JOINs üben", "Probeprüfung AP2"]) db.run("INSERT INTO aufgabe (titel) VALUES (?)", [t]);
    return db;
  });
  return dbPromise;
}

function persist(db: Database) {
  const bytes = db.export();
  let s = "";
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  localStorage.setItem(KEY, btoa(s));
}

function all(db: Database): Row[] {
  const stmt = db.prepare("SELECT id, titel, erledigt FROM aufgabe ORDER BY id");
  const rows: Row[] = [];
  while (stmt.step()) {
    const r = stmt.getAsObject();
    rows.push({ id: Number(r.id), titel: String(r.titel), erledigt: !!r.erledigt });
  }
  stmt.free();
  return rows;
}

const ok = (sql: string, params: unknown[], data: unknown, status = 200): ApiResponse => ({ status, json: { sql, params, data } });
const fail = (status: number, error: string): ApiResponse => ({ status, json: { error } });

export async function apiRequest(method: string, url: string, body?: unknown): Promise<ApiResponse> {
  const db = await getDb();
  const b = (body ?? {}) as Record<string, unknown>;
  switch (method) {
    case "GET":
      return ok("SELECT id, titel, erledigt FROM aufgabe ORDER BY id", [], all(db));
    case "POST": {
      const titel = typeof b.titel === "string" ? b.titel.trim() : "";
      if (!titel || titel.length > 120) return fail(400, "Titel fehlt oder ist zu lang");
      const sql = "INSERT INTO aufgabe (titel) VALUES (?)";
      db.run(sql, [titel]);
      const id = Number(db.exec("SELECT last_insert_rowid()")[0].values[0][0]);
      persist(db);
      return ok(sql, [titel], all(db).find((r) => r.id === id), 201);
    }
    case "PUT": {
      if (!Number.isInteger(b.id) || typeof b.erledigt !== "boolean") return fail(400, "Ungültige Daten");
      const sql = "UPDATE aufgabe SET erledigt = ? WHERE id = ?";
      const params = [b.erledigt ? 1 : 0, b.id as number];
      db.run(sql, params);
      persist(db);
      return ok(sql, params, all(db).find((r) => r.id === b.id) ?? null);
    }
    case "DELETE": {
      const id = Number(new URL(url, "http://x").searchParams.get("id"));
      if (!Number.isInteger(id)) return fail(400, "Ungültige ID");
      const sql = "DELETE FROM aufgabe WHERE id = ?";
      db.run(sql, [id]);
      const geloescht = db.getRowsModified();
      persist(db);
      return ok(sql, [id], { geloescht });
    }
  }
  return fail(405, "Methode nicht erlaubt");
}
