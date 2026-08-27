// ========================================
// DJ MOHSIN - ABOUT PAGE
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("DJ Mohsin About Page Loaded");

    // Animate information cards when page loads

    const cards = document.querySelectorAll(
        ".info-card, .style-box"
    );

    cards.forEach(function (card, index) {

        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";

        setTimeout(function () {

            card.style.transition = "0.6s";

            card.style.opacity = "1";

            card.style.transform = "translateY(0)";

        }, index * 100);

    });

});