
// ========================================
// PROFESSIONAL PORTFOLIO
// JavaScript Functionality
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    document.documentElement.classList.add("js-enabled");

    // ========================================
    // 1. DARK AND LIGHT MODE
    // ========================================

    const themeToggle = document.getElementById("theme-toggle");

    let savedTheme = "dark";

    try {
        savedTheme = localStorage.getItem("portfolio-theme") || "dark";
    } catch (error) {
        console.warn("Theme storage unavailable.");
    }

    function applyTheme(theme) {

        document.documentElement.setAttribute("data-theme", theme);

        if (themeToggle) {

            themeToggle.textContent = theme === "dark" ? "☀" : "☾";

            themeToggle.setAttribute(
                "aria-label",
                theme === "dark"
                    ? "Switch to light mode"
                    : "Switch to dark mode"
            );

        }

    }

    applyTheme(savedTheme);

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            const newTheme =
                currentTheme === "dark" ? "light" : "dark";

            applyTheme(newTheme);

            try {
                localStorage.setItem("portfolio-theme", newTheme);
            } catch (error) {
                console.warn("Unable to save theme preference.");
            }

        });

    }


    // ========================================
    // 2. MOBILE NAVIGATION MENU
    // ========================================

    const menuToggle = document.getElementById("menu-toggle");

    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {

        function closeMenu() {

            navLinks.classList.remove("open");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        }

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.textContent = isOpen ? "✕" : "☰";

            menuToggle.setAttribute("aria-expanded", String(isOpen));

        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                navLinks.classList.contains("open")
            ) {
                closeMenu();
                menuToggle.focus();
            }

        });

        document.addEventListener("click", event => {

            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 768) {
                closeMenu();
            }

        });

    }


    // ========================================
    // 3. PROJECT CATEGORY FILTERING
    // ========================================

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const projectCards =
        document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {

        button.setAttribute(
            "aria-pressed",
            String(button.classList.contains("active"))
        );

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

                btn.setAttribute("aria-pressed", "false");

            });

            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");

            projectCards.forEach(card => {

                const category = card.dataset.category;

                card.hidden = !(
                    selectedCategory === "all" ||
                    selectedCategory === category
                );

            });

        });

    });


    // ========================================
    // 4. ACTIVE PAGE ACCESSIBILITY
    // ========================================

    const activeLink =
        document.querySelector(".nav-links a.active");

    if (activeLink) {

        activeLink.setAttribute("aria-current", "page");

    }


    // ========================================
    // 5. AUTOMATIC FOOTER YEAR
    // ========================================

    const footerText =
        document.querySelector(".footer p");

    if (footerText) {

        const currentYear = new Date().getFullYear();

        footerText.textContent =
            `© ${currentYear} Tanishq Gupta. All rights reserved.`;

    }


    // ========================================
    // 6. DEVELOPMENT STATUS
    // ========================================

    console.log("Portfolio JavaScript loaded successfully.");

});

// ========================================
// CONTACT FORM - FORMSPREE INTEGRATION
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    const submitBtn = document.getElementById("submit-btn");

    if (!form || !status || !submitBtn) return;

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        if (submitBtn.disabled) return;

        if (!form.reportValidity()) return;

        const formData = new FormData(form);

        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";

        status.textContent = "Sending your message...";
        status.style.color = "var(--muted)";

        try {

            const response = await fetch(form.action, {

                method: "POST",

                body: formData,

                headers: {
                    "Accept": "application/json"
                }

            });

            if (response.ok) {

                status.textContent =
                    "Thank you! Your message has been sent successfully.";

                status.style.color = "#22c55e";

                form.reset();

            } else {

                status.textContent =
                    "Unable to send your message. Please try again.";

                status.style.color = "#ef4444";

            }

        } catch (error) {

            status.textContent =
                "Network error. Please check your internet connection.";

            status.style.color = "#ef4444";

        } finally {

            submitBtn.disabled = false;
            submitBtn.textContent = "Send Message →";

        }

    });

});
