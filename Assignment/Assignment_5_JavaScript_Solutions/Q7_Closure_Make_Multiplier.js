// Q7. Closure - Make Multiplier

function makeMultiplier(multiplier) {
    // The returned function remembers the multiplier variable.
    return function (number) {
        return number * multiplier;
    };
}

// Create functions that remember different multiplier values.
const triple = makeMultiplier(3);
const double = makeMultiplier(2);

console.log(triple(5)); // 15
console.log(double(5)); // 10

// Closure explanation:
// The inner function keeps access to the multiplier variable
// from makeMultiplier(), even after makeMultiplier() has finished.
