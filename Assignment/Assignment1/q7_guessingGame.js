"use strict";

// ============================================================
// Q7 – Smart Guessing Game (Number Range)
// Run: node q7_guessingGame.js
// ============================================================

// Math.random() gives 0 <= x < 1.  * 50 -> 0 to 49.99.  floor -> 0 to 49.  + 1 -> 1 to 50
const secretNumber = Math.floor(Math.random() * 50) + 1;

const userGuess = 25; // test value (change it to play)

// Compares a guess with the secret number using nested if conditions.
function checkGuess(secret, guess) {
  if (guess === secret) {
    return "Correct guess!";
  } else {
    // Not equal -> next level: is it within ±3 of the secret?
    if (guess >= secret - 3 && guess <= secret + 3) {
      return "Very close!";
    } else {
      // Not close -> is it higher or lower?
      if (guess > secret) {
        return "Too high";
      } else {
        return "Too low";
      }
    }
  }
}

console.log("===== Q7: Smart Guessing Game =====");
console.log(`(Secret number for testing: ${secretNumber})`);
console.log(`Your guess: ${userGuess}`);
console.log(checkGuess(secretNumber, userGuess));

// Fixed secret so every branch can be verified, including the ±3 edges
console.log("\n--- Fixed test with secret = 25 ---");
for (const guess of [25, 22, 28, 21, 29, 40, 5]) {
  console.log(`Guess ${String(guess).padStart(2)} -> ${checkGuess(25, guess)}`);
}
