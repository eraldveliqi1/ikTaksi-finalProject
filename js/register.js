// IK TAXI - REGISTRATION VALIDATION

const registerForm = document.getElementById("register-form");
const registerPhoneInput = document.getElementById("register-phone");

if (registerPhoneInput) {
  registerPhoneInput.addEventListener("input", () => {
    registerPhoneInput.value = registerPhoneInput.value.replace(/\D/g, "");
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const nameInput = document.getElementById("register-name");
    const emailInput = document.getElementById("register-email");
    const phoneInput = document.getElementById("register-phone");
    const passwordInput = document.getElementById("register-password");
    const confirmPasswordInput = document.getElementById("confirm-password");
    const termsInput = document.getElementById("register-terms");

    const errorName = document.getElementById("error-name");
    const errorEmail = document.getElementById("error-email");
    const errorPhone = document.getElementById("error-phone");
    const errorPassword = document.getElementById("error-password");
    const errorConfirm = document.getElementById("error-confirm");
    const errorTerms = document.getElementById("error-terms");
    const successMsg = document.getElementById("register-success");

    const fullName = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    const termsAccepted = termsInput.checked;

    errorName.textContent = "";
    errorEmail.textContent = "";
    errorPhone.textContent = "";
    errorPassword.textContent = "";
    errorConfirm.textContent = "";
    errorTerms.textContent = "";
    successMsg.textContent = "";

    let hasErrors = false;

    if (!/^[A-Za-zËëÇç ]{3,}$/.test(fullName)) {
      errorName.textContent = "Vetëm shkronja dhe hapësira, së paku 3 karaktere.";
      hasErrors = true;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorEmail.textContent = "Email-i nuk është i vlefshëm.";
      hasErrors = true;
    }

    if (!/^(\+?383|0)4[3-9]\d{6}$/.test(phone)) {
      errorPhone.textContent = "Formati: 044123456 ose +38344123456.";
      hasErrors = true;
    }

    if (password.length < 6) {
      errorPassword.textContent = "Fjalëkalimi duhet të ketë së paku 6 karaktere.";
      hasErrors = true;
    }

    if (confirmPassword === "" || password !== confirmPassword) {
      errorConfirm.textContent = "Fjalëkalimet nuk përputhen.";
      hasErrors = true;
    }

    if (!termsAccepted) {
      errorTerms.textContent = "Duhet të pranoni kushtet dhe rregullat.";
      hasErrors = true;
    }

    if (!hasErrors) {
      successMsg.textContent = "Regjistrimi u krye me sukses!";
      registerForm.reset();
    }
  });
}