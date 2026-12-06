/* =========================================
   Heng's Map - Main Interactive Script
   ========================================= */
document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Navigation Toggle
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });
    }

    // 2. Responsive Image Map Coordinates (for index.html)
    const mapImg = document.querySelector('img[usemap="#image-map"]');
    const imageMap = document.querySelector('map[name="image-map"]');

    if (mapImg && imageMap) {
        const areas = Array.from(imageMap.querySelectorAll("area[coords]"));
        areas.forEach(function (area) {
            area.dataset.originalCoords = area.getAttribute("coords");
        });

        function resizeImageMap() {
            const naturalWidth = mapImg.naturalWidth;
            const currentWidth = mapImg.clientWidth;

            if (!naturalWidth || !currentWidth) return;

            const scale = currentWidth / naturalWidth;

            areas.forEach(function (area) {
                const original = area.dataset.originalCoords;
                if (!original) return;
                const scaledCoords = original
                    .split(",")
                    .map(function (num) {
                        return Math.round(parseFloat(num) * scale);
                    })
                    .join(",");
                area.setAttribute("coords", scaledCoords);
            });
        }

        if (mapImg.complete) {
            resizeImageMap();
        } else {
            mapImg.addEventListener("load", resizeImageMap);
        }

        window.addEventListener("resize", resizeImageMap);
    }
});
