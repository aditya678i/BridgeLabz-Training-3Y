// Q3. Arrow Function and the 'this' Keyword

const user = {
    name: "Aditya",

    // Arrow functions do not create their own 'this'.
    // Here, 'this' does not refer to the user object.
    showName: () => {
        console.log("Arrow function this.name:", this.name);
    }
};

user.showName();

// FIX: Use a normal function as an object method.
// A normal function gets 'this' from the object calling it.
const correctedUser = {
    name: "Aditya",

    showName: function () {
        console.log("Normal function this.name:", this.name);
    }
};

correctedUser.showName();

// Explanation:
// An arrow function inherits 'this' from its surrounding scope.
// A normal function called as correctedUser.showName() has
// 'this' set to correctedUser, so this.name is "Aditya".
