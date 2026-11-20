"use strict";

// ============================================================
// Q7 – Login Form Validation using RegExp
// Open q7_loginValidation.html in a browser.
// ============================================================

// ---- Username rule: at least 5 characters (no spaces) ----
const USERNAME_PATTERN = /^\S{5,}$/;

// ---- Password rules: one RegExp per rule so we can show SPECIFIC messages ----
const passwordRules = [
  { pattern: /^.{8,}$/, message: "Password must be at least 8 characters long." },
  { pattern: /\d/, message: "Password must include at least one number." },
  { pattern: /[A-Z]/, message: "Password must include at least one uppercase letter." },
  { pattern: /[a-z]/, message: "Password must include at least one lowercase letter." },
  { pattern: /[^A-Za-z0-9\s]/, message: "Password must include at least one special character." }
];

// Returns an array of error messages (empty array = valid).
function validateUsername(username) {
  return USERNAME_PATTERN.test(username) ? [] : ["Username must be at least 5 characters (no spaces)."];
}

function validatePassword(password) {
  return passwordRules
    .filter((rule) => !rule.pattern.test(password))
    .map((rule) => rule.message);
}

if (typeof document !== "undefined") {
  const form = document.getElementById("loginForm");
  const usernameErrors = document.getElementById("usernameError");
  const passwordErrors = document.getElementById("passwordError");
  const resultBox = document.getElementById("result");

  // Shows a list of messages (one per line) and colours the input border.
  function showErrors(input, errorElement, messages) {
    const isValid = messages.length === 0;
    input.classList.toggle("valid", isValid);
    input.classList.toggle("invalid", !isValid);
    errorElement.innerHTML = ""; // clear old messages
    messages.forEach((message) => {
      const line = document.createElement("div");
      line.textContent = message;
      errorElement.appendChild(line);
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const usernameMessages = validateUsername(form.elements.username.value);
    const passwordMessages = validatePassword(form.elements.password.value);

    showErrors(form.elements.username, usernameErrors, usernameMessages);
    showErrors(form.elements.password, passwordErrors, passwordMessages);

    const allValid = usernameMessages.length === 0 && passwordMessages.length === 0;
    resultBox.className = allValid ? "message success" : "message error";
    resultBox.textContent = allValid ? "Login successful! Welcome back." : "Login failed. Fix the errors above.";
  });
}
