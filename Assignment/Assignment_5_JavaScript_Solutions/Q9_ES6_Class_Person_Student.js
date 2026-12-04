// Q9. Person and Student Using ES6 Classes

// Parent class.
class Person {
    constructor(name) {
        this.name = name;
    }

    showName() {
        console.log("Name:", this.name);
    }
}

// Student inherits from Person using extends.
class Student extends Person {
    constructor(name, branch) {
        // super() calls the parent class constructor.
        super(name);
        this.branch = branch;
    }

    showStudentDetails() {
        this.showName();
        console.log("Branch:", this.branch);
    }
}

const classStudent = new Student("Aditya", "Computer Science");

console.log("ES6 class version:");
classStudent.showStudentDetails();

// Compare with the constructor/prototype version from Q5.
// The same kind of output is produced by both approaches.
console.log("\\nPrototype version (same inheritance pattern):");

function PrototypePerson(name) {
    this.name = name;
}

PrototypePerson.prototype.showName = function () {
    console.log("Name:", this.name);
};

function PrototypeStudent(name, branch) {
    PrototypePerson.call(this, name);
    this.branch = branch;
}

PrototypeStudent.prototype = Object.create(PrototypePerson.prototype);
PrototypeStudent.prototype.constructor = PrototypeStudent;

PrototypeStudent.prototype.showStudentDetails = function () {
    this.showName();
    console.log("Branch:", this.branch);
};

const prototypeStudent = new PrototypeStudent("Aditya", "Computer Science");
prototypeStudent.showStudentDetails();

// Both approaches use inheritance to share the parent's showName method.
