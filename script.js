/* =========================================================
   1. MOBILE NAVIGATION DRAWER
   ========================================================= */
const menuBtn = document.querySelector("#menu-toggle-btn");
const menuIcon = document.querySelector("#menu-icon");
const nav = document.querySelector(".link");
const navLinks = document.querySelectorAll(".link a");

function closeMobileMenu() {
    menuIcon.classList.remove("bx-x");
    nav.classList.remove("active");
    menuBtn.setAttribute("aria-expanded", "false");
}

menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("active");
    menuIcon.classList.toggle("bx-x", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach(link => {
    link.addEventListener("click", closeMobileMenu);
});

/* =========================================================
   2. SCROLLSPY ACTIVE NAV HIGHLIGHTING
   ========================================================= */
const sections = document.querySelectorAll("section[id]");

function updateActiveNavLink() {
    const scrollPos = window.scrollY + 180; // Offset accounts for fixed navbar height

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach(link => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
        }
    });
}

window.addEventListener("scroll", updateActiveNavLink);

/* =========================================================
   3. DARK / LIGHT THEME SWITCHER WITH PERSISTENCE
   ========================================================= */
const themeBtn = document.querySelector("#theme-toggle-btn");
const themeIcon = document.querySelector("#theme-icon");

function applyTheme(isLight) {
    document.body.classList.toggle("light-mode", isLight);
    themeIcon.className = isLight ? "bx bx-moon" : "bx bx-sun";
}

function toggleTheme() {
    const isLight = !document.body.classList.contains("light-mode");
    applyTheme(isLight);
    localStorage.setItem("portfolio_theme", isLight ? "light" : "dark");
}

// Initialize theme on page load from localStorage
const savedTheme = localStorage.getItem("portfolio_theme");
applyTheme(savedTheme === "light");

themeBtn.addEventListener("click", toggleTheme);

/* =========================================================
   4. ACCESSIBLE GCASH MODAL
   ========================================================= */
const helpBtn = document.querySelector("#help-btn");
const modal = document.querySelector("#gcash-modal");
const closeBtn = document.querySelector("#close-modal-btn");
const copyBtn = document.querySelector("#copy-gcash-btn");
const gcashNumber = document.querySelector("#gcash-number");
const feedback = document.querySelector("#copy-feedback");

function openModal() {
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    feedback.textContent = "";
    closeBtn.focus(); // Moves keyboard focus into the dialog
}

function closeModal() {
    if (!modal.classList.contains("show")) return;
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    helpBtn.focus(); // Returns keyboard focus back to the trigger button
}

helpBtn.addEventListener("click", openModal);
closeBtn.addEventListener("click", closeModal);

// Close when clicking the dark backdrop outside .modal-card
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close when pressing the Escape key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeModal();
    }
});

// Copy GCash number using data-copy attribute (avoids copying masked dots)
copyBtn.addEventListener("click", () => {
    const numberToCopy = gcashNumber.dataset.copy || gcashNumber.textContent.trim();

    navigator.clipboard.writeText(numberToCopy)
        .then(() => {
            feedback.textContent = "GCash number copied!";
        })
        .catch(() => {
            feedback.textContent = "Unable to copy number.";
        });
});

/* =========================================================
   5. AJAX CONTACT FORM SUBMISSION
   ========================================================= */
const form = document.querySelector("#contact-form");
const submitBtn = document.querySelector("#submit-btn");
const formStatus = document.querySelector("#form-status");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nameVal = document.querySelector("#sender-name").value.trim();
    const messageVal = document.querySelector("#sender-message").value.trim();

    // Prevent submitting whitespace-only inputs
    if (!nameVal || !messageVal) {
        formStatus.textContent = "Please enter your name and a valid message.";
        formStatus.className = "form-status error";
        return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    formStatus.textContent = "";

    const data = new FormData(form);

    try {
        const response = await fetch(form.action, {
            method: "POST",
            body: data,
            headers: { "Accept": "application/json" }
        });

        if (response.ok) {
            formStatus.textContent = "Message sent successfully!";
            formStatus.className = "form-status success";
            form.reset();
        } else {
            throw new Error("Server returned an error");
        }
    } catch {
        formStatus.textContent = "Failed to send. Please try again or email me directly.";
        formStatus.className = "form-status error";
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit";
    }
});