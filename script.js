document.addEventListener("DOMContentLoaded", () => {
    const boutons = document.querySelectorAll(".bouton-navigation");
    const popups = document.querySelectorAll("[popover]");

    boutons.forEach(bouton => {
        bouton.addEventListener("click", () => {
            bouton.style.transform = "scale(0.95)";
            setTimeout(() => {
                bouton.style.transform = "";
            }, 150);
        });
    });

    popups.forEach(popup => {
        popup.addEventListener("toggle", (event) => {
            if (event.newState === "open") {
                popup.animate([
                    { transform: "scale(0.9) translateY(15px)", opacity: 0 },
                    { transform: "scale(1.02) translateY(-3px)", opacity: 1, offset: 0.7 },
                    { transform: "scale(1) translateY(0)", opacity: 1 }
                ], {
                    duration: 350,
                    easing: "ease-out"
                });
            }
        });
    });
});