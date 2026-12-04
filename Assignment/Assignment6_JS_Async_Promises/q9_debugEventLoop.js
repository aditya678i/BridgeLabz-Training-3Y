// Q9: Debugging the Event Loop
/*
 * Predicted Output Order:
 * 1. Script start
 * 2. Script end
 * 3. Promise callback
 * 4. Timeout callback
 *
 * Why Promises (microtasks) execute before setTimeout (macrotasks):
 * After synchronous code finishes on the Call Stack, the JavaScript Event Loop
 * always empties the entire Microtask Queue (Promises) before moving on to
 * the Macrotask Queue (setTimeout, setInterval).
 */

console.log('Script start');

setTimeout(() => console.log('Timeout callback'), 0);

Promise.resolve().then(() => console.log('Promise callback'));

console.log('Script end');
