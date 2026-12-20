import type { Lang } from "./i18n";
import { LESSONS_EN, LEVEL_EN } from "./lessons.en";

export type Lesson = {
  id: string;
  title: string;
  level: "Einsteiger" | "Grundlagen" | "Fortgeschritten";
  kurz: string;
  theorie: string[];
  syntax: string;
  beispiel: string;
  merke: string;
  visual?: { href: string; label: string };
};

export const LESSONS: Lesson[] = [
  {
    id: "grundlagen",
    title: "Was ist eine Datenbank?",
    level: "Einsteiger",
    kurz: "Tabellen, Zeilen, Spalten und das DBMS.",
    theorie: [
      "Eine **relationale Datenbank** speichert Daten in **Tabellen** (Relationen). Jede **Zeile** ist ein Datensatz (Tupel), jede **Spalte** ein Attribut mit festem Datentyp.",
      "Das **DBMS** (z. B. SQLite, MySQL, PostgreSQL) verwaltet die Daten. Mit **SQL** (Structured Query Language) sprichst du mit dem DBMS.",
      "SQL teilt sich in **DDL** (Struktur: `CREATE`, `ALTER`, `DROP`), **DML** (Daten: `INSERT`, `UPDATE`, `DELETE`), **DQL** (Abfragen: `SELECT`) und **DCL** (Rechte: `GRANT`, `REVOKE`).",
    ],
    syntax: "SELECT * FROM tabelle;",
    beispiel: "SELECT * FROM kunde;",
    merke: "Tabelle = Relation, Zeile = Datensatz/Tupel, Spalte = Attribut. SQL-Schlüsselwörter sind nicht case-sensitiv, aber man schreibt sie meist GROSS.",
  },
  {
    id: "create",
    title: "CREATE TABLE",
    level: "Einsteiger",
    kurz: "Tabellen mit Datentypen und Primärschlüssel anlegen.",
    theorie: [
      "Mit `CREATE TABLE` legst du eine neue Tabelle an. Für jede Spalte gibst du einen **Namen** und einen **Datentyp** an, z. B. `INTEGER`, `TEXT`, `REAL`, `DATE`, `VARCHAR(50)`.",
      "Der **Primärschlüssel** (`PRIMARY KEY`) identifiziert jeden Datensatz eindeutig. Er darf nicht doppelt und nicht `NULL` sein.",
      "Weitere Constraints: `NOT NULL` (Pflichtfeld), `UNIQUE` (eindeutig), `DEFAULT` (Standardwert), `CHECK` (Bedingung).",
    ],
    syntax: "CREATE TABLE name (\n  spalte1 DATENTYP PRIMARY KEY,\n  spalte2 DATENTYP NOT NULL\n);",
    beispiel: "CREATE TABLE schulung (\n  schulung_id INTEGER PRIMARY KEY,\n  titel       TEXT NOT NULL,\n  tage        INTEGER DEFAULT 1\n);\nINSERT INTO schulung (titel, tage) VALUES ('SQL Basics', 2);\nSELECT * FROM schulung;",
    merke: "Jede Tabelle braucht einen Primärschlüssel. In der IHK-Prüfung immer Datentyp + PRIMARY KEY + ggf. FOREIGN KEY angeben.",
  },
  {
    id: "insert",
    title: "INSERT INTO",
    level: "Einsteiger",
    kurz: "Neue Datensätze einfügen.",
    theorie: [
      "`INSERT INTO` fügt neue Zeilen ein. Nenne am besten **immer die Spalten**, dann ist die Reihenfolge eindeutig.",
      "Texte stehen in **einfachen Anführungszeichen** (`'Berlin'`), Zahlen ohne. Mehrere Zeilen können mit Komma getrennt eingefügt werden.",
    ],
    syntax: "INSERT INTO tabelle (spalte1, spalte2)\nVALUES (wert1, wert2);",
    beispiel: "INSERT INTO kunde (vorname, nachname, ort)\nVALUES ('Jonas', 'Berger', 'Leipzig');\nSELECT * FROM kunde;",
    merke: "Strings in 'einfache' Anführungszeichen. Spaltenliste angeben – das verhindert Fehler, wenn sich die Tabelle ändert.",
  },
  {
    id: "select",
    title: "SELECT",
    level: "Einsteiger",
    kurz: "Daten abfragen, Spalten auswählen, Aliase.",
    theorie: [
      "`SELECT` wählt **Spalten** aus (Projektion), `FROM` nennt die **Tabelle**. `*` bedeutet alle Spalten.",
      "Mit `AS` vergibst du einen **Alias**, z. B. für berechnete Spalten: `preis * 1.19 AS brutto`.",
      "`DISTINCT` entfernt doppelte Zeilen aus dem Ergebnis.",
    ],
    syntax: "SELECT spalte1, spalte2 AS alias\nFROM tabelle;",
    beispiel: "SELECT bezeichnung, preis, ROUND(preis * 1.19, 2) AS brutto\nFROM artikel;",
    merke: "SELECT = welche Spalten, FROM = welche Tabelle. Vermeide * in echten Programmen – nur nötige Spalten abfragen.",
    visual: { href: "/visuell#select", label: "SELECT animiert ansehen" },
  },
  {
    id: "where",
    title: "WHERE",
    level: "Einsteiger",
    kurz: "Zeilen filtern mit Bedingungen.",
    theorie: [
      "`WHERE` filtert **Zeilen** (Selektion). Nur Zeilen, für die die Bedingung **wahr** ist, kommen ins Ergebnis.",
      "Operatoren: `=`, `<>` bzw. `!=`, `<`, `>`, `<=`, `>=`, `AND`, `OR`, `NOT`, `BETWEEN a AND b`, `IN (…)`, `LIKE 'M%'` (`%` = beliebig viele Zeichen, `_` = genau eins).",
      "`NULL` prüfst du **nur** mit `IS NULL` bzw. `IS NOT NULL` – niemals mit `= NULL`!",
    ],
    syntax: "SELECT * FROM tabelle\nWHERE bedingung1 AND bedingung2;",
    beispiel: "SELECT vorname, nachname, gehalt\nFROM mitarbeiter\nWHERE gehalt > 3800 AND abteilung_id IN (1, 2);",
    merke: "WHERE filtert einzelne Zeilen VOR dem Gruppieren. NULL immer mit IS NULL prüfen.",
    visual: { href: "/visuell#where", label: "WHERE-Filter animiert" },
  },
  {
    id: "order-by",
    title: "ORDER BY & LIMIT",
    level: "Grundlagen",
    kurz: "Ergebnisse sortieren und begrenzen.",
    theorie: [
      "`ORDER BY spalte ASC` sortiert aufsteigend (Standard), `DESC` absteigend. Mehrere Sortierkriterien mit Komma.",
      "`LIMIT n` gibt nur die ersten n Zeilen aus – praktisch für „Top 3“-Aufgaben.",
    ],
    syntax: "SELECT * FROM tabelle\nORDER BY spalte DESC\nLIMIT 3;",
    beispiel: "SELECT bezeichnung, preis\nFROM artikel\nORDER BY preis DESC\nLIMIT 3;",
    merke: "ORDER BY steht (fast) immer am Ende. Ohne ORDER BY ist die Reihenfolge NICHT garantiert.",
  },
  {
    id: "update",
    title: "UPDATE",
    level: "Grundlagen",
    kurz: "Bestehende Datensätze ändern.",
    theorie: [
      "`UPDATE … SET` ändert Werte in bestehenden Zeilen. Mit `WHERE` bestimmst du, **welche** Zeilen.",
      "⚠️ **Ohne WHERE werden ALLE Zeilen geändert!** Teste die Bedingung vorher mit einem `SELECT`.",
    ],
    syntax: "UPDATE tabelle\nSET spalte = neuer_wert\nWHERE bedingung;",
    beispiel: "UPDATE mitarbeiter\nSET gehalt = gehalt * 1.05\nWHERE abteilung_id = 1;\nSELECT vorname, gehalt FROM mitarbeiter WHERE abteilung_id = 1;",
    merke: "UPDATE immer mit WHERE. Tipp: Erst SELECT mit derselben WHERE-Bedingung, dann UPDATE.",
  },
  {
    id: "delete",
    title: "DELETE",
    level: "Grundlagen",
    kurz: "Datensätze löschen.",
    theorie: [
      "`DELETE FROM` löscht Zeilen. Auch hier: **ohne WHERE wird alles gelöscht**.",
      "Fremdschlüssel schützen dich: Ein Kunde mit Bestellungen kann nicht einfach gelöscht werden (referentielle Integrität).",
      "Unterschied: `DELETE` löscht Zeilen, `DROP TABLE` löscht die ganze Tabelle inkl. Struktur.",
    ],
    syntax: "DELETE FROM tabelle\nWHERE bedingung;",
    beispiel: "DELETE FROM artikel WHERE bestand > 200;\nSELECT * FROM artikel;",
    merke: "DELETE = Daten weg, Tabelle bleibt. DROP = Tabelle komplett weg.",
  },
  {
    id: "aggregate",
    title: "Aggregatfunktionen",
    level: "Grundlagen",
    kurz: "COUNT, SUM, AVG, MIN, MAX.",
    theorie: [
      "Aggregatfunktionen fassen **viele Zeilen zu einem Wert** zusammen: `COUNT(*)`, `SUM(x)`, `AVG(x)`, `MIN(x)`, `MAX(x)`.",
      "`COUNT(*)` zählt alle Zeilen, `COUNT(spalte)` nur Zeilen, in denen die Spalte **nicht NULL** ist.",
    ],
    syntax: "SELECT COUNT(*), AVG(spalte) FROM tabelle;",
    beispiel: "SELECT COUNT(*) AS anzahl,\n       ROUND(AVG(gehalt), 2) AS durchschnitt,\n       MAX(gehalt) AS hoechstes\nFROM mitarbeiter;",
    merke: "COUNT(*) zählt Zeilen, COUNT(spalte) ignoriert NULL-Werte.",
  },
  {
    id: "group-by",
    title: "GROUP BY",
    level: "Fortgeschritten",
    kurz: "Zeilen gruppieren und pro Gruppe rechnen.",
    theorie: [
      "`GROUP BY` bildet **Gruppen** aus Zeilen mit gleichem Wert. Aggregatfunktionen werden dann **pro Gruppe** berechnet.",
      "Regel: Jede Spalte im `SELECT`, die **nicht** in einer Aggregatfunktion steht, muss im `GROUP BY` stehen.",
    ],
    syntax: "SELECT spalte, COUNT(*)\nFROM tabelle\nGROUP BY spalte;",
    beispiel: "SELECT kategorie, COUNT(*) AS anzahl, ROUND(AVG(preis),2) AS schnitt\nFROM artikel\nGROUP BY kategorie;",
    merke: "Nicht-aggregierte Spalten im SELECT → müssen ins GROUP BY.",
    visual: { href: "/visuell#group", label: "GROUP BY animiert" },
  },
  {
    id: "having",
    title: "HAVING",
    level: "Fortgeschritten",
    kurz: "Gruppen filtern.",
    theorie: [
      "`HAVING` filtert **Gruppen** nach dem Gruppieren – `WHERE` filtert **Zeilen** davor.",
      "In `HAVING` dürfen Aggregatfunktionen stehen (`HAVING COUNT(*) > 2`), in `WHERE` nicht.",
    ],
    syntax: "SELECT spalte, COUNT(*)\nFROM tabelle\nGROUP BY spalte\nHAVING COUNT(*) > 1;",
    beispiel: "SELECT abteilung_id, COUNT(*) AS anzahl\nFROM mitarbeiter\nWHERE abteilung_id IS NOT NULL\nGROUP BY abteilung_id\nHAVING COUNT(*) >= 3;",
    merke: "WHERE → Zeilen filtern (vor GROUP BY). HAVING → Gruppen filtern (nach GROUP BY).",
    visual: { href: "/visuell#order", label: "Ausführungsreihenfolge" },
  },
  {
    id: "keys",
    title: "Primär- & Fremdschlüssel",
    level: "Fortgeschritten",
    kurz: "Beziehungen 1:1, 1:n und n:m.",
    theorie: [
      "Der **Primärschlüssel (PK)** identifiziert einen Datensatz eindeutig. Ein **Fremdschlüssel (FK)** verweist auf den PK einer anderen Tabelle und bildet so eine **Beziehung**.",
      "**1:n** – ein Kunde hat viele Bestellungen: der FK `kunde_id` steht auf der **n-Seite** (in `bestellung`).",
      "**n:m** – eine Bestellung enthält viele Artikel, ein Artikel ist in vielen Bestellungen: Man braucht eine **Zwischentabelle** (`bestellposition`) mit zusammengesetztem PK aus zwei FKs.",
      "**Referentielle Integrität**: Die Datenbank verhindert FK-Werte, die auf nicht vorhandene Datensätze zeigen.",
    ],
    syntax: "CREATE TABLE bestellung (\n  bestellung_id INTEGER PRIMARY KEY,\n  kunde_id INTEGER NOT NULL,\n  FOREIGN KEY (kunde_id) REFERENCES kunde(kunde_id)\n);",
    beispiel: "-- Fremdschlüssel-Verletzung: Kunde 99 gibt es nicht\nINSERT INTO bestellung (kunde_id, datum) VALUES (99, '2024-05-01');",
    merke: "1:n → FK auf die n-Seite. n:m → Zwischentabelle mit zwei FKs (zusammengesetzter PK).",
    visual: { href: "/visuell#er", label: "ER-Diagramm ansehen" },
  },
  {
    id: "joins",
    title: "JOINs",
    level: "Fortgeschritten",
    kurz: "Tabellen verbinden: INNER, LEFT JOIN.",
    theorie: [
      "Ein **JOIN** verbindet Zeilen aus zwei Tabellen über eine Bedingung, meist **FK = PK**.",
      "`INNER JOIN` liefert nur Zeilen, die in **beiden** Tabellen einen Partner haben.",
      "`LEFT JOIN` liefert **alle** Zeilen der linken Tabelle; ohne Partner werden die rechten Spalten mit `NULL` gefüllt. Typisch: „Kunden **ohne** Bestellung“ → `LEFT JOIN … WHERE b.bestellung_id IS NULL`.",
      "Nutze **Tabellen-Aliase** (`kunde k`), damit die Abfrage kurz und eindeutig bleibt.",
    ],
    syntax: "SELECT a.spalte, b.spalte\nFROM tabelle_a a\nINNER JOIN tabelle_b b ON a.id = b.a_id;",
    beispiel: "SELECT k.vorname, k.nachname, b.bestellung_id, b.datum\nFROM kunde k\nLEFT JOIN bestellung b ON b.kunde_id = k.kunde_id\nORDER BY k.kunde_id;",
    merke: "INNER = nur Treffer. LEFT = alle links + Treffer rechts (sonst NULL).",
    visual: { href: "/visuell#join", label: "JOINs interaktiv" },
  },
  {
    id: "subqueries",
    title: "Unterabfragen",
    level: "Fortgeschritten",
    kurz: "Abfragen in Abfragen (Subqueries).",
    theorie: [
      "Eine **Unterabfrage** ist ein `SELECT` in Klammern innerhalb einer anderen Abfrage. Sie wird zuerst ausgewertet.",
      "Typische Muster: Vergleich mit einem Einzelwert (`WHERE gehalt > (SELECT AVG(gehalt) FROM mitarbeiter)`) oder mit einer Liste (`WHERE kunde_id IN (SELECT kunde_id FROM bestellung)`).",
      "`NOT IN` / `NOT EXISTS` finden Datensätze **ohne** Bezug.",
    ],
    syntax: "SELECT * FROM tabelle\nWHERE spalte > (SELECT AVG(spalte) FROM tabelle);",
    beispiel: "SELECT vorname, nachname, gehalt\nFROM mitarbeiter\nWHERE gehalt > (SELECT AVG(gehalt) FROM mitarbeiter)\nORDER BY gehalt DESC;",
    merke: "Einzelwert-Subquery → =, >, <. Listen-Subquery → IN / NOT IN / EXISTS.",
  },
];

export function localizeLesson(l: Lesson, lang: Lang) {
  if (lang === "de") return { ...l, levelLabel: l.level as string, visualLabel: l.visual?.label };
  const { visual, ...en } = LESSONS_EN[l.id];
  return { ...l, ...en, levelLabel: LEVEL_EN[l.level] as string, visualLabel: visual ?? l.visual?.label };
}
