// Q6. Event-Based Counter Simulation

let count = 0;

// Increase the shared count by one.
function increment() {
    count++;
    console.log("Count after increment:", count);
}

// Decrease the shared count by one.
function decrement() {
    count--;
    console.log("Count after decrement:", count);
}

// A nested function can access and update the outer function's variable.
function demonstrateNestedScope() {
    let nestedCount = count;

    function updateNestedCount() {
        nestedCount++;
        console.log("Nested function count:", nestedCount);
    }

    updateNestedCount();
    console.log("Count inside outer function:", nestedCount);
}

// Simulate button clicks by calling the functions manually.
increment(); // 1
increment(); // 2
decrement(); // 1
demonstrateNestedScope(); // nested count becomes 2

console.log("Main counter remains:", count); // 1
