
/* =====================================
   JOHN & VALMY
   COMPTE À REBOURS
===================================== */

// Date du mariage : 6 décembre 2026 à 15h00
// Fuseau horaire : Lubumbashi (UTC+2)

const dateMariage = new Date(
    "2026-12-06T15:00:00+02:00"
).getTime();

// Récupération des éléments HTML
const joursElement = document.getElementById("days");
const heuresElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondesElement = document.getElementById("seconds");
const noteElement = document.getElementById("countdown-note");
const countdownElement = document.getElementById("countdown");

// Ajouter un zéro devant les nombres inférieurs à 10
function formaterNombre(nombre) {
    return String(nombre).padStart(2, "0");
}

// Fonction principale du compte à rebours
function actualiserCompteARebours() {

    const maintenant = Date.now();

    const difference = dateMariage - maintenant;

    // Vérifier si la date du mariage est passée
    if (difference <= 0) {

        joursElement.textContent = "00";
        heuresElement.textContent = "00";
        minutesElement.textContent = "00";
        secondesElement.textContent = "00";

        if (noteElement) {
            noteElement.textContent =
                "Aujourd'hui, nous célébrons notre bonheur !";
        }

        if (countdownElement) {
            countdownElement.setAttribute(
                "aria-label",
                "Le jour du mariage est arrivé"
            );
        }

        clearInterval(intervalleCompteARebours);

        return;
    }

    // Calcul des jours
    const jours = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    // Calcul des heures
    const heures = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    // Calcul des minutes
    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    // Calcul des secondes
    const secondes = Math.floor(
        (difference / 1000) % 60
    );

    // Affichage des résultats
    joursElement.textContent = formaterNombre(jours);
    heuresElement.textContent = formaterNombre(heures);
    minutesElement.textContent = formaterNombre(minutes);
    secondesElement.textContent = formaterNombre(secondes);
}

// Premier affichage immédiat
actualiserCompteARebours();

// Actualisation chaque seconde
const intervalleCompteARebours = setInterval(
    actualiserCompteARebours,
    1000
);
