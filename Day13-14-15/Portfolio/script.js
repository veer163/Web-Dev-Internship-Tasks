document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menu-toggle");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const drawerLinks = document.querySelectorAll(".drawer-link");

    if (menuToggle && mobileDrawer) {
        menuToggle.addEventListener("click", () => {
            const icon = menuToggle.querySelector("i");
            mobileDrawer.classList.toggle("hidden");

            if (mobileDrawer.classList.contains("hidden")) {
                icon.className = "fa-solid fa-bars";
            } else {
                icon.className = "fa-solid fa-xmark";
            }
        });

        drawerLinks.forEach(link => {
            link.addEventListener("click", () => {
                mobileDrawer.classList.add("hidden");
                const icon = menuToggle.querySelector("i");
                icon.className = "fa-solid fa-bars";
            });
        });
    }
});