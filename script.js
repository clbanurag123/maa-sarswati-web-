

/* =====================================
   MAA SARSWATI COMPUTER COACHING CENTRE
   MAIN JAVASCRIPT
===================================== */

// INSTITUTE WHATSAPP NUMBER
const WHATSAPP_NUMBER = "918392980954";

// WHATSAPP FUNCTION
/**
 * @param {string} message
 */
function sendWhatsApp(message) {
    if (!/^91[0-9]{10}$/.test(WHATSAPP_NUMBER)) {
        alert("Please configure the institute WhatsApp number.");
        return;
    }

    const url =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank");
}

// MAIN WEBSITE FUNCTIONS
document.addEventListener("DOMContentLoaded", function () {

    // ADMISSION ENQUIRY FORM
    const admissionForm =
        document.getElementById("admissionForm");

    const messageBox =
        document.getElementById("formMessage");

    if (admissionForm) {
      admissionForm.addEventListener("submit", /** @param {SubmitEvent} event */ function (event) {
            event.preventDefault();

            const name =
                document.getElementById("studentName").value.trim();

            const mobile =
                document.getElementById("studentMobile").value.trim();

            if (name === "" || !/^[0-9]{10}$/.test(mobile)) {
                if (messageBox) {
                    messageBox.textContent =
                        "Please enter valid details.";
                }
                return;
            }

            const message =
                "Hello Maa Sarswati Computer Coaching Centre," +
                "\nI want admission information for CCC Course." +
                "\nStudent Name: " + name +
                "\nMobile Number: " + mobile;

            if (messageBox) {
                messageBox.textContent = "Opening WhatsApp...";
            }

            sendWhatsApp(message);
        });
    }

    // AUTOMATIC FOOTER YEAR
    const footerYear =
        document.getElementById("footerYear");

    if (footerYear) {
        footerYear.textContent =
            "© " +
            new Date().getFullYear() +
            " Maa Sarswati Computer Coaching Centre. All Rights Reserved.";
    }

    // MOBILE NAVIGATION MENU
    const menuButton =
        document.getElementById("menuButton");

    const navLinks =
        document.getElementById("navLinks");

    if (menuButton && navLinks) {

        menuButton.addEventListener("click", function () {

            const isOpen =
                navLinks.classList.toggle("active");

            menuButton.textContent = isOpen ? "✕" : "☰";

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuButton.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );
        });

        // CLOSE MENU AFTER CLICKING A LINK
        const menuItems =
            navLinks.querySelectorAll("a");

        menuItems.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuButton.textContent = "☰";

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuButton.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );
            });
        });
    }

    console.log("Website JavaScript Loaded Successfully!");

});
