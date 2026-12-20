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
| **KI-Tutor** | Optional, über [Puter.js](https://docs.puter.com) (kostenlos, kein API-Key). Wer die KI nutzen will, meldet sich einmal mit einem kostenlosen Puter-Konto an. Fragen werden an Puter gesendet |
| **IHK-Prüfung** | 11 Aufgaben ohne Syntax-Hervorhebung/Autovervollständigung. Bewertung durch Vergleich mit der Musterlösung (Ergebnis bzw. DB-Zustand), danach Lösung + Erklärung |
| **Frontend → DB** | CRUD-App: React → HTTP-Request → API → parametrisiertes SQL → SQLite → JSON, mit animiertem Ablauf. Da GitHub Pages keinen Server hat, läuft die API simuliert im Browser (`lib/mockApi.ts`), Daten bleiben im localStorage |

Fortschritt wird im `localStorage` gespeichert. Dark/Light-Mode über den Button oben.

## Sprache

Beim ersten Besuch fragt die Seite nach Deutsch oder Englisch. Die Wahl bleibt im `localStorage`, umschalten geht jederzeit über DE/EN in der Seitenleiste. Englische Texte liegen in `lib/lessons.en.ts` und `lib/exercises.en.ts`.

## Besucherstatistik (GoatCounter)

Optional und kostenlos, ohne Cookies und ohne Banner (in der Datenschutzerklärung erwähnt).

1. Konto auf [goatcounter.com](https://www.goatcounter.com) anlegen, z. B. mit dem Code `sql-fiae`.
2. In `lib/config.ts` `GOATCOUNTER_CODE = "sql-fiae"` setzen.
3. Dort auch `OPERATOR` (Name, E-Mail) für die Datenschutzerklärung ausfüllen.

Das Dashboard zeigt Seiten, Länder, Browser, Geräte und Herkunft, aber keine personenbezogenen Daten. Wer selbst nicht gezählt werden will, nutzt den Button auf `/datenschutz`.

## Technik

Next.js (App Router) · TypeScript · Tailwind CSS v4 · sql.js.
