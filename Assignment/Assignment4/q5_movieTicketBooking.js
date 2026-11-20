"use strict";

// ============================================================
// Q5 – Movie Ticket Booking (Objects + RegExp)
// Open q5_movieTicketBooking.html in a browser.
// ============================================================

const bookingRules = {
  name: { pattern: /^[A-Za-z]+(?: [A-Za-z]+)*$/, message: "Name must contain only alphabets." },
  email: { pattern: /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/, message: "Enter a valid email like example@domain.com." },
  // Seats: whole number 1 to 10. "10" is listed first so it is not read as "1" + "0".
  seats: { pattern: /^(?:10|[1-9])$/, message: "Seats must be a whole number from 1 to 10." }
};

// Validates all values and returns an object of errors (empty object = all good).
function validateBooking(values) {
  const errors = {};
  for (const fieldName of Object.keys(bookingRules)) {
    if (!bookingRules[fieldName].pattern.test(values[fieldName].trim())) {
      errors[fieldName] = bookingRules[fieldName].message;
    }
  }
  return errors;
}

if (typeof document !== "undefined") {
  const form = document.getElementById("bookingForm");
  const ticketBox = document.getElementById("ticket");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const values = {
      name: form.elements.name.value,
      email: form.elements.email.value,
      seats: form.elements.seats.value
    };
    const errors = validateBooking(values);

    // Show / clear the error for each field and colour the borders
    for (const fieldName of Object.keys(bookingRules)) {
      const input = form.elements[fieldName];
      const hasError = fieldName in errors;
      input.classList.toggle("invalid", hasError);
      input.classList.toggle("valid", !hasError);
      document.getElementById(`${fieldName}Error`).textContent = hasError ? errors[fieldName] : "";
    }

    if (Object.keys(errors).length > 0) {
      ticketBox.innerHTML = "";
      return;
    }

    // Validation passed -> store the booking in an object { name, email, seats }
    const booking = {
      name: values.name.trim(),
      email: values.email.trim(),
      seats: Number(values.seats)
    };
    console.log("Booking stored:", booking);

    // Display ticket details (textContent used for user data so it cannot inject HTML)
    ticketBox.innerHTML = `
      <div class="ticket">
        <strong>🎬 Movie Ticket</strong><br>
        Name: <span id="tName"></span><br>
        Email: <span id="tEmail"></span><br>
        Seats: <span id="tSeats"></span>
      </div>`;
    document.getElementById("tName").textContent = booking.name;
    document.getElementById("tEmail").textContent = booking.email;
    document.getElementById("tSeats").textContent = booking.seats;
  });
}
