
// ==================================
// 1. LIGHT MODE / DARK MODE
// ==================================

const themeButton = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("fashionhub-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeButton() {
    if (!themeButton) return;

    if (document.body.classList.contains("dark-mode")) {
        themeButton.innerHTML = "☀️ Light";
    } else {
        themeButton.innerHTML = "🌙 Dark";
    }
}

updateThemeButton();

if (themeButton) {
    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");

        localStorage.setItem(
            "fashionhub-theme",
            isDark ? "dark" : "light"
        );

        updateThemeButton();
    });
}


// ==================================
// 2. EMAIL VALIDATION
// ==================================

function isValidEmail(email) {

    const emailPattern =
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    return emailPattern.test(email.trim());
}


// ==================================
// 3. SHOW ERROR MESSAGE
// ==================================

function showError(inputId, errorId, message) {

    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);

    if (!input || !error) return;

    error.textContent = message;

    input.classList.add("invalid");
    input.style.borderColor = "#e53935";
}


// ==================================
// 4. CLEAR ERROR MESSAGE
// ==================================

function clearError(inputId, errorId) {

    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);

    if (!input || !error) return;

    error.textContent = "";

    input.classList.remove("invalid");
    input.style.borderColor = "";
}


// ==================================
// 5. LOGIN FORM VALIDATION
// ==================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    const email = document.getElementById("loginEmail");
    const password = document.getElementById("loginPassword");

    email.addEventListener("input", function () {
        clearError("loginEmail", "loginEmailError");
    });

    password.addEventListener("input", function () {
        clearError("loginPassword", "loginPasswordError");
    });

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let valid = true;

        const emailValue = email.value.trim();
        const passwordValue = password.value;

        document.getElementById("loginSuccess").textContent = "";

        if (emailValue === "") {

            showError(
                "loginEmail",
                "loginEmailError",
                "Please enter your email address."
            );

            valid = false;

        } else if (!isValidEmail(emailValue)) {

            showError(
                "loginEmail",
                "loginEmailError",
                "Please enter a valid email address."
            );

            valid = false;
        }

        if (passwordValue.trim() === "") {

            showError(
                "loginPassword",
                "loginPasswordError",
                "Please enter your password."
            );

            valid = false;
        }

        if (valid) {

            document.getElementById("loginSuccess").textContent =
                "Form validated successfully!";

            loginForm.reset();
        }
    });
}


// ==================================
// 6. REGISTER FORM VALIDATION
// ==================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    const name = document.getElementById("fullName");
    const email = document.getElementById("registerEmail");
    const phone = document.getElementById("phone");
    const password = document.getElementById("registerPassword");
    const confirmPassword = document.getElementById("confirmPassword");
    const terms = document.getElementById("terms");

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let valid = true;

        document.getElementById("registerSuccess").textContent = "";

        // NAME VALIDATION
        if (name.value.trim().length < 3) {

            showError(
                "fullName",
                "nameError",
                "Please enter at least 3 characters."
            );

            valid = false;

        } else {
            clearError("fullName", "nameError");
        }


        // EMAIL VALIDATION
        if (email.value.trim() === "") {

            showError(
                "registerEmail",
                "registerEmailError",
                "Email address is required."
            );

            valid = false;

        } else if (!isValidEmail(email.value)) {

            showError(
                "registerEmail",
                "registerEmailError",
                "Invalid email! Please enter a valid email."
            );

            valid = false;

        } else {
            clearError("registerEmail", "registerEmailError");
        }


        // PHONE VALIDATION
        const phonePattern = /^[6-9][0-9]{9}$/;

        if (!phonePattern.test(phone.value.trim())) {

            showError(
                "phone",
                "phoneError",
                "Enter a valid 10 digit Indian mobile number."
            );

            valid = false;

        } else {
            clearError("phone", "phoneError");
        }


        // PASSWORD VALIDATION
        if (password.value.length < 8) {

            showError(
                "registerPassword",
                "passwordError",
                "Password must contain at least 8 characters."
            );

            valid = false;

        } else {
            clearError("registerPassword", "passwordError");
        }


        // CONFIRM PASSWORD
        if (confirmPassword.value === "") {

            showError(
                "confirmPassword",
                "confirmError",
                "Please confirm your password."
            );

            valid = false;

        } else if (password.value !== confirmPassword.value) {

            showError(
                "confirmPassword",
                "confirmError",
                "Password does not match!"
            );

            valid = false;

        } else {
            clearError("confirmPassword", "confirmError");
        }


        // TERMS VALIDATION
        if (!terms.checked) {

            document.getElementById("termsError").textContent =
                "Please accept Terms & Conditions.";

            valid = false;

        } else {

            document.getElementById("termsError").textContent = "";
        }


        // SUCCESS
        if (valid) {

            document.getElementById("registerSuccess").textContent =
                "Registration form validated successfully!";

            registerForm.reset();
        }

    });


    // Clear errors while typing
    name.addEventListener("input", () => {
        clearError("fullName", "nameError");
    });

    email.addEventListener("input", () => {
        clearError("registerEmail", "registerEmailError");
    });

    phone.addEventListener("input", () => {
        clearError("phone", "phoneError");
    });

    password.addEventListener("input", () => {
        clearError("registerPassword", "passwordError");
        clearError("confirmPassword", "confirmError");
    });

    confirmPassword.addEventListener("input", () => {
        clearError("confirmPassword", "confirmError");
    });

    terms.addEventListener("change", () => {
        document.getElementById("termsError").textContent = "";
    });
}
