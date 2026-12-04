// Q2. Apply Operation Using a Callback

// This function applies the given callback to every number.
function applyOperation(numbers, operation) {
    const results = [];

    for (const number of numbers) {
        results.push(operation(number));
    }

    return results;
}

const numbers = [1, 2, 3, 4];

// Double each number.
const doubledNumbers = applyOperation(numbers, function (number) {
    return number * 2;
});

// Square each number.
const squaredNumbers = applyOperation(numbers, function (number) {
    return number * number;
});

console.log("Original numbers:", numbers);
console.log("Doubled numbers:", doubledNumbers);
console.log("Squared numbers:", squaredNumbers);
