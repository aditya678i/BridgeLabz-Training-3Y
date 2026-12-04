// Q1. Scope Conflict Resolver

// Global variable: available outside and inside functions.
let bonus = 5000;

function calculateSalary(permanentStatus) {
    // Local variables: available only inside this function.
    let salary = 40000;
    let isPermanent = permanentStatus;

    // Add the global bonus only when the local variable is true.
    if (isPermanent === true) {
        salary = salary + bonus;
    }

    console.log("Is Permanent:", isPermanent);
    console.log("Total Salary:", salary);
}

// Test both outcomes by changing the local isPermanent value.
calculateSalary(true);  // 45000
calculateSalary(false); // 40000

// The local variable does not change the global bonus.
console.log("Global bonus is still:", bonus); // 5000
