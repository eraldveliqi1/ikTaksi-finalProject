const loginForm = document.getElementById("login-form");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const emailInput = document.getElementById("login-email");
    const passwordInput = document.getElementById("login-password");

    const errorEmail = document.getElementById("error-login-email");
    const errorPassword = document.getElementById("error-login-password");
    const successMsg = document.getElementById("login-success");

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    errorEmail.textContent = "";
    errorPassword.textContent = "";
    successMsg.textContent = "";

    let hasErrors = false;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorEmail.textContent = "Email-i nuk është i vlefshëm.";
      hasErrors = true;
    }

    if (password.length < 6) {
      errorPassword.textContent = "Fjalëkalimi duhet të ketë së paku 6 karaktere.";
      hasErrors = true;
    }

    if (!hasErrors) {
      successMsg.textContent = "Kyçja u krye me sukses!";
      loginForm.reset();
    }
  });
}