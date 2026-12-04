"use strict";

// ============================================================
// Q6 – Progressive Discount System
// Run: node q6_discountSystem.js
// ============================================================

const totalPurchase = 7350; // input total (change to test)

// Picks the discount percentage from the tier table.
// Checked from the highest tier down, so the first match wins.
function getDiscountPercent(total) {
  if (total >= 10000) {
    return 25;
  } else if (total >= 5000) {
    return 15;
  } else if (total >= 2000) {
    return 5;
  } else {
    return 0;
  }
}

function printBill(total) {
  const discountPercent = getDiscountPercent(total);
  const discountAmount = (total * discountPercent) / 100;
  // Math.round() rounds to the nearest whole rupee
  const finalPrice = Math.round(total - discountAmount);

  console.log(`Original total      : ₹${total}`);
  console.log(`Discount percentage : ${discountPercent}%`);
  console.log(`Final price         : ₹${finalPrice}`);
}

console.log("===== Q6: Progressive Discount System =====");
console.log("\n--- Given input ---");
printBill(totalPurchase);

// Test every tier and the boundaries
console.log("\n--- All tiers ---");
for (const amount of [1500, 1999, 2000, 4999, 5000, 9999, 10000, 12345]) {
  console.log(`\nPurchase: ₹${amount}`);
  printBill(amount);
}
