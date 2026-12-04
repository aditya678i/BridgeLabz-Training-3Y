// Q8: Movie Ticket Booking System (Inheritance + Prototype Chain)
class MovieTicket {
  constructor(movieName, seatNo, price) {
    this.movieName = movieName;
    this.seatNo = seatNo;
    this.price = price;
  }
}

// Add method to MovieTicket.prototype
MovieTicket.prototype.printTicket = function () {
  console.log(`🎬 Movie: ${this.movieName} | Seat: ${this.seatNo} | Base Price: ₹${this.price}`);
};

class OnlineTicket extends MovieTicket {
  constructor(movieName, seatNo, price, convenienceFee) {
    super(movieName, seatNo, price);
    this.convenienceFee = convenienceFee;
  }

  getTotalAmount() {
    return this.price + this.convenienceFee;
  }
}

const ticket = new OnlineTicket('Interstellar', 'B12', 350, 45);
// Calling prototype method from parent class via prototype chain
ticket.printTicket();
console.log(`Total Online Amount (incl. fee): ₹${ticket.getTotalAmount()}`);
