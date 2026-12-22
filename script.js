// FEATURE 1: DARK / LIGHT MODE

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️ Light Mode";
    } else {
        themeButton.textContent = "🌙 Dark Mode";
    }

});


// FEATURE 2: CONTACT FORM VALIDATION

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    const errorMessage = document.getElementById("form-error");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        errorMessage.textContent = "Please enter your email address.";

    } else if (!emailPattern.test(email)) {

        errorMessage.textContent = "Please enter a valid email address.";

    } else {

        errorMessage.style.color = "green";
        errorMessage.textContent = "Your form is valid! Thank you for contacting me.";

        contactForm.reset();

    }

});


// FEATURE 3: BACK TO TOP BUTTON

const backToTopButton = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTopButton.style.display = "block";

    } else {

        backToTopButton.style.display = "none";

    }

});

backToTopButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});