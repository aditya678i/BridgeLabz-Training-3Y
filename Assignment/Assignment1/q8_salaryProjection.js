"use strict";

// ============================================================
// Q8 – Employee Salary Projection
// Run: node q8_salaryProjection.js
// ============================================================

const currentSalary = 500000; // yearly salary in rupees
const incrementRate = 8;      // annual increment in percent
const YEARS = 5;

let salary = currentSalary;   // changes every loop iteration
const projection = [];

// For loop: year 1 to 5. Each year the salary grows by incrementRate%.
for (let year = 1; year <= YEARS; year++) {
  const incrementAmount = (salary * incrementRate) / 100;
  salary += incrementAmount; // assignment operator: salary = salary + incrementAmount

  projection.push({
    Year: year,
    "Increment (₹)": Math.round(incrementAmount),
    "Salary (₹)": Math.round(salary) // Math.round() -> nearest whole rupee
  });
}

console.log("===== Q8: Employee Salary Projection =====");
console.log(`Starting salary: ₹${currentSalary}, yearly increment: ${incrementRate}%\n`);
console.table(projection);

console.log(`Total growth in ${YEARS} years: ₹${Math.round(salary - currentSalary)}`);
