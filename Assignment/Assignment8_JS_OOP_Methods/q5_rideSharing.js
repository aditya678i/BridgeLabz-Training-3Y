// Q5: Ride-Sharing Application (Inheritance + Error Handling)
class User {
  constructor(name, rating) {
    this.name = name;
    this.rating = rating;
  }
}

class Driver extends User {
  constructor(name, rating, vehicleDetails) {
    super(name, rating);
    this.vehicleDetails = vehicleDetails;
  }
}

class Trip {
  constructor(fromLocation, toLocation, distance) {
    this.fromLocation = fromLocation;
    this.toLocation = toLocation;
    this.distance = distance;
  }

  calculateFare() {
    if (typeof this.distance !== 'number' || this.distance < 0) {
      throw new Error('Invalid distance: Distance must be a non-negative number.');
    }
    const baseFare = 30;
    const perKmRate = 12;
    return baseFare + this.distance * perKmRate;
  }
}

const driver = new Driver('Vikram', 4.9, 'Swift Dzire (DL-01-AB-1234)');
console.log(`Driver: ${driver.name}, Vehicle: ${driver.vehicleDetails}`);

// Valid trip
try {
  const trip1 = new Trip('Connaught Place', 'Noida', 18);
  console.log(`Trip Fare: ₹${trip1.calculateFare()}`);
} catch (error) {
  console.error('Trip Error:', error.message);
}

// Invalid trip (negative distance)
try {
  const trip2 = new Trip('Airport', 'Gurgaon', -5);
  console.log(`Trip Fare: ₹${trip2.calculateFare()}`);
} catch (error) {
  console.error('Trip Error:', error.message);
}
