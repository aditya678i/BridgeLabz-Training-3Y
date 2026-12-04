// Q3. Math Utility Dashboard

const x = 16.75;

// Perform the requested mathematical operations.
const roundedValue = Math.round(x);
const squareRoot = Math.sqrt(x);
const cube = Math.pow(x, 3);
const randomNumber = Math.floor(Math.random() * 41) + 10;

// Use a template literal to display a clear summary.
const summary = `
Math Utility Dashboard
----------------------
Original number: ${x}
Rounded value: ${roundedValue}
Square root: ${squareRoot}
Power (x^3): ${cube}
Random number (10-50): ${randomNumber}
`;

console.log(summary);
