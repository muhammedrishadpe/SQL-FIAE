type ExerciseText = { titel: string; thema: string; aufgabe: string; erklaerung: string };

export const EXERCISES_EN: Record<string, ExerciseText> = {
  e1: {
    titel: "Hardware products", thema: "SELECT · WHERE · ORDER BY",
    aufgabe: "The purchasing department needs a list of all products in the category “Hardware”. Output the name (bezeichnung) and price (preis), sorted by price in descending order.",
    erklaerung: "WHERE filters the category (text in single quotes), ORDER BY … DESC sorts descending. Only output the two requested columns.",
  },
  e2: {
    titel: "New employees", thema: "WHERE with dates",
    aufgabe: "List first name, last name and start date (eintritt) of all employees who started on or after 1 January 2021.",
    erklaerung: "Dates in ISO format (YYYY-MM-DD) compare correctly as text. “On or after” means >= (inclusive).",
  },
  e3: {
    titel: "Employees per department", thema: "JOIN · GROUP BY",
    aufgabe: "For every department, output the department name and the number of its employees. Departments without employees must appear with 0.",
    erklaerung: "LEFT JOIN keeps departments without employees. COUNT(m.mitarbeiter_id) doesn't count NULL – that is how you get 0. COUNT(*) would wrongly return 1 here.",
  },
  e4: {
    titel: "Customers without orders", thema: "LEFT JOIN · IS NULL",
    aufgabe: "Marketing wants to contact inactive customers. Output first name and last name of all customers who have not placed an order yet.",
    erklaerung: "LEFT JOIN keeps all customers. Customers without orders get NULL in the order columns → filter with IS NULL. Alternative: WHERE kunde_id NOT IN (SELECT kunde_id FROM bestellung).",
  },
  e5: {
    titel: "Order value", thema: "JOIN · SUM · GROUP BY",
    aufgabe: "Calculate the total value of each order (quantity × price). Output the order number and the total value, sorted by order number.",
    erklaerung: "The price is in artikel, the quantity in bestellposition → JOIN on artikel_id. SUM(menge * preis) per order (GROUP BY bestellung_id).",
  },
  e6: {
    titel: "Expensive categories", thema: "GROUP BY · HAVING",
    aufgabe: "Output all categories and their average price where the average price is above 100 €.",
    erklaerung: "Conditions on aggregates belong in HAVING (after GROUP BY), not in WHERE.",
  },
  e7: {
    titel: "Above-average salary", thema: "Subquery",
    aufgabe: "List first name, last name and salary of all employees who earn more than the average salary of all employees.",
    erklaerung: "The average is calculated with a subquery. Writing WHERE gehalt > AVG(gehalt) directly is an error – aggregates are not allowed in WHERE.",
  },
  e8: {
    titel: "Price increase", thema: "UPDATE",
    aufgabe: "Because of rising costs, all products in the category “Zubehör” (accessories) should become 10 % more expensive. Write the SQL statement.",
    erklaerung: "UPDATE … SET … WHERE. “Increase by 10 %” means preis * 1.1 (or preis + preis * 0.1). Without WHERE every product would be affected!",
  },
  e9: {
    titel: "New customer", thema: "INSERT",
    aufgabe: "Add the customer Paul Lange from Dresden with the e-mail address paul@example.de. The customer number is assigned automatically.",
    erklaerung: "List the columns and leave out kunde_id – the INTEGER PRIMARY KEY is incremented automatically.",
  },
  e10: {
    titel: "Table projekt", thema: "CREATE TABLE · FK",
    aufgabe: "Create the table projekt with the columns projekt_id (primary key, integer), titel (text, required) and mitarbeiter_id as a foreign key to the table mitarbeiter (project lead).",
    erklaerung: "PRIMARY KEY for the ID, NOT NULL for required fields, FOREIGN KEY … REFERENCES for the relationship. The FK sits on the n side (one employee can lead many projects).",
  },
  e11: {
    titel: "Employees without department", thema: "DELETE",
    aufgabe: "Delete all employees who are not assigned to a department.",
    erklaerung: "“Not assigned to a department” = the foreign key is NULL. Check with IS NULL, not with = NULL (that is never true).",
  },
};
