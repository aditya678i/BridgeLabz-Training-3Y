"use strict";

// ============================================================
// Q2 – Student Form Validator (Forms + RegExp)
// Open q2_studentFormValidator.html in a browser.
// ============================================================

// ---- Validation rules: one RegExp + one error message per field ----
const validationRules = {
  // Only alphabets (spaces allowed BETWEEN words so "Aditya Singh" is accepted)
  name: {
    pattern: /^[A-Za-z]+(?: [A-Za-z]+)*$/,
    message: "Name must contain only alphabets."
  },
  // example@domain.com : something@something.something (TLD at least 2 letters)
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/,
    message: "Enter a valid email like example@domain.com."
  },
  // Exactly 10 digits, nothing else
  phone: {
    pattern: /^\d{10}$/,
    message: "Phone must be exactly 10 digits."
  },
  // Lookaheads: at least 1 uppercase, 1 digit and 1 special character, anywhere in the string
  password: {
    pattern: /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).+$/,
    message: "Password needs 1 uppercase letter, 1 number and 1 special character."
  }
};

// Returns true/false for a single field value.
function isFieldValid(fieldName, value) {
  return validationRules[fieldName].pattern.test(value);
}

// Applies the green/red border and shows/clears the error message.
function showFieldState(inputElement, errorElement, isValid, message) {
  inputElement.classList.toggle("valid", isValid);
  inputElement.classList.toggle("invalid", !isValid);
  errorElement.textContent = isValid ? "" : message;
}

// Only touch the DOM when running in a browser (lets the file also load safely in Node).
if (typeof document !== "undefined") {
  const form = document.getElementById("studentForm");
  const resultBox = document.getElementById("result");

  // Validates one field by its name and updates the UI. Returns validity.
  function validateField(fieldName) {
    const input = form.elements[fieldName];
    const errorElement = document.getElementById(`${fieldName}Error`);
    const valid = isFieldValid(fieldName, input.value);
    showFieldState(input, errorElement, valid, validationRules[fieldName].message);
    return valid;
  }

  // Live feedback while typing
  Object.keys(validationRules).forEach((fieldName) => {
    form.elements[fieldName].addEventListener("input", () => validateField(fieldName));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // stop the page from reloading

    // Validate ALL fields (do not stop at the first failure so every error is shown)
    const results = Object.keys(validationRules).map(validateField);
    const allValid = results.every(Boolean);

    resultBox.className = allValid ? "message success" : "message error";
    resultBox.textContent = allValid
      ? "Registration successful!"
      : "Please fix the highlighted fields.";
  });
}
