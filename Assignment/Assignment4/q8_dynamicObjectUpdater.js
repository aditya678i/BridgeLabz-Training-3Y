"use strict";

// ============================================================
// Q8 – Dynamic Object Updater
// Open q8_dynamicObjectUpdater.html in a browser.
// ============================================================

// The object we want to edit through the form
const user = { name: "John", email: "john@mail.com", age: 21 };

if (typeof document !== "undefined") {
  const form = document.getElementById("userForm");
  const output = document.getElementById("output");
  const objectView = document.getElementById("objectView");
  const message = document.getElementById("message");

  // Re-draws the "updated object" section from the CURRENT state of `user`.
  function renderUser() {
    objectView.innerHTML = `
      <tr><th>name</th><td id="vName"></td></tr>
      <tr><th>email</th><td id="vEmail"></td></tr>
      <tr><th>age</th><td id="vAge"></td></tr>`;
    // textContent keeps user input from being treated as HTML
    document.getElementById("vName").textContent = user.name;
    document.getElementById("vEmail").textContent = user.email;
    document.getElementById("vAge").textContent = user.age;
    output.textContent = JSON.stringify(user, null, 2);
    console.log("user object is now:", user);
  }

  // Copies form values into the user object. Invalid age is ignored (object keeps old value).
  function updateUserFromForm() {
    user.name = form.elements.name.value;
    user.email = form.elements.email.value;

    const ageNumber = Number(form.elements.age.value);
    if (form.elements.age.value.trim() !== "" && Number.isFinite(ageNumber) && ageNumber >= 0) {
      user.age = ageNumber;
      message.textContent = "";
    } else {
      message.textContent = "Age must be a valid non-negative number (previous age kept).";
    }
    renderUser();
  }

  // Pre-fill the form from the object
  form.elements.name.value = user.name;
  form.elements.email.value = user.email;
  form.elements.age.value = user.age;

  // "Real time": update on every keystroke AND on submit
  form.addEventListener("input", updateUserFromForm);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    updateUserFromForm();
  });

  renderUser();
}
