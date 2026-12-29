const form = document.querySelector("#contact-form");
const fields = ["name", "email", "subject", "message"];

const validators = {
  name(value) {
    if (!value.trim()) return "Please enter your name.";
    if (value.trim().length < 2) return "Name must be at least 2 characters.";
    return "";
  },
  email(value) {
    if (!value.trim()) return "Please enter your email address.";
    // A practical format check; the browser also exposes type=email semantics.
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())) {
      return "Enter a valid email address, such as name@example.com.";
    }
    return "";
  },
  subject(value) {
    if (!value.trim()) return "Please enter a subject.";
    if (value.trim().length < 3) return "Subject must be at least 3 characters.";
    return "";
  },
  message(value) {
    if (!value.trim()) return "Please enter a message.";
    if (value.trim().length < 10) return "Message must be at least 10 characters.";
    return "";
  }
};

function showError(fieldName, message) {
  const input = document.getElementById(fieldName);
  const error = document.getElementById(`${fieldName}-error`);
  error.textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

function validateField(fieldName) {
  const input = document.getElementById(fieldName);
  const message = validators[fieldName](input.value);
  showError(fieldName, message);
  return !message;
}

fields.forEach((fieldName) => {
  const input = document.getElementById(fieldName);
  input.addEventListener("blur", () => validateField(fieldName));
  input.addEventListener("input", () => {
    // Clear the message as soon as the user corrects the field.
    if (input.getAttribute("aria-invalid") === "true") validateField(fieldName);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("form-status").textContent = "";

  const results = fields.map(validateField);
  const firstInvalidIndex = results.indexOf(false);

  if (firstInvalidIndex !== -1) {
    document.getElementById(fields[firstInvalidIndex]).focus();
    return;
  }

  // Front-end demo: no data is sent to a server.
  form.reset();
  fields.forEach((fieldName) => showError(fieldName, ""));
  const status = document.getElementById("form-status");
  status.textContent = "Thank you! Your form passed validation. This demo does not send or store messages.";
  status.focus();
});
