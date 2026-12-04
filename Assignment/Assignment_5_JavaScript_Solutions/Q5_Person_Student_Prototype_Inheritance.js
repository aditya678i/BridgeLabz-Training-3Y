// Q5. Person and Student - Prototype Inheritance

// Parent constructor.
function Person(name) {
    this.name = name;
}

// Parent prototype method.
Person.prototype.showName = function () {
    console.log("Name:", this.name);
};

// Child constructor.
function Student(name, branch) {
    // Call Person constructor to initialize the name property.
    Person.call(this, name);
    this.branch = branch;
}

// Student inherits methods from Person.
Student.prototype = Object.create(Person.prototype);

// Restore the constructor reference after replacing the prototype.
Student.prototype.constructor = Student;

// Add a method to Student's prototype.
Student.prototype.showStudentDetails = function () {
    this.showName();
    console.log("Branch:", this.branch);
};

const studentOne = new Student("Aditya", "Computer Science");

// Student can use its own method and the inherited Person method.
studentOne.showStudentDetails();

console.log(
    "Student inherits from Person:",
    studentOne instanceof Person
);
