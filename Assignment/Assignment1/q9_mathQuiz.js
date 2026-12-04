"use strict";

// ============================================================
// Q9 – Random Math Quiz Generator
// Run: node q9_mathQuiz.js
// ============================================================

const operators = ["+", "-", "*", "/"];
const QUESTION_COUNT = 5;

// Random whole number from 1 to 20
function randomNumber() {
  return Math.floor(Math.random() * 20) + 1;
}

// Calculates the correct answer with a switch statement.
// Division is rounded to 2 decimals using toFixed(2) (which returns a string, so Number() converts it back).
function calculateAnswer(firstNumber, secondNumber, operator) {
  switch (operator) {
    case "+":
      return firstNumber + secondNumber;
    case "-":
      return firstNumber - secondNumber;
    case "*":
      return firstNumber * secondNumber;
    case "/":
      return Number((firstNumber / secondNumber).toFixed(2));
    default:
      throw new Error(`Unknown operator: ${operator}`);
  }
}

console.log("===== Q9: Random Math Quiz Generator =====");

for (let questionNumber = 1; questionNumber <= QUESTION_COUNT; questionNumber++) {
  const firstNumber = randomNumber();
  const secondNumber = randomNumber();
  // Random index 0-3 picks the operator from the array
  const operator = operators[Math.floor(Math.random() * operators.length)];

  const correctAnswer = calculateAnswer(firstNumber, secondNumber, operator);

  console.log(`Q${questionNumber}: ${firstNumber} ${operator} ${secondNumber} = ?   |   Correct answer: ${correctAnswer}`);
}

// Automatic evaluation of user answers (the "evaluate user answers" part of the task)
console.log("\n--- Evaluating sample user answers ---");
const sampleQuestions = [
  { a: 12, b: 5, op: "+", userAnswer: 17 },
  { a: 7, b: 3, op: "/", userAnswer: 2.33 },
  { a: 9, b: 4, op: "*", userAnswer: 32 }
];
for (const { a, b, op, userAnswer } of sampleQuestions) {
  const correct = calculateAnswer(a, b, op);
  const verdict = userAnswer === correct ? "✔ Correct" : `✘ Wrong (correct: ${correct})`;
  console.log(`${a} ${op} ${b} -> user said ${userAnswer}: ${verdict}`);
}
