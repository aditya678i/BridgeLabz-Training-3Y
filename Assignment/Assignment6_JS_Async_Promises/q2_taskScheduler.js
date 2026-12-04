// Q2: Task Scheduler - Microtask vs Macrotask Challenge
console.log('Start');

// Macrotask: setTimeout goes to the Macrotask (Callback) Queue
setTimeout(() => {
  console.log('Macrotask: setTimeout callback');
}, 0);

// Microtask: Promise.then() goes to the Microtask Queue
Promise.resolve().then(() => {
  console.log('Microtask: Promise.then callback');
});

// Synchronous log executes immediately on the Call Stack
console.log('Synchronous log');

console.log('End');

/*
 * Explanation:
 * 1. Synchronous code ("Start", "Synchronous log", "End") runs first on the Call Stack.
 * 2. Once the Call Stack is empty, the Event Loop drains the entire Microtask Queue
 *    (Promise.then callbacks) BEFORE picking the next task from the Macrotask Queue (setTimeout).
 */
