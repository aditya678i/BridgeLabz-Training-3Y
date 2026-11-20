"use strict";

// ============================================================
// Q4 – Custom Form Builder (Forms + Classes)
// Open q4_formBuilder.html in a browser.
// ============================================================

// Escapes special characters so labels/options cannot break the HTML
// (we build the form with innerHTML, so this keeps it safe).
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

class FormBuilder {
  // fields    : array like [{ type: "text", label: "Username" }, ...]
  // container : the DOM element where the form will be placed
  constructor(fields, container) {
    this.fields = fields;
    this.container = container;
    this.form = null;
  }

  // Turns a label into a safe field key: "Full Name" -> "fullName"
  static toKey(label) {
    const words = label.trim().split(/[^A-Za-z0-9]+/).filter(Boolean);
    return words
      .map((word, index) =>
        index === 0 ? word.toLowerCase() : word[0].toUpperCase() + word.slice(1).toLowerCase())
      .join("");
  }

  // Builds the HTML string for ONE field depending on its type.
  buildFieldHtml(field, index) {
    const key = field.name || FormBuilder.toKey(field.label);
    const id = `field_${index}`;
    const label = escapeHtml(field.label);

    let controlHtml;
    switch (field.type) {
      case "textarea":
        controlHtml = `<textarea id="${id}" name="${key}" rows="3"></textarea>`;
        break;
      case "select": {
        const options = (field.options || [])
          .map((option) => `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`)
          .join("");
        controlHtml = `<select id="${id}" name="${key}">${options}</select>`;
        break;
      }
      case "checkbox":
        controlHtml = `<input type="checkbox" id="${id}" name="${key}">`;
        break;
      default: // text, email, password, number, date ...
        controlHtml = `<input type="${escapeHtml(field.type)}" id="${id}" name="${key}">`;
    }

    return `<div class="field"><label for="${id}">${label}</label>${controlHtml}</div>`;
  }

  // Generates the whole form with innerHTML and attaches the submit handler.
  render() {
    const fieldsHtml = this.fields.map((field, index) => this.buildFieldHtml(field, index)).join("");
    this.container.innerHTML = `<form id="dynamicForm">${fieldsHtml}<button type="submit">Submit</button></form>`;
    this.form = this.container.querySelector("#dynamicForm");

    this.form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = this.getFormData();
      document.getElementById("output").textContent = JSON.stringify(data, null, 2);
      console.log("Form data:", data);
    });
  }

  // Reads every control and returns { key: value } for all fields.
  getFormData() {
    const data = {};
    for (const element of this.form.elements) {
      if (!element.name) continue; // skips the submit button
      data[element.name] = element.type === "checkbox" ? element.checked : element.value;
    }
    return data;
  }
}

if (typeof document !== "undefined") {
  const fieldDefinitions = [
    { type: "text", label: "Username" },
    { type: "email", label: "Email" },
    { type: "password", label: "Password" },
    { type: "number", label: "Age" },
    { type: "select", label: "Country", options: ["India", "USA", "UK"] },
    { type: "textarea", label: "About You" },
    { type: "checkbox", label: "Subscribe to newsletter" }
  ];

  const builder = new FormBuilder(fieldDefinitions, document.getElementById("formContainer"));
  builder.render();
}
