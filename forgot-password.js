const forgotForm = document.getElementById("forgotForm");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");
const formStatus = document.getElementById("formStatus");

// Simulated database of registered user emails
const REGISTERED_EMAILS = [
  "reader@bookstore.com",
  "bookworm99@gmail.com",
  "srichandana@example.com",
  "student@college.edu",
];

function isValidEmailFormat(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

function validateEmailFormatOnly(email) {
  const trimmed = email.trim();
  if (!trimmed) {
    return "Email address should not be empty.";
  }
  if (!isValidEmailFormat(trimmed)) {
    return "Please enter a valid email address (e.g., name@example.com).";
  }
  return "";
}

function updateEmailUI(errorMessage) {
  emailError.textContent = errorMessage || "";
  if (errorMessage) {
    emailInput.classList.add("is-invalid");
    emailInput.classList.remove("is-valid");
  } else {
    emailInput.classList.remove("is-invalid");
    emailInput.classList.add("is-valid");
  }
}

// Real-time format validation while typing
emailInput.addEventListener("input", () => {
  formStatus.textContent = "";
  formStatus.className = "status-banner";
  const formatError = validateEmailFormatOnly(emailInput.value);
  updateEmailUI(formatError);
});

// Form submission: checks format + account existence
forgotForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const trimmedEmail = emailInput.value.trim().toLowerCase();

  // 1. Validate format
  const formatError = validateEmailFormatOnly(trimmedEmail);
  if (formatError) {
    updateEmailUI(formatError);
    return;
  }

  // 2. Check if email is associated with any account
  if (!REGISTERED_EMAILS.includes(trimmedEmail)) {
    const notFoundMsg = "No account is associated with this email address.";
    updateEmailUI(notFoundMsg);
    formStatus.textContent = `⚠️ ${notFoundMsg}`;
    formStatus.style.cssText =
      "padding: 12px; background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca;";
    return;
  }

  // 3. Account found -> show success feedback
  updateEmailUI("");
  formStatus.style.cssText = "";
  formStatus.textContent = `📩 Password reset link sent to ${trimmedEmail}! Check your inbox.`;
  formStatus.className = "status-banner success";
  forgotForm.reset();
  emailInput.classList.remove("is-valid", "is-invalid");
});
