# SQL Akademie · FIAE

Interaktive SQL-Lernseite für die Ausbildung zum Fachinformatiker Anwendungsentwicklung (AP1/AP2). 100 % kostenlos, ohne externe APIs.

## Starten

```bash
npm install      # kopiert SQL.js (WebAssembly) automatisch nach public/sqljs
npm run dev      # http://localhost:3000
```

Produktion: `npm run build && npm start`. Voraussetzung: Node.js ≥ 20.

## Inhalte

| Bereich | Was es kann |
|---|---|
| **Lektionen** | 14 Lektionen auf Deutsch (Grundlagen, CREATE, INSERT, SELECT, WHERE, ORDER BY, UPDATE, DELETE, Aggregate, GROUP BY, HAVING, PK/FK, JOINs, Unterabfragen) – jede mit Live-Editor und Merksatz |
| **Visuell lernen** | Interaktives SELECT/WHERE, animierte Ausführungsreihenfolge, GROUP BY/HAVING Schritt für Schritt, INNER vs. LEFT JOIN mit Venn-Diagramm, ER-Diagramm |
| **SQL-Playground** | Echtes SQLite (sql.js) im Browser, Schema-Browser, Beispielabfragen, deutsche Fehlermeldungen, Datenbank zurücksetzen |
| **IHK-Prüfung** | 11 Aufgaben ohne Syntax-Hervorhebung/Autovervollständigung. Bewertung durch Vergleich mit der Musterlösung (Ergebnis bzw. DB-Zustand), danach Lösung + Erklärung |
| **Frontend → DB** | Echte CRUD-App: React → `fetch` → Next.js-API (`app/api/aufgaben`) → parametrisiertes SQL → SQLite → JSON, mit animiertem Ablauf |

Fortschritt wird im `localStorage` gespeichert. Dark/Light-Mode über den Button oben.

## Technik

Next.js (App Router) · TypeScript · Tailwind CSS v4 · sql.js. Die Backend-Datenbank der CRUD-Demo liegt im Arbeitsspeicher und wird beim Neustart zurückgesetzt.
