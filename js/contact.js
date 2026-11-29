
document.addEventListener("DOMContentLoaded", function () {

    // Set current year
    document.getElementById("currentYear").textContent =
        new Date().getFullYear();

    // Contact form submission
    const contactForm = document.getElementById("contactForm");
    const successMessage = document.getElementById("successMessage");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        // Show success message
        successMessage.classList.remove("d-none");

        // Reset form
        contactForm.reset();

        // Scroll to success message
        successMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

});
