
const menuBtn = document.querySelector("#menu-toggle-btn");
const menuIcon = document.querySelector("#menu-icon");
const nav = document.querySelector(".link");
const navLinks = document.querySelectorAll(".link a");

// Mobile menu
menuBtn.addEventListener("click", () => {
    menuIcon.classList.toggle("bx-x");
    nav.classList.toggle("active");
});

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        menuIcon.classList.remove("bx-x");
        nav.classList.remove("active");
    });
});

// Dark / Light mode
const themeBtn = document.querySelector("#theme-toggle-btn");
const themeIcon = document.querySelector("#theme-icon");

function toggleTheme() {
    const light = document.body.classList.toggle("light-mode");

    themeIcon.className = light ? "bx bx-moon" : "bx bx-sun";
    localStorage.setItem("portfolio_theme", light ? "light" : "dark");
}

const savedTheme = localStorage.getItem("portfolio_theme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeIcon.className = "bx bx-moon";
} else {
    themeIcon.className = "bx bx-sun";
}

themeBtn.addEventListener("click", toggleTheme);

// GCash modal
const helpBtn = document.querySelector("#help-btn");
const modal = document.querySelector("#gcash-modal");
const closeBtn = document.querySelector("#close-modal-btn");
const copyBtn = document.querySelector("#copy-gcash-btn");
const gcashNumber = document.querySelector("#gcash-number");
const feedback = document.querySelector("#copy-feedback");

helpBtn.addEventListener("click", () => {
    modal.classList.add("show");
    feedback.textContent = "";
});

closeBtn.addEventListener("click", () => {
    modal.classList.remove("show");
});

// Close modal outside the card
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("show");
    }
});

// Close modal with Escape
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        modal.classList.remove("show");
    }
});

// Copy GCash number
copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(gcashNumber.textContent.trim())
        .then(() => feedback.textContent = "GCash number copied!")
        .catch(() => feedback.textContent = "Unable to copy number.");
});

// Contact form
const form = document.querySelector("#contact-form");
const submitBtn = document.querySelector("#submit-btn");
const status = document.querySelector("#form-status");

form.addEventListener("submit", async (e) =>    {
    e.preventDefault();

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    const data = new FormData(form);

    try {
        const response = await fetch(form.action, {
            method: "POST",
            body: data,
            headers: { "Accept": "application/json" }
        });

        if (response.ok) {
            status.textContent = "Message sent successfully!";
            status.className = "form-status success";
            form.reset();
        } else {
            throw new Error();
        }
    } catch {
        status.textContent = "Failed to send. Please try again or email me directly.";
        status.className = "form-status error";
    }

    submitBtn.disabled = false;
    submitBtn.textContent = "Submit";
});
