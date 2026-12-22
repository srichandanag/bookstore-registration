const form = document.getElementById("registerForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const usernameError = document.getElementById("usernameError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const formStatus = document.getElementById("formStatus");

function validateRegistration({ username, password, confirmPassword }) {
  const errors = {};
  const trimmedUsername = username.trim();

  if (!trimmedUsername) {
    errors.username = "Username should not be empty.";
  } else if (trimmedUsername.length < 5) {
    errors.username = "Username must be at least 5 characters long.";
  }

  if (!password) {
    errors.password = "Password should not be empty.";
  } else if (password.length < 8) {
    errors.password = "Password must be at least 8 characters long.";
  }

  if (!confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (confirmPassword !== password) {
    errors.confirmPassword = "Confirm Password must match the entered password.";
  }

  return errors;
}

function updateFieldUI(inputEl, errorEl, errorMessage) {
  errorEl.textContent = errorMessage || "";
  if (errorMessage) {
    inputEl.classList.add("is-invalid");
    inputEl.classList.remove("is-valid");
  } else {
    inputEl.classList.remove("is-invalid");
    inputEl.classList.add("is-valid");
  }
}

function runValidation() {
  const errors = validateRegistration({
    username: usernameInput.value,
    password: passwordInput.value,
    confirmPassword: confirmPasswordInput.value,
  });

  updateFieldUI(usernameInput, usernameError, errors.username);
  updateFieldUI(passwordInput, passwordError, errors.password);
  updateFieldUI(confirmPasswordInput, confirmPasswordError, errors.confirmPassword);

  return errors;
}

// Real-time validation while typing
[usernameInput, passwordInput, confirmPasswordInput].forEach((input) => {
  input.addEventListener("input", () => {
    formStatus.textContent = "";
    formStatus.className = "status-banner";
    runValidation();
  });
});

// Show / Hide password buttons
document.querySelectorAll(".toggle-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetInput = document.getElementById(btn.dataset.target);
    const isHidden = targetInput.type === "password";
    targetInput.type = isHidden ? "text" : "password";
    btn.textContent = isHidden ? "Hide" : "Show";
  });
});

// Form submission
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const errors = runValidation();

  if (Object.keys(errors).length === 0) {
    formStatus.textContent = `🎉 Welcome, ${usernameInput.value.trim()}! Your bookstore account is ready.`;
    formStatus.className = "status-banner success";
    form.reset();
    [usernameInput, passwordInput, confirmPasswordInput].forEach((el) =>
      el.classList.remove("is-valid", "is-invalid")
    );
  }
});

if (typeof module !== "undefined") {
  module.exports = { validateRegistration };
}
