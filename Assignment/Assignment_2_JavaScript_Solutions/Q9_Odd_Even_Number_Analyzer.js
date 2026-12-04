// Q9. Odd-Even Number Analyzer

const numbers = [];
const results = [];

// Add numbers 1 through 30 to an array using a loop.
for (let number = 1; number <= 30; number++) {
    numbers.push(number);
}

// Classify each number and save the result in a new array.
for (const number of numbers) {
    if (number % 3 === 0 && number % 5 === 0) {
        results.push(`${number}: FizzBuzz`);
    } else if (number % 2 === 0) {
        results.push(`${number}: Even`);
    } else {
        results.push(`${number}: Odd`);
    }
}

console.log("Number classifications:");
console.log(results);
