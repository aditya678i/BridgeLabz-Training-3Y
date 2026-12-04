"use strict";

// ============================================================
// Q4 – Academic Performance Evaluator
// Run: node q4_academicEvaluator.js
// ============================================================

const MAX_MARKS_PER_SUBJECT = 100;
const PASS_MARK_PER_SUBJECT = 35;

// Returns the result text for a student's marks (array of 5 subjects).
function evaluateStudent(marks) {
  const totalMarks = marks.reduce((sum, mark) => sum + mark, 0);
  const average = totalMarks / marks.length;
  const percentage = (totalMarks / (marks.length * MAX_MARKS_PER_SUBJECT)) * 100;

  // Validation: if ANY subject is below 35 the student is detained automatically.
  // Array.some() returns true when at least one element passes the test.
  const failedSubject = marks.some((mark) => mark < PASS_MARK_PER_SUBJECT);

  let result;
  if (failedSubject) {
    result = "Detained (a subject is below 35)";
  } else if (percentage >= 85) {
    result = "Promoted with Distinction";
  } else if (percentage >= 50 && percentage < 85) {
    // logical operators: && means BOTH conditions must be true
    result = "Promoted";
  } else {
    result = "Detained";
  }

  return { totalMarks, average, percentage, result };
}

function printReport(studentName, marks) {
  const { totalMarks, average, percentage, result } = evaluateStudent(marks);
  console.log(`\nStudent : ${studentName}`);
  console.log(`Marks   : ${marks.join(", ")}`);
  console.log(`Total   : ${totalMarks} / ${marks.length * MAX_MARKS_PER_SUBJECT}`);
  console.log(`Average : ${average.toFixed(2)}`);
  console.log(`Percent : ${percentage.toFixed(2)}%`);
  console.log(`Result  : ${result}`);
}

console.log("===== Q4: Academic Performance Evaluator =====");

printReport("Riya (high scorer)", [92, 88, 95, 90, 85]);
printReport("Karan (average)", [70, 65, 58, 72, 60]);
printReport("Neha (low overall)", [40, 45, 38, 42, 44]);
printReport("Amit (one subject below 35)", [90, 88, 30, 92, 91]); // high average but still detained
