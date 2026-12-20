type LessonText = { title: string; kurz: string; theorie: string[]; merke: string; visual?: string };

export const LESSONS_EN: Record<string, LessonText> = {
  grundlagen: {
    title: "What is a database?",
    kurz: "Tables, rows, columns and the DBMS.",
    theorie: [
      "A **relational database** stores data in **tables** (relations). Each **row** is a record (tuple), each **column** an attribute with a fixed data type.",
      "The **DBMS** (e.g. SQLite, MySQL, PostgreSQL) manages the data. You talk to the DBMS using **SQL** (Structured Query Language).",
      "SQL is split into **DDL** (structure: `CREATE`, `ALTER`, `DROP`), **DML** (data: `INSERT`, `UPDATE`, `DELETE`), **DQL** (queries: `SELECT`) and **DCL** (permissions: `GRANT`, `REVOKE`).",
    ],
    merke: "Table = relation, row = record/tuple, column = attribute. SQL keywords are not case-sensitive, but they are usually written in UPPERCASE.",
  },
  create: {
    title: "CREATE TABLE",
    kurz: "Create tables with data types and a primary key.",
    theorie: [
      "`CREATE TABLE` creates a new table. For each column you give a **name** and a **data type**, e.g. `INTEGER`, `TEXT`, `REAL`, `DATE`, `VARCHAR(50)`.",
      "The **primary key** (`PRIMARY KEY`) uniquely identifies each record. It must not be duplicated and must not be `NULL`.",
      "More constraints: `NOT NULL` (required), `UNIQUE` (no duplicates), `DEFAULT` (default value), `CHECK` (condition).",
    ],
    merke: "Every table needs a primary key. In the IHK exam always give the data type + PRIMARY KEY + FOREIGN KEY where needed.",
  },
  insert: {
    title: "INSERT INTO",
    kurz: "Add new records.",
    theorie: [
      "`INSERT INTO` adds new rows. Always **list the columns**, then the order is clear.",
      "Text goes in **single quotes** (`'Berlin'`), numbers without. You can insert several rows at once, separated by commas.",
    ],
    merke: "Strings in 'single' quotes. Always list the columns – that prevents errors when the table changes.",
  },
  select: {
    title: "SELECT",
    kurz: "Query data, choose columns, aliases.",
    theorie: [
      "`SELECT` picks **columns** (projection), `FROM` names the **table**. `*` means all columns.",
      "`AS` gives a column an **alias**, e.g. for calculated columns: `preis * 1.19 AS brutto`.",
      "`DISTINCT` removes duplicate rows from the result.",
    ],
    merke: "SELECT = which columns, FROM = which table. Avoid * in real programs – only query the columns you need.",
    visual: "See SELECT animated",
  },
  where: {
    title: "WHERE",
    kurz: "Filter rows with conditions.",
    theorie: [
      "`WHERE` filters **rows** (selection). Only rows for which the condition is **true** end up in the result.",
      "Operators: `=`, `<>` or `!=`, `<`, `>`, `<=`, `>=`, `AND`, `OR`, `NOT`, `BETWEEN a AND b`, `IN (…)`, `LIKE 'M%'` (`%` = any number of characters, `_` = exactly one).",
      "Check `NULL` **only** with `IS NULL` or `IS NOT NULL` – never with `= NULL`!",
    ],
    merke: "WHERE filters single rows BEFORE grouping. Always check NULL with IS NULL.",
    visual: "WHERE filter animated",
  },
  "order-by": {
    title: "ORDER BY & LIMIT",
    kurz: "Sort and limit results.",
    theorie: [
      "`ORDER BY column ASC` sorts ascending (default), `DESC` descending. Several sort keys are separated by commas.",
      "`LIMIT n` returns only the first n rows – handy for “top 3” tasks.",
    ],
    merke: "ORDER BY comes (almost) last. Without ORDER BY the order is NOT guaranteed.",
  },
  update: {
    title: "UPDATE",
    kurz: "Change existing records.",
    theorie: [
      "`UPDATE … SET` changes values in existing rows. `WHERE` decides **which** rows.",
      "⚠️ **Without WHERE, ALL rows are changed!** Test the condition with a `SELECT` first.",
    ],
    merke: "Always use UPDATE with WHERE. Tip: run a SELECT with the same WHERE first, then the UPDATE.",
  },
  delete: {
    title: "DELETE",
    kurz: "Delete records.",
    theorie: [
      "`DELETE FROM` deletes rows. Again: **without WHERE everything is deleted**.",
      "Foreign keys protect you: a customer with orders cannot simply be deleted (referential integrity).",
      "Difference: `DELETE` removes rows, `DROP TABLE` removes the whole table including its structure.",
    ],
    merke: "DELETE = data gone, table stays. DROP = table completely gone.",
  },
  aggregate: {
    title: "Aggregate functions",
    kurz: "COUNT, SUM, AVG, MIN, MAX.",
    theorie: [
      "Aggregate functions combine **many rows into one value**: `COUNT(*)`, `SUM(x)`, `AVG(x)`, `MIN(x)`, `MAX(x)`.",
      "`COUNT(*)` counts all rows, `COUNT(column)` only rows where the column is **not NULL**.",
    ],
    merke: "COUNT(*) counts rows, COUNT(column) ignores NULL values.",
  },
  "group-by": {
    title: "GROUP BY",
    kurz: "Group rows and calculate per group.",
    theorie: [
      "`GROUP BY` builds **groups** of rows with the same value. Aggregate functions are then calculated **per group**.",
      "Rule: every column in `SELECT` that is **not** inside an aggregate function must appear in `GROUP BY`.",
    ],
    merke: "Non-aggregated columns in SELECT → must go into GROUP BY.",
    visual: "GROUP BY animated",
  },
  having: {
    title: "HAVING",
    kurz: "Filter groups.",
    theorie: [
      "`HAVING` filters **groups** after grouping – `WHERE` filters **rows** before.",
      "Aggregate functions are allowed in `HAVING` (`HAVING COUNT(*) > 2`), but not in `WHERE`.",
    ],
    merke: "WHERE → filter rows (before GROUP BY). HAVING → filter groups (after GROUP BY).",
    visual: "Execution order",
  },
  keys: {
    title: "Primary & foreign keys",
    kurz: "Relationships 1:1, 1:n and n:m.",
    theorie: [
      "The **primary key (PK)** uniquely identifies a record. A **foreign key (FK)** points to the PK of another table and so creates a **relationship**.",
      "**1:n** – one customer has many orders: the FK `kunde_id` sits on the **n side** (in `bestellung`).",
      "**n:m** – one order contains many products, one product is in many orders: you need a **junction table** (`bestellposition`) with a composite PK made of two FKs.",
      "**Referential integrity**: the database rejects FK values that point to records that don't exist.",
    ],
    merke: "1:n → FK on the n side. n:m → junction table with two FKs (composite PK).",
    visual: "View the ER diagram",
  },
  joins: {
    title: "JOINs",
    kurz: "Combine tables: INNER, LEFT JOIN.",
    theorie: [
      "A **JOIN** combines rows from two tables using a condition, usually **FK = PK**.",
      "`INNER JOIN` returns only rows that have a match in **both** tables.",
      "`LEFT JOIN` returns **all** rows of the left table; without a match the right columns are filled with `NULL`. Typical: “customers **without** orders” → `LEFT JOIN … WHERE b.bestellung_id IS NULL`.",
      "Use **table aliases** (`kunde k`) to keep the query short and unambiguous.",
    ],
    merke: "INNER = matches only. LEFT = everything on the left + matches on the right (otherwise NULL).",
    visual: "JOINs interactive",
  },
  subqueries: {
    title: "Subqueries",
    kurz: "Queries inside queries.",
    theorie: [
      "A **subquery** is a `SELECT` in brackets inside another query. It is evaluated first.",
      "Typical patterns: compare with a single value (`WHERE gehalt > (SELECT AVG(gehalt) FROM mitarbeiter)`) or with a list (`WHERE kunde_id IN (SELECT kunde_id FROM bestellung)`).",
      "`NOT IN` / `NOT EXISTS` find records **without** a related record.",
    ],
    merke: "Single-value subquery → =, >, <. List subquery → IN / NOT IN / EXISTS.",
  },
};

export const LEVEL_EN = { Einsteiger: "Beginner", Grundlagen: "Basics", Fortgeschritten: "Advanced" } as const;
