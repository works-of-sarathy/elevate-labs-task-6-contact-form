document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const inputs = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    message: document.getElementById("message"),
  };
  const errors = {
    name: document.getElementById("nameError"),
    email: document.getElementById("emailError"),
    message: document.getElementById("messageError"),
  };
  const formMsg = document.getElementById("formMsg");

  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

  function validateField(id) {
    const value = inputs[id].value.trim();
    let message = "";

    if (id === "name") {
      if (!value) message = "Name is required.";
      else if (/[^a-zA-Z .'-]/.test(value)) message = "Only letters and simple symbols allowed.";
    }
    if (id === "email") {
      if (!value) message = "Email is required.";
      else if (!emailPattern.test(value)) message = "Enter a valid email.";
    }
    if (id === "message") {
      if (!value) message = "Message is required.";
      else if (value.length < 10) message = "Message must be at least 10 characters.";
    }

    errors[id].textContent = message;
    inputs[id].classList.toggle("invalid", !!message);
    return !message;
  }

  // Real-time validation
  Object.keys(inputs).forEach(id => {
    inputs[id].addEventListener("input", () => validateField(id));
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    let valid = true;

    Object.keys(inputs).forEach(id => {
      if (!validateField(id)) valid = false;
    });

    if (!valid) {
      formMsg.textContent = "⚠️ Please fix the errors above before submitting.";
      formMsg.style.color = "#e43f5a";
      return;
    }

    formMsg.textContent = "✅ Your message was validated successfully!";
    formMsg.style.color = "green";
    form.reset();
  });

  form.addEventListener("reset", () => {
    Object.keys(errors).forEach(id => (errors[id].textContent = ""));
    formMsg.textContent = "";
    Object.keys(inputs).forEach(id => inputs[id].classList.remove("invalid"));
  });
});