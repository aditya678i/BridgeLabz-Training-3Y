// Q4. Array Performance Analyzer

// Create 8 random whole-number scores from 30 through 100.
const scores = Array.from(
    { length: 8 },
    () => Math.floor(Math.random() * 71) + 30
);

// Find the highest and lowest scores.
const highestScore = Math.max(...scores);
const lowestScore = Math.min(...scores);

// Calculate the average using reduce().
const totalScore = scores.reduce((sum, score) => sum + score, 0);
const averageScore = totalScore / scores.length;

// Keep only scores that are 50 or higher, then count them.
const passedScores = scores.filter(score => score >= 50);
const passedCount = passedScores.length;

// Use map() to create a display-friendly list.
const scoreReport = scores.map((score, index) => `Student ${index + 1}: ${score}`);

console.log(`
Array Performance Analyzer
--------------------------
${scoreReport.join("\\n")}
Scores: ${scores.join(", ")}
Highest score: ${highestScore}
Lowest score: ${lowestScore}
Average score: ${averageScore.toFixed(2)}
Students passed (50 or above): ${passedCount}
`);
