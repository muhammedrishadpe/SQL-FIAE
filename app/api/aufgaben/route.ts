import { NextResponse } from "next/server";
import initSqlJs, { type Database } from "sql.js";

// Kleines Backend: SQLite (sql.js) im Arbeitsspeicher des Servers.
// Alle Abfragen nutzen Platzhalter (?) → Schutz vor SQL-Injection.
let dbPromise: Promise<Database> | null = null;
function getDb() {
  dbPromise ??= initSqlJs().then((SQL) => {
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

type Row = { id: number; titel: string; erledigt: boolean };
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

const reply = (sql: string, params: unknown[], data: unknown, status = 200) => NextResponse.json({ sql, params, data }, { status });

export async function GET() {
  const db = await getDb();
  return reply("SELECT id, titel, erledigt FROM aufgabe ORDER BY id", [], all(db));
}

export async function POST(req: Request) {
  const { titel } = await req.json().catch(() => ({}));
  if (typeof titel !== "string" || !titel.trim() || titel.length > 120) return NextResponse.json({ error: "Titel fehlt oder ist zu lang" }, { status: 400 });
  const db = await getDb();
  const sql = "INSERT INTO aufgabe (titel) VALUES (?)";
  db.run(sql, [titel.trim()]);
  const id = Number(db.exec("SELECT last_insert_rowid()")[0].values[0][0]);
  return reply(sql, [titel.trim()], all(db).find((r) => r.id === id), 201);
}

export async function PUT(req: Request) {
  const { id, erledigt } = await req.json().catch(() => ({}));
  if (!Number.isInteger(id) || typeof erledigt !== "boolean") return NextResponse.json({ error: "Ungültige Daten" }, { status: 400 });
  const db = await getDb();
  const sql = "UPDATE aufgabe SET erledigt = ? WHERE id = ?";
  db.run(sql, [erledigt ? 1 : 0, id]);
  return reply(sql, [erledigt ? 1 : 0, id], all(db).find((r) => r.id === id) ?? null);
}

export async function DELETE(req: Request) {
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Ungültige ID" }, { status: 400 });
  const db = await getDb();
  const sql = "DELETE FROM aufgabe WHERE id = ?";
  db.run(sql, [id]);
  return reply(sql, [id], { geloescht: db.getRowsModified() });
}
