
// =====================================
// SPICE GARDEN RESTAURANT
// JavaScript Functionality
// =====================================

// Get contact form elements
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

// Handle contact form submission
contactForm.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Check empty fields
    if (name === "" || email === "" || message === "") {
        formMessage.textContent = "Please fill in all the fields.";
        formMessage.style.color = "red";
        return;
    }

    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formMessage.textContent = "Please enter a valid email address.";
        formMessage.style.color = "red";
        return;
    }

    // Display success message
    formMessage.textContent =
        "Thank you, " + name + "! Your message has been received.";

    formMessage.style.color = "green";

    // Clear form fields
    contactForm.reset();

});

// =====================================
// FOOTER CURRENT YEAR
// =====================================

const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.innerHTML =
        "&copy; " + new Date().getFullYear() +
        " Spice Garden Restaurant. All Rights Reserved.";
}
