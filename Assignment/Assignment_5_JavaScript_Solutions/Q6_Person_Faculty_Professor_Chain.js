// Q6. Prototype Chain: Person -> Faculty -> Professor

// Level 1: Person
function Person(name) {
    this.name = name;
}

Person.prototype.introduce = function () {
    console.log(`Person name: ${this.name}`);
};

// Level 2: Faculty inherits from Person.
function Faculty(name, department) {
    Person.call(this, name);
    this.department = department;
}

Faculty.prototype = Object.create(Person.prototype);
Faculty.prototype.constructor = Faculty;

Faculty.prototype.showDepartment = function () {
    console.log(`Department: ${this.department}`);
};

// Level 3: Professor inherits from Faculty.
function Professor(name, department, subject) {
    Faculty.call(this, name, department);
    this.subject = subject;
}

Professor.prototype = Object.create(Faculty.prototype);
Professor.prototype.constructor = Professor;

Professor.prototype.showSubject = function () {
    console.log(`Subject: ${this.subject}`);
};

// Create a Professor object.
const professorOne = new Professor(
    "Dr. Sharma",
    "Computer Science",
    "JavaScript"
);

// Access methods from Professor, Faculty, and Person.
professorOne.showSubject();
professorOne.showDepartment();
professorOne.introduce();

// Check the prototype chain.
console.log("Is a Professor:", professorOne instanceof Professor);
console.log("Is a Faculty:", professorOne instanceof Faculty);
console.log("Is a Person:", professorOne instanceof Person);
