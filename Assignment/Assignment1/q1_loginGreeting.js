"use strict";

// ============================================================
// Q1 – Personalized Login Greeting
// Run: node q1_loginGreeting.js
// ============================================================

const userName = "Aditya";

// getHours() returns the current hour in 24-hour format (0 - 23)
const currentHour = new Date().getHours();

// Decides the greeting text from the hour.
//  - before 12        -> Morning
//  - 12 to 17 (incl.) -> Afternoon
//  - otherwise        -> Evening
function getGreeting(name, hour) {
  if (hour < 12) {
    return `Good Morning ${name}!`;
  } else if (hour >= 12 && hour <= 17) {
    return `Good Afternoon ${name}!`;
  } else {
    return `Good Evening ${name}!`;
  }
}

console.log("===== Q1: Personalized Login Greeting =====");
console.log(`Current hour: ${currentHour}`);
console.log(getGreeting(userName, currentHour));

// Extra: check the boundary hours so every branch is tested
console.log("\n--- Boundary tests ---");
for (const testHour of [0, 9, 11, 12, 15, 17, 18, 23]) {
  console.log(`Hour ${String(testHour).padStart(2, "0")} -> ${getGreeting(userName, testHour)}`);
}
