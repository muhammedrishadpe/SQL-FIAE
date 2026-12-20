import type { Lang } from "./i18n";
import { EXERCISES_EN } from "./exercises.en";

export type Exercise = {
  id: string;
  titel: string;
  thema: string;
  punkte: number;
  aufgabe: string;
  loesung: string;
  erklaerung: string;
  ordered?: boolean; // Reihenfolge zählt (ORDER BY gefordert)
  check?: string[]; // für DML/DDL: Abfragen, die den Zustand danach vergleichen
};

export const EXERCISES: Exercise[] = [
  {
    id: "e1", titel: "Hardware-Artikel", thema: "SELECT · WHERE · ORDER BY", punkte: 3,
    aufgabe: "Die Einkaufsabteilung benötigt eine Liste aller Artikel der Kategorie „Hardware“. Geben Sie Bezeichnung und Preis aus, sortiert nach dem Preis absteigend.",
    loesung: "SELECT bezeichnung, preis\nFROM artikel\nWHERE kategorie = 'Hardware'\nORDER BY preis DESC;",
    erklaerung: "WHERE filtert die Kategorie (Text in einfachen Anführungszeichen), ORDER BY … DESC sortiert absteigend. Nur die geforderten zwei Spalten ausgeben.",
    ordered: true,
  },
  {
    id: "e2", titel: "Neue Mitarbeiter", thema: "WHERE mit Datum", punkte: 3,
    aufgabe: "Ermitteln Sie Vorname, Nachname und Eintrittsdatum aller Mitarbeiter, die ab dem 01.01.2021 eingetreten sind.",
    loesung: "SELECT vorname, nachname, eintritt\nFROM mitarbeiter\nWHERE eintritt >= '2021-01-01';",
    erklaerung: "Datumswerte im ISO-Format (JJJJ-MM-TT) lassen sich als Text korrekt vergleichen. „ab dem“ bedeutet >= (einschließlich).",
  },
  {
    id: "e3", titel: "Mitarbeiter je Abteilung", thema: "JOIN · GROUP BY", punkte: 5,
    aufgabe: "Geben Sie für jede Abteilung den Abteilungsnamen und die Anzahl ihrer Mitarbeiter aus. Abteilungen ohne Mitarbeiter sollen mit 0 erscheinen.",
    loesung: "SELECT a.name, COUNT(m.mitarbeiter_id) AS anzahl\nFROM abteilung a\nLEFT JOIN mitarbeiter m ON m.abteilung_id = a.abteilung_id\nGROUP BY a.abteilung_id, a.name;",
    erklaerung: "LEFT JOIN, damit auch Abteilungen ohne Mitarbeiter erhalten bleiben. COUNT(m.mitarbeiter_id) zählt NULL nicht mit – so entsteht die 0. COUNT(*) würde hier fälschlich 1 liefern.",
  },
  {
    id: "e4", titel: "Kunden ohne Bestellung", thema: "LEFT JOIN · IS NULL", punkte: 4,
    aufgabe: "Das Marketing möchte inaktive Kunden anschreiben. Geben Sie Vorname und Nachname aller Kunden aus, die noch keine Bestellung aufgegeben haben.",
    loesung: "SELECT k.vorname, k.nachname\nFROM kunde k\nLEFT JOIN bestellung b ON b.kunde_id = k.kunde_id\nWHERE b.bestellung_id IS NULL;",
    erklaerung: "LEFT JOIN behält alle Kunden. Wer keine Bestellung hat, bekommt NULL in den Bestellspalten → mit IS NULL filtern. Alternative: WHERE kunde_id NOT IN (SELECT kunde_id FROM bestellung).",
  },
  {
    id: "e5", titel: "Bestellwert", thema: "JOIN · SUM · GROUP BY", punkte: 6,
    aufgabe: "Berechnen Sie für jede Bestellung den Gesamtwert (Menge × Preis). Ausgabe: Bestellnummer und Gesamtwert, sortiert nach Bestellnummer.",
    loesung: "SELECT bp.bestellung_id, SUM(bp.menge * a.preis) AS gesamtwert\nFROM bestellposition bp\nJOIN artikel a ON a.artikel_id = bp.artikel_id\nGROUP BY bp.bestellung_id\nORDER BY bp.bestellung_id;",
    erklaerung: "Der Preis steht in artikel, die Menge in bestellposition → JOIN über artikel_id. SUM(menge * preis) pro Bestellung (GROUP BY bestellung_id).",
    ordered: true,
  },
  {
    id: "e6", titel: "Teure Kategorien", thema: "GROUP BY · HAVING", punkte: 4,
    aufgabe: "Geben Sie alle Kategorien und ihren Durchschnittspreis aus, deren Durchschnittspreis über 100 € liegt.",
    loesung: "SELECT kategorie, AVG(preis) AS durchschnitt\nFROM artikel\nGROUP BY kategorie\nHAVING AVG(preis) > 100;",
    erklaerung: "Bedingungen auf Aggregate gehören in HAVING (nach GROUP BY), nicht in WHERE.",
  },
  {
    id: "e7", titel: "Überdurchschnittliches Gehalt", thema: "Unterabfrage", punkte: 4,
    aufgabe: "Ermitteln Sie Vorname, Nachname und Gehalt aller Mitarbeiter, die mehr als das Durchschnittsgehalt aller Mitarbeiter verdienen.",
    loesung: "SELECT vorname, nachname, gehalt\nFROM mitarbeiter\nWHERE gehalt > (SELECT AVG(gehalt) FROM mitarbeiter);",
    erklaerung: "Der Durchschnitt wird per Unterabfrage berechnet. WHERE gehalt > AVG(gehalt) direkt ist ein Fehler – Aggregate sind in WHERE nicht erlaubt.",
  },
  {
    id: "e8", titel: "Preiserhöhung", thema: "UPDATE", punkte: 3,
    aufgabe: "Aufgrund gestiegener Kosten sollen alle Artikel der Kategorie „Zubehör“ um 10 % teurer werden. Schreiben Sie die SQL-Anweisung.",
    loesung: "UPDATE artikel\nSET preis = preis * 1.1\nWHERE kategorie = 'Zubehör';",
    erklaerung: "UPDATE … SET … WHERE. „Um 10 % erhöhen“ heißt preis * 1.1 (bzw. preis + preis * 0.1). Ohne WHERE wären alle Artikel betroffen!",
    check: ["SELECT artikel_id, ROUND(preis, 2) FROM artikel ORDER BY artikel_id"],
  },
  {
    id: "e9", titel: "Neuer Kunde", thema: "INSERT", punkte: 2,
    aufgabe: "Legen Sie den Kunden Paul Lange aus Dresden mit der E-Mail-Adresse paul@example.de an. Die Kundennummer wird automatisch vergeben.",
    loesung: "INSERT INTO kunde (vorname, nachname, ort, email)\nVALUES ('Paul', 'Lange', 'Dresden', 'paul@example.de');",
    erklaerung: "Spaltenliste angeben und kunde_id weglassen – der INTEGER PRIMARY KEY wird automatisch hochgezählt.",
    check: ["SELECT vorname, nachname, ort, email FROM kunde ORDER BY kunde_id"],
  },
  {
    id: "e10", titel: "Tabelle Projekt", thema: "CREATE TABLE · FK", punkte: 6,
    aufgabe: "Erstellen Sie die Tabelle projekt mit den Spalten projekt_id (Primärschlüssel, Ganzzahl), titel (Text, Pflichtfeld) und mitarbeiter_id als Fremdschlüssel auf die Tabelle mitarbeiter (Projektleitung).",
    loesung: "CREATE TABLE projekt (\n  projekt_id     INTEGER PRIMARY KEY,\n  titel          TEXT NOT NULL,\n  mitarbeiter_id INTEGER,\n  FOREIGN KEY (mitarbeiter_id) REFERENCES mitarbeiter(mitarbeiter_id)\n);",
    erklaerung: "PRIMARY KEY für die ID, NOT NULL für Pflichtfelder, FOREIGN KEY … REFERENCES für die Beziehung. Der FK steht auf der n-Seite (ein Mitarbeiter kann viele Projekte leiten).",
    check: [
      "SELECT lower(name), pk, CASE WHEN pk = 1 THEN 1 ELSE \"notnull\" END FROM pragma_table_info('projekt') ORDER BY cid",
      "SELECT lower(\"table\"), lower(\"from\") FROM pragma_foreign_key_list('projekt')",
    ],
  },
  {
    id: "e11", titel: "Mitarbeiter ohne Abteilung", thema: "DELETE", punkte: 2,
    aufgabe: "Löschen Sie alle Mitarbeiter, die keiner Abteilung zugeordnet sind.",
    loesung: "DELETE FROM mitarbeiter\nWHERE abteilung_id IS NULL;",
    erklaerung: "„Keiner Abteilung zugeordnet“ = Fremdschlüssel ist NULL. Prüfung mit IS NULL, nicht mit = NULL (das ist nie wahr).",
    check: ["SELECT mitarbeiter_id FROM mitarbeiter ORDER BY mitarbeiter_id"],
  },
];

export const localizeExercise = (e: Exercise, lang: Lang): Exercise => (lang === "de" ? e : { ...e, ...EXERCISES_EN[e.id] });
