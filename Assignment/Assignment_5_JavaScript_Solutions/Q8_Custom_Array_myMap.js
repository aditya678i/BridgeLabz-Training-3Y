// Q8. Create a Custom Array Method: myMap()

// Add myMap to Array.prototype so arrays can use it.
Array.prototype.myMap = function (callback) {
    const results = [];

    // Visit each array element and store the callback result.
    for (let index = 0; index < this.length; index++) {
        // Match built-in map behavior by skipping empty array slots.
        if (index in this) {
            results.push(callback(this[index], index, this));
        }
    }

    return results;
};

// Test the custom method.
const numbers = [1, 2, 3];

const doubledNumbers = numbers.myMap(function (num) {
    return num * 2;
});

console.log("Original array:", numbers);
console.log("myMap result:", doubledNumbers); // [2, 4, 6]

// Note: In real projects, avoid changing built-in prototypes unless needed.
