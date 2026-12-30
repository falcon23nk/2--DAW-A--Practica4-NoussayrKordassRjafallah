(function () {
    "use strict";

    // MENÚ HAMBURGUESA
    var toggle = document.getElementById("nav-icon");
    var nav = document.getElementById("primary-navigation");
    var navBar = document.querySelector(".nav-bar");

    if (!toggle || !nav || !navBar) return;

    var links = nav.querySelectorAll("a");
    var desktopQuery = window.matchMedia("(min-width: 901px)");

    function isOpen() {
        return document.body.classList.contains("menu-open");
    }

    function setOpen(open) {
        document.body.classList.toggle("menu-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    function closeMenu() {
        if (isOpen()) setOpen(false);
    }

    toggle.addEventListener("click", function () {
        setOpen(!isOpen());
    });

    links.forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeMenu();
    });

    if (typeof desktopQuery.addEventListener === "function") {
        desktopQuery.addEventListener("change", function (event) {
            if (event.matches) closeMenu();
        });
    } else {
        desktopQuery.addListener(function (event) {
            if (event.matches) closeMenu();
        });
    }

    // NAV FIJO
    function checkScroll() {
        var scrolled = window.scrollY > 80 || document.body.scrollTop > 80;
        navBar.classList.toggle("scrolled", scrolled);
    }

    window.addEventListener("scroll", checkScroll);
    document.body.addEventListener("scroll", checkScroll);
    checkScroll();
})();
