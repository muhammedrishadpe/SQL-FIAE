"use client";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { highlight } from "@/components/SqlEditor";
import { IconDb, IconStack, IconTerminal, IconX } from "@/components/Icons";
import { apiRequest } from "@/lib/mockApi";

type Aufgabe = { id: number; titel: string; erledigt: boolean };
type Exchange = { method: string; url: string; body?: unknown; status?: number; sql?: string; params?: unknown[]; json?: unknown };

const STAGES = [
  { label: "React-Komponente", sub: "onClick → fetch()" },
  { label: "HTTP-Request", sub: "Methode + URL + JSON-Body" },
  { label: "Backend-API", sub: "validiert Eingaben" },
  { label: "SQL-Abfrage", sub: "mit ? Platzhaltern" },
  { label: "Datenbank", sub: "SQLite führt aus" },
  { label: "JSON-Response", sub: "zurück an React → neu rendern" },
];
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const METHOD_COLOR: Record<string, string> = { GET: "bg-emerald-500", POST: "bg-sky-500", PUT: "bg-amber-500", DELETE: "bg-rose-500" };

export default function Fullstack() {
  const [items, setItems] = useState<Aufgabe[]>([]);
  const [titel, setTitel] = useState("");
  const [stage, setStage] = useState(-1);
  const [ex, setEx] = useState<Exchange | null>(null);
  const [error, setError] = useState<string | null>(null);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  async function call(method: string, url: string, body?: unknown): Promise<any> {
    setError(null);
    setEx({ method, url, body });
    // Auf GitHub Pages gibt es keinen Server: die API läuft simuliert im Browser (lib/mockApi.ts).
    const req = apiRequest(method, url, body);
    for (let i = 0; i < STAGES.length - 1; i++) { setStage(i); await sleep(450); }
    const { status, json } = await req;
    setEx({ method, url, body, status, sql: json.sql, params: json.params, json });
    setStage(STAGES.length - 1);
    if (status >= 400) { setError(json.error ?? "Fehler"); return null; }
    return json.data;
  }

  const load = async () => { const d = await call("GET", "/api/aufgaben"); if (d) setItems(d); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { load(); }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const d = await call("POST", "/api/aufgaben", { titel });
    if (d) { setItems((s) => [...s, d]); setTitel(""); }
  };
  const toggle = async (a: Aufgabe) => {
    const d = await call("PUT", "/api/aufgaben", { id: a.id, erledigt: !a.erledigt });
    if (d) setItems((s) => s.map((x) => (x.id === a.id ? d : x)));
  };
  const remove = async (a: Aufgabe) => {
    const d = await call("DELETE", `/api/aufgaben?id=${a.id}`);
    if (d) setItems((s) => s.filter((x) => x.id !== a.id));
  };

  return (
    <>
      <PageHeader eyebrow="Anwendungsentwicklung" title="Vom Klick bis zur Datenbank">
        Was passiert, wenn du in einer React-App auf „Speichern“ klickst? Probiere die CRUD-App unten aus und beobachte jeden Schritt. Hinweis: Das Backend läuft hier simuliert im Browser (echtes SQLite, echte Platzhalter), weil GitHub Pages keinen Server hat.
      </PageHeader>

      {/* Ablaufdiagramm */}
      <div className="card mb-6 overflow-x-auto p-6">
        <div className="relative flex min-w-[760px] items-stretch justify-between gap-2">
          {STAGES.map((s, i) => {
            const on = i === stage, done = i < stage;
            const Icon = i === 0 || i === 5 ? IconStack : i === 4 ? IconDb : IconTerminal;
            return (
              <div key={s.label} className="flex flex-1 items-center">
                <div className={`flex-1 rounded-2xl border p-3 text-center transition-all duration-300 ${on ? "scale-105 border-brand-400 bg-brand-500 text-white shadow-xl shadow-brand-500/30" : done ? "border-brand-200 bg-brand-50 dark:border-brand-500/30 dark:bg-brand-500/10" : "border-slate-200 dark:border-white/10"}`}>
                  <Icon className={`mx-auto mb-1 ${on ? "text-white" : "text-brand-500"}`} />
                  <p className="text-xs font-bold">{s.label}</p>
                  <p className={`text-[11px] ${on ? "text-white/80" : "text-slate-500"}`}>{s.sub}</p>
                </div>
                {i < STAGES.length - 1 && (
                  <div className="relative mx-1 h-1 w-6 rounded-full bg-slate-200 dark:bg-white/10">
                    <div className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-500 to-fuchsia-500 transition-all duration-300 ${done || on ? "w-full" : "w-0"}`} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Frontend */}
        <div className="card p-6">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Frontend (React)</p>
          <h2 className="mb-4 text-lg font-bold">Meine Lernaufgaben</h2>
          <form onSubmit={add} className="mb-4 flex gap-2">
            <input value={titel} onChange={(e) => setTitel(e.target.value)} placeholder="Neue Aufgabe …" maxLength={120}
              className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10 dark:border-white/10 dark:bg-white/5" />
            <button className="btn-primary" disabled={!titel.trim()}>Hinzufügen</button>
          </form>
          {error && <p className="mb-3 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">{error}</p>}
          <ul className="space-y-2">
            {items.map((a) => (
              <li key={a.id} className="animate-fade-up group flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2.5 dark:border-white/10">
                <input type="checkbox" checked={a.erledigt} onChange={() => toggle(a)} className="h-4 w-4 accent-brand-500" />
                <span className={`flex-1 text-sm ${a.erledigt ? "text-slate-400 line-through" : ""}`}>{a.titel}</span>
                <span className="font-mono text-[11px] text-slate-400">id {a.id}</span>
                <button onClick={() => remove(a)} aria-label="Löschen" className="text-slate-300 transition hover:text-rose-500"><IconX width={16} /></button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-slate-500">Create = POST · Read = GET · Update = PUT · Delete = DELETE</p>
        </div>

        {/* Live-Inspektor */}
        <div className="card space-y-4 p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Was gerade passiert ist</p>
          {ex ? (
            <>
              <Block title="① HTTP-Request (Browser → Server)">
                <span className={`mr-2 rounded px-1.5 py-0.5 text-[11px] font-bold text-white ${METHOD_COLOR[ex.method]}`}>{ex.method}</span>
                <span className="font-mono text-sm">{ex.url}</span>
                {ex.body !== undefined && <pre className="mt-2 font-mono text-xs text-slate-500">{JSON.stringify(ex.body, null, 2)}</pre>}
              </Block>
              <Block title="② SQL im Backend (parametrisiert)">
                {ex.sql ? <>
                  <pre className="font-mono text-[13px]" dangerouslySetInnerHTML={{ __html: highlight(ex.sql) }} />
                  <p className="mt-1 font-mono text-xs text-slate-500">Parameter: {JSON.stringify(ex.params)}</p>
                </> : <p className="text-sm text-slate-400">wird ausgeführt …</p>}
              </Block>
              <Block title={`③ JSON-Response${ex.status ? ` · Status ${ex.status}` : ""}`}>
                <pre className="max-h-40 overflow-auto font-mono text-xs text-emerald-700 dark:text-emerald-300">{ex.json ? JSON.stringify((ex.json as { data?: unknown; error?: unknown }).data ?? ex.json, null, 2) : "…"}</pre>
              </Block>
            </>
          ) : <p className="text-sm text-slate-400">Noch keine Anfrage.</p>}
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Code title="Frontend: fetch() in React" code={`const res = await fetch("/api/aufgaben", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ titel }),\n});\nconst { data } = await res.json();\nsetItems([...items, data]); // UI neu rendern`} />
        <Code title="Backend: So sähe die API-Route auf einem echten Server aus (Next.js)" code={`export async function POST(req: Request) {\n  const { titel } = await req.json();\n  if (!titel) return Response.json({ error: "…" }, { status: 400 });\n  // ? = Platzhalter → kein SQL-Injection möglich\n  db.run("INSERT INTO aufgabe (titel) VALUES (?)", [titel]);\n  return Response.json({ data: neueAufgabe }, { status: 201 });\n}`} />
      </div>
      <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-100">
        <b>Sicherheit (prüfungsrelevant):</b> Niemals Benutzereingaben direkt in SQL einsetzen (<code className="font-mono">{"\"… WHERE id = \" + id"}</code>) → SQL-Injection. Immer <b>Prepared Statements</b> mit Platzhaltern verwenden. Datenbank-Zugangsdaten gehören ins Backend (z. B. Umgebungsvariablen), nie ins Frontend.
      </div>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div key={title} className="animate-fade-up rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-[#0a0c16]">
      <p className="mb-2 text-xs font-semibold text-slate-500">{title}</p>
      {children}
    </div>
  );
}

function Code({ title, code }: { title: string; code: string }) {
  return (
    <div className="card overflow-hidden">
      <p className="border-b border-slate-200 px-4 py-2 text-xs font-semibold text-slate-500 dark:border-white/10">{title}</p>
      <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-6 text-slate-700 dark:text-slate-300">{code}</pre>
    </div>
  );
}
