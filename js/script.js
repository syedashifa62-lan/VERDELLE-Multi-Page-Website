
/* =========================================
   VÉRDELLE — MAIN JAVASCRIPT
========================================= */


/* ---------- 1. DARK / LIGHT THEME ---------- */

const themeButtons = document.querySelectorAll(".theme-toggle");

const savedTheme = localStorage.getItem("verdelle-theme");

// Apply saved theme on page load

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
}

// Update theme button icon and accessibility label

function updateThemeIcon() {

    const isLight = document.body.classList.contains("light-theme");

    themeButtons.forEach(button => {

        const icon = button.querySelector(".theme-icon");

        if (icon) {
            icon.textContent = isLight ? "☾" : "☼";
        }

        button.setAttribute(
            "aria-label",
            isLight ? "Switch to dark mode" : "Switch to light mode"
        );

        button.setAttribute(
            "title",
            isLight ? "Switch to dark mode" : "Switch to light mode"
        );

    });

}

updateThemeIcon();

// Switch theme when clicked

themeButtons.forEach(button => {

    button.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const newTheme = document.body.classList.contains("light-theme")
            ? "light"
            : "dark";

        localStorage.setItem("verdelle-theme", newTheme);

        updateThemeIcon();

    });

});


/* ---------- 2. MOBILE HAMBURGER MENU ---------- */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Open and close mobile navigation

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // Close menu after clicking a navigation link

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("open");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

        });

    });

    // Close menu when clicking outside

    document.addEventListener("click", event => {

        if (
            !menuToggle.contains(event.target) &&
            !navMenu.contains(event.target)
        ) {

            navMenu.classList.remove("open");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

        }

    });

    // Close menu when switching to desktop screen

    window.addEventListener("resize", () => {

        if (window.innerWidth > 700) {

            navMenu.classList.remove("open");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


/* ---------- 3. ACTIVE NAVIGATION LINK ---------- */

const currentPage = document.body.dataset.page;

document.querySelectorAll(".nav-link").forEach(link => {

    const linkPage = link.getAttribute("href");

    if (
        (currentPage === "home" && linkPage === "index.html") ||
        (currentPage === "about" && linkPage === "about.html") ||
        (currentPage === "contact" && linkPage === "contact.html")
    ) {

        link.classList.add("active");

        link.setAttribute("aria-current", "page");

    }

});


/* ---------- 4. CONTACT FORM VALIDATION ---------- */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");

    const successMessage = document.getElementById("formSuccess");


    // Display field error

    function showError(input, errorElement, message) {

        input.classList.add("invalid");
        input.setAttribute("aria-invalid", "true");

        errorElement.textContent = message;

    }


    // Clear field error

    function clearError(input, errorElement) {

        input.classList.remove("invalid");
        input.removeAttribute("aria-invalid");

        errorElement.textContent = "";

    }


    // Validate name

    function validateName() {

        const name = nameInput.value.trim();

        if (name === "") {

            showError(
                nameInput,
                nameError,
                "Please enter your name."
            );

            return false;

        }

        if (name.length < 3) {

            showError(
                nameInput,
                nameError,
                "Name must contain at least 3 characters."
            );

            return false;

        }

        clearError(nameInput, nameError);

        return true;

    }


    // Validate email

    function validateEmail() {

        const email = emailInput.value.trim();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (email === "") {

            showError(
                emailInput,
                emailError,
                "Please enter your email address."
            );

            return false;

        }

        if (!emailPattern.test(email)) {

            showError(
                emailInput,
                emailError,
                "Please enter a valid email address."
            );

            return false;

        }

        clearError(emailInput, emailError);

        return true;

    }


    // Validate message

    function validateMessage() {

        const message = messageInput.value.trim();

        if (message === "") {

            showError(
                messageInput,
                messageError,
                "Please enter your message."
            );

            return false;

        }

        if (message.length < 10) {

            showError(
                messageInput,
                messageError,
                "Message must contain at least 10 characters."
            );

            return false;

        }

        clearError(messageInput, messageError);

        return true;

    }


    // Validate while typing

    nameInput.addEventListener("input", () => {

        if (nameInput.classList.contains("invalid")) {
            validateName();
        }

        successMessage.classList.remove("show");

    });

    emailInput.addEventListener("input", () => {

        if (emailInput.classList.contains("invalid")) {
            validateEmail();
        }

        successMessage.classList.remove("show");

    });

    messageInput.addEventListener("input", () => {

        if (messageInput.classList.contains("invalid")) {
            validateMessage();
        }

        successMessage.classList.remove("show");

    });


    // Handle form submission

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        successMessage.classList.remove("show");

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();

        if (isNameValid && isEmailValid && isMessageValid) {

            // Display success message

            successMessage.classList.add("show");

            // Reset form fields

            contactForm.reset();

            // Remove validation styling

            clearError(nameInput, nameError);
            clearError(emailInput, emailError);
            clearError(messageInput, messageError);

        } else {

            // Focus the first invalid field

            if (!isNameValid) {
                nameInput.focus();
            } else if (!isEmailValid) {
                emailInput.focus();
            } else if (!isMessageValid) {
                messageInput.focus();
            }

        }

    });

}
