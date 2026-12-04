// Q7. Customer Feedback Processor

const feedback =
    "Great product! Fast delivery and amazing sound quality!";

// Split the feedback into words and count them.
const words = feedback.trim().split(/\\s+/);
const wordCount = words.length;

// Convert to lowercase so the checks are not case-sensitive.
const lowerFeedback = feedback.toLowerCase();

// Check whether the feedback contains negative words.
const hasNegativeWord =
    lowerFeedback.includes("bad") || lowerFeedback.includes("poor");

// Print the result using a conditional statement.
if (!hasNegativeWord) {
    console.log("Positive Feedback");
} else {
    console.log("Needs Improvement");
}

console.log("Feedback:", feedback);
console.log("Word count:", wordCount);
