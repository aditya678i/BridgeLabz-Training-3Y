// Q4: Employee Inheritance & Runtime Polymorphism
class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  work() {
    console.log(`${this.name} is working in the ${this.department} department.`);
  }
}

class Manager extends Employee {
  constructor(name, department, teamSize) {
    super(name, department);
    this.teamSize = teamSize;
  }

  // Override work() method for runtime polymorphism
  work() {
    console.log(`${this.name} is managing a team of ${this.teamSize} in ${this.department}.`);
  }
}

const staff = [
  new Employee('Rohan', 'Engineering'),
  new Manager('Aditya', 'Engineering', 8)
];

// Runtime polymorphism: same method call behaves differently based on object type
staff.forEach((person) => person.work());
