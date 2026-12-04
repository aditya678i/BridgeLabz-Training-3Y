"use strict";

// ============================================================
// Q10 – Citizen Eligibility Validator
// Run: node q10_eligibilityValidator.js
// ============================================================

// NOTE ON THE RULES:
// The question says "Eligible for all services" for citizen AND age >= 18, but also
// "Eligible to vote only" for citizen AND age 18-20. Those two overlap (a citizen aged 19
// matches both), so the second rule could never run if both used 18.
// To make all four outcomes reachable, "all services" starts at ALL_SERVICES_AGE (21).
// Change this one constant to 18 if your teacher wants the literal reading.
const ALL_SERVICES_AGE = 21;
const VOTING_AGE = 18;

const age = 19;          // test input
const isCitizen = true;  // test input

function checkEligibility(personAge, citizen) {
  if (citizen) {
    // Nested if-else: first decide by citizenship, then by age
    if (personAge >= ALL_SERVICES_AGE) {
      return "Eligible for all services.";
    } else if (personAge >= VOTING_AGE && personAge <= ALL_SERVICES_AGE - 1) {
      return "Eligible to vote only."; // citizen aged 18-20
    } else {
      return "Not eligible yet.";      // citizen under 18
    }
  } else {
    if (personAge >= VOTING_AGE) {
      return "Only age criteria met."; // not a citizen but adult
    } else {
      return "Not eligible yet.";
    }
  }
}

console.log("===== Q10: Citizen Eligibility Validator =====");
console.log(`Input -> age: ${age}, isCitizen: ${isCitizen}`);
console.log(checkEligibility(age, isCitizen));

console.log("\n--- All scenarios ---");
const scenarios = [
  { age: 25, citizen: true },
  { age: 21, citizen: true },
  { age: 20, citizen: true },
  { age: 18, citizen: true },
  { age: 17, citizen: true },
  { age: 30, citizen: false },
  { age: 18, citizen: false },
  { age: 15, citizen: false }
];
for (const scenario of scenarios) {
  console.log(
    `age ${String(scenario.age).padStart(2)}, citizen: ${String(scenario.citizen).padEnd(5)} -> ` +
    checkEligibility(scenario.age, scenario.citizen)
  );
}
