// Q4. Constructor Function and Prototype Method

// Constructor function creates Car objects.
function Car(brand, model) {
    this.brand = brand;
    this.model = model;
}

// Add one shared method to Car's prototype.
Car.prototype.getDetails = function () {
    console.log(`Brand: ${this.brand}, Model: ${this.model}`);
};

// Create two separate car objects.
const carOne = new Car("Toyota", "Corolla");
const carTwo = new Car("Honda", "Civic");

// Both objects use the same prototype method.
carOne.getDetails();
carTwo.getDetails();

// getDetails is shared through Car.prototype, not copied
// separately into each car object.
console.log(
    "Both cars share getDetails:",
    carOne.getDetails === carTwo.getDetails
);
