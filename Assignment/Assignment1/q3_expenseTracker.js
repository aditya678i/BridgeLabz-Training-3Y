"use strict";

// ============================================================
// Q3 – Monthly Expense Tracker
// Run: node q3_expenseTracker.js
// ============================================================

// Expenses for 5 categories (amounts in rupees)
const expenses = [
  { category: "Food", amount: 6500 },
  { category: "Travel", amount: 2200 },
  { category: "Rent", amount: 12000 },
  { category: "Bills", amount: 3100.5 },
  { category: "Leisure", amount: 1800 }
];

const TAX_RATE = 10; // 10 percent

// Step 1: total of all expenses (assignment operator += inside a loop)
let totalExpense = 0;
for (const expense of expenses) {
  totalExpense += expense.amount;
}

// Step 2: average = total / number of categories
const averageExpense = totalExpense / expenses.length;

// Step 3: add 10% tax to the total using assignment operators
let finalAmount = totalExpense;
finalAmount += (finalAmount * TAX_RATE) / 100; // same as: finalAmount = finalAmount + 10% of it

console.log("===== Q3: Monthly Expense Tracker =====");
console.log("\n--- Expenses ---");
for (const expense of expenses) {
  console.log(`${expense.category.padEnd(8)}: ₹${expense.amount.toFixed(2)}`);
}

// toFixed(2) rounds to 2 decimal places (it returns a string)
console.log("\n--- Summary ---");
console.log(`Total expense          : ₹${totalExpense.toFixed(2)}`);
console.log(`Average per category   : ₹${averageExpense.toFixed(2)}`);
console.log(`Tax (${TAX_RATE}%)              : ₹${(finalAmount - totalExpense).toFixed(2)}`);
console.log(`Final amount after tax : ₹${finalAmount.toFixed(2)}`);

// Dynamic update: change one value and recalculate to prove the totals follow the array
console.log("\n--- Dynamic update: Travel rises to 3000 ---");
expenses[1].amount = 3000;
const updatedTotal = expenses.reduce((sum, expense) => sum + expense.amount, 0);
const updatedFinal = updatedTotal * (1 + TAX_RATE / 100);
console.log(`New total: ₹${updatedTotal.toFixed(2)}, new final after tax: ₹${updatedFinal.toFixed(2)}`);
