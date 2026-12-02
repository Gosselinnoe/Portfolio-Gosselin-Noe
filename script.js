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

const formulaire = document.getElementById("formulaire-contact");
const statut = document.getElementById("statut-formulaire");

formulaire.addEventListener("submit", async (e) => {
    e.preventDefault();
    statut.textContent = "Envoi en cours...";
    try {
        const reponse = await fetch(formulaire.action, {
            method: "POST",
            body: new FormData(formulaire),
            headers: { Accept: "application/json" }
        });
        if (reponse.ok) {
            statut.textContent = "Merci ! Votre message a bien été envoyé.";
            formulaire.reset();
        } else {
            statut.textContent = "Une erreur est survenue, veuillez réessayer.";
        }
    } catch (erreur) {
        statut.textContent = "Impossible d'envoyer le message, vérifiez votre connexion.";
    }
});