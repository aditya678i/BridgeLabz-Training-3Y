// Q1: Student Result Processing (reduce + Classes)
class Student {
  constructor(name, marks) {
    this.name = name;
    this.marks = marks;
  }

  // Calculate average marks using reduce()
  calculateAverage() {
    const total = this.marks.reduce((sum, mark) => sum + mark, 0);
    return total / this.marks.length;
  }

  // Return grade based on average
  getGrade() {
    const avg = this.calculateAverage();
    if (avg >= 80) return 'A';
    if (avg >= 60) return 'B';
    if (avg >= 40) return 'C';
    return 'F';
  }
}

// Test for 3 students
const students = [
  new Student('Aditya', [85, 90, 88, 92]),
  new Student('Riya', [65, 72, 68, 70]),
  new Student('Karan', [35, 38, 42, 30])
];

students.forEach((student) => {
  console.log(`${student.name} -> Avg: ${student.calculateAverage().toFixed(2)}, Grade: ${student.getGrade()}`);
});
