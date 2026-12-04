// Q1. Callback Function - Greet User

// This function greets the user, then runs the callback.
function greetUser(name, callback) {
    console.log(`Hello ${name}`);

    // Execute the callback after printing the greeting.
    callback();
}

// This is the callback function.
function showEndMessage() {
    console.log("Welcome to the course!");
}

// Pass showEndMessage as a callback to greetUser.
greetUser("Aditya", showEndMessage);
