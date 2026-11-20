"use strict";

// ============================================================
// Q6 – Employee Management System (Classes + Object Methods)
// Run: node q6_employeeManagement.js
// ============================================================

class Employee {
  constructor(id, name, department, salary) {
    this.id = id;
    this.name = name;
    this.department = department;
    this.salary = salary; // MONTHLY salary
  }

  // Annual salary = monthly salary * 12
  getAnnualSalary() {
    return this.salary * 12;
  }

  // Increases the monthly salary by the given percentage.
  applyBonus(percent) {
    if (typeof percent !== "number" || percent < 0) {
      throw new RangeError(`Bonus percent must be a non-negative number, got: ${percent}`);
    }
    this.salary += (this.salary * percent) / 100;
  }
}

const formatRupees = (amount) =>
  "₹" + amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// ---- 5 employee objects ----
const employees = [
  new Employee(101, "Amit Sharma", "Engineering", 60000),
  new Employee(102, "Sara Khan", "Design", 48000),
  new Employee(103, "Kiran Rao", "Engineering", 72000),
  new Employee(104, "Neha Verma", "HR", 40000),
  new Employee(105, "Rahul Singh", "Sales", 45000)
];

console.log("===== Q6: Employee Management System =====");

// ---- Annual salary for each employee ----
console.log("\n--- Annual salary of each employee ---");
employees.forEach((employee) => {
  console.log(
    `${employee.id} | ${employee.name.padEnd(12)} | ${employee.department.padEnd(12)} | ` +
    `monthly ${formatRupees(employee.salary)} | annual ${formatRupees(employee.getAnnualSalary())}`
  );
});

// ---- reduce(): total annual payout of the company ----
// reduce keeps a running total (accumulator) starting from 0.
const totalAnnualPayout = employees.reduce(
  (runningTotal, employee) => runningTotal + employee.getAnnualSalary(),
  0
);
console.log(`\nTotal annual payout (before bonus): ${formatRupees(totalAnnualPayout)}`);

// ---- applyBonus(): give 10% to Engineering and recompute ----
console.log("\n--- Applying 10% bonus to Engineering employees ---");
employees
  .filter((employee) => employee.department === "Engineering")
  .forEach((employee) => {
    employee.applyBonus(10);
    console.log(`${employee.name}: new monthly ${formatRupees(employee.salary)}, new annual ${formatRupees(employee.getAnnualSalary())}`);
  });

const totalAfterBonus = employees.reduce((sum, employee) => sum + employee.getAnnualSalary(), 0);
console.log(`\nTotal annual payout (after bonus): ${formatRupees(totalAfterBonus)}`);
console.log(`Extra cost of the bonus          : ${formatRupees(totalAfterBonus - totalAnnualPayout)}`);

// ---- Bonus extra: payout grouped by department using reduce ----
const payoutByDepartment = employees.reduce((groups, employee) => {
  groups[employee.department] = (groups[employee.department] || 0) + employee.getAnnualSalary();
  return groups;
}, {});
console.log("\n--- Annual payout by department ---");
for (const [department, payout] of Object.entries(payoutByDepartment)) {
  console.log(`${department.padEnd(12)}: ${formatRupees(payout)}`);
}
