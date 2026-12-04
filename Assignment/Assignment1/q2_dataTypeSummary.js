"use strict";

// ============================================================
// Q2 – Multi-Type Data Summary
// Run: node q2_dataTypeSummary.js
// ============================================================

// ---- Variables of different data types ----
const userName = "Aditya Singh";                    // string
const userAge = 21;                                 // number
const isStudent = true;                             // boolean
const favouriteLanguages = ["JavaScript", "Java"];  // array
const userProfile = { city: "Mathura", year: 3 };   // object
const middleName = null;                            // null
let phoneNumber;                                    // undefined (declared, no value)

// Finds the type of a value.
// typeof alone is not enough:
//   typeof []   -> "object"  (so we check Array.isArray first)
//   typeof null -> "object"  (a famous JS quirk, so we check null explicitly)
function detectType(value) {
  if (Array.isArray(value)) return "array";
  if (value === null) return "null";
  return typeof value;
}

// Makes values printable inside the table cell
function displayValue(value) {
  if (typeof value === "object" && value !== null) return JSON.stringify(value);
  return String(value);
}

const entries = [
  ["userName", userName],
  ["userAge", userAge],
  ["isStudent", isStudent],
  ["favouriteLanguages", favouriteLanguages],
  ["userProfile", userProfile],
  ["middleName", middleName],
  ["phoneNumber", phoneNumber]
];

const report = entries.map(([label, value]) => ({
  Label: label,
  Value: displayValue(value),
  "typeof": typeof value,
  "Actual type": detectType(value),
  "Array.isArray": Array.isArray(value)
}));

console.log("===== Q2: Multi-Type Data Summary =====");
// ONE console.table() statement prints the whole report
console.table(report);
