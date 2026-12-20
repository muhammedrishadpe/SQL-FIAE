# SQL Akademie · FIAE

Interaktive SQL-Lernseite für die Ausbildung zum Fachinformatiker Anwendungsentwicklung (AP1/AP2). 100 % kostenlos, ohne externe APIs.

## Starten

```bash
npm install      # kopiert SQL.js (WebAssembly) automatisch nach public/sqljs
npm run dev      # http://localhost:3000
```

Voraussetzung: Node.js ≥ 20. `npm run build` erzeugt eine statische Seite im Ordner `out/`.

## Live auf GitHub Pages

Bei jedem Push auf `main` baut `.github/workflows/pages.yml` die Seite und veröffentlicht sie unter
`https://<github-name>.github.io/SQL-FIAE/`.

Einmalig nötig: im Repo unter **Settings → Pages → Build and deployment → Source** „GitHub Actions“ auswählen.

## Inhalte

| Bereich | Was es kann |
|---|---|
| **Lektionen** | 14 Lektionen auf Deutsch (Grundlagen, CREATE, INSERT, SELECT, WHERE, ORDER BY, UPDATE, DELETE, Aggregate, GROUP BY, HAVING, PK/FK, JOINs, Unterabfragen) – jede mit Live-Editor und Merksatz |
| **Visuell lernen** | Interaktives SELECT/WHERE, animierte Ausführungsreihenfolge, GROUP BY/HAVING Schritt für Schritt, INNER vs. LEFT JOIN mit Venn-Diagramm, ER-Diagramm |
| **SQL-Playground** | Echtes SQLite (sql.js) im Browser, Schema-Browser, Beispielabfragen, deutsche Fehlermeldungen, Datenbank zurücksetzen |
| **KI-Tutor** | Optional: Open-Source-Modell Qwen2.5 (1,5 B) läuft per WebLLM komplett im Browser. Kostenlos, ohne API-Key. Braucht WebGPU (aktuelles Chrome oder Edge am Desktop), lädt beim ersten Start ca. 1 GB |
| **IHK-Prüfung** | 11 Aufgaben ohne Syntax-Hervorhebung/Autovervollständigung. Bewertung durch Vergleich mit der Musterlösung (Ergebnis bzw. DB-Zustand), danach Lösung + Erklärung |
| **Frontend → DB** | CRUD-App: React → HTTP-Request → API → parametrisiertes SQL → SQLite → JSON, mit animiertem Ablauf. Da GitHub Pages keinen Server hat, läuft die API simuliert im Browser (`lib/mockApi.ts`), Daten bleiben im localStorage |

Fortschritt wird im `localStorage` gespeichert. Dark/Light-Mode über den Button oben.

## Technik

Next.js (App Router) · TypeScript · Tailwind CSS v4 · sql.js.
