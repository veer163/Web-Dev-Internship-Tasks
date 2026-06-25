document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Menu Viewport Interactive Drawer Action Navigation System
    const menuBtn = document.getElementById("menu-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const mobileLinks = document.querySelectorAll(".mobile-link");

    if (menuBtn && mobileDrawer) {
        menuBtn.addEventListener("click", () => {
            const icon = menuBtn.querySelector("i");
            mobileDrawer.classList.toggle("hidden");
            
            // Swap icon appearance from bars to X cross mark dynamically on active state click triggers
            if (mobileDrawer.classList.contains("hidden")) {
                icon.className = "fa-solid fa-bars";
            } else {
                icon.className = "fa-solid fa-xmark";
            }
        });

        // Hide drawer immediately whenever an internal targeted anchor navigation item gets triggered
        mobileLinks.forEach(link => {
            link.addEventListener("click", () => {
                mobileDrawer.classList.add("hidden");
                const icon = menuBtn.querySelector("i");
                icon.className = "fa-solid fa-bars";
            });
        });
    }

    // 2. FAQ Accordion Panels Expand Dropdowns Handler Logic System
    const faqToggles = document.querySelectorAll(".faq-toggle");

    faqToggles.forEach(toggle => {
        toggle.addEventListener("click", () => {
            const container = toggle.closest(".faq-item");
            const content = container.querySelector(".faq-content");
            const icon = toggle.querySelector("i");

            // Toggle visibility classes for target data box elements fluidly on viewport interactions
            content.classList.toggle("hidden");
            icon.classList.toggle("rotate-180");
        });
    });
});