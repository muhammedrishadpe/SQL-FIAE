// Beispieldatenbank: kleiner Onlineshop + Firma (typische IHK-Szenarien)
export const SEED_SQL = `
PRAGMA foreign_keys = ON;

CREATE TABLE abteilung (
  abteilung_id INTEGER PRIMARY KEY,
  name         TEXT NOT NULL,
  standort     TEXT
);

CREATE TABLE mitarbeiter (
  mitarbeiter_id INTEGER PRIMARY KEY,
  vorname        TEXT NOT NULL,
  nachname       TEXT NOT NULL,
  gehalt         REAL,
  eintritt       TEXT,
  abteilung_id   INTEGER REFERENCES abteilung(abteilung_id)
);

CREATE TABLE kunde (
  kunde_id INTEGER PRIMARY KEY,
  vorname  TEXT NOT NULL,
  nachname TEXT NOT NULL,
  ort      TEXT,
  email    TEXT UNIQUE
);

CREATE TABLE artikel (
  artikel_id  INTEGER PRIMARY KEY,
  bezeichnung TEXT NOT NULL,
  kategorie   TEXT,
  preis       REAL NOT NULL CHECK (preis >= 0),
  bestand     INTEGER DEFAULT 0
);

CREATE TABLE bestellung (
  bestellung_id INTEGER PRIMARY KEY,
  kunde_id      INTEGER NOT NULL REFERENCES kunde(kunde_id),
  datum         TEXT NOT NULL
);

CREATE TABLE bestellposition (
  bestellung_id INTEGER REFERENCES bestellung(bestellung_id),
  artikel_id    INTEGER REFERENCES artikel(artikel_id),
  menge         INTEGER NOT NULL,
  PRIMARY KEY (bestellung_id, artikel_id)
);

INSERT INTO abteilung VALUES
 (1,'IT','Berlin'),(2,'Vertrieb','Hamburg'),(3,'Personal','Berlin'),(4,'Einkauf','München');

INSERT INTO mitarbeiter VALUES
 (1,'Anna','Schmidt',4200,'2019-04-01',1),
 (2,'Ben','Müller',3900,'2021-08-15',1),
 (3,'Clara','Weber',5100,'2016-01-10',1),
 (4,'David','Fischer',3500,'2022-02-01',2),
 (5,'Emma','Wagner',3800,'2020-06-01',2),
 (6,'Felix','Becker',3300,'2023-09-01',3),
 (7,'Greta','Hoffmann',4600,'2018-11-20',2),
 (8,'Hannes','Schulz',2900,'2024-08-01',NULL);

INSERT INTO kunde VALUES
 (1,'Lena','Koch','Berlin','lena@example.de'),
 (2,'Max','Richter','Hamburg','max@example.de'),
 (3,'Sofia','Klein','Köln','sofia@example.de'),
 (4,'Tim','Wolf','Berlin','tim@example.de'),
 (5,'Mia','Neumann','München',NULL);

INSERT INTO artikel VALUES
 (1,'Laptop Pro 14','Hardware',1299.00,12),
 (2,'USB-C Dock','Hardware',149.90,40),
 (3,'Monitor 27"','Hardware',329.00,15),
 (4,'Office Lizenz','Software',99.00,100),
 (5,'Antivirus 1 Jahr','Software',39.99,250),
 (6,'Tastatur','Zubehör',59.90,60),
 (7,'Maus','Zubehör',24.90,80);

INSERT INTO bestellung VALUES
 (1,1,'2024-01-12'),(2,1,'2024-02-03'),(3,2,'2024-02-14'),
 (4,3,'2024-03-01'),(5,4,'2024-03-09'),(6,2,'2024-04-22');

INSERT INTO bestellposition VALUES
 (1,1,1),(1,7,2),(2,4,3),(3,3,2),(3,6,1),(4,5,5),(4,7,1),(5,1,2),(5,2,2),(6,4,1);
`;

export const SCHEMA_OVERVIEW = [
  { table: "abteilung", cols: ["abteilung_id PK", "name", "standort"] },
  { table: "mitarbeiter", cols: ["mitarbeiter_id PK", "vorname", "nachname", "gehalt", "eintritt", "abteilung_id FK"] },
  { table: "kunde", cols: ["kunde_id PK", "vorname", "nachname", "ort", "email"] },
  { table: "artikel", cols: ["artikel_id PK", "bezeichnung", "kategorie", "preis", "bestand"] },
  { table: "bestellung", cols: ["bestellung_id PK", "kunde_id FK", "datum"] },
  { table: "bestellposition", cols: ["bestellung_id PK/FK", "artikel_id PK/FK", "menge"] },
];
