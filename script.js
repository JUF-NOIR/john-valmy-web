// Date de la cérémonie : dimanche 6 décembre 2026 à 15h00
// Lubumbashi utilise UTC+2.
const weddingDate = new Date("2026-12-06T15:00:00+02:00").getTime();

const fields = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};
const note = document.getElementById("countdown-note");

function updateCountdown() {
  const remaining = weddingDate - Date.now();

  if (remaining <= 0) {
    Object.values(fields).forEach((field) => field.textContent = "00");
    note.textContent = "C’est le grand jour ! Nous vous attendons avec joie.";
    return;
  }

  fields.days.textContent = Math.floor(remaining / 86400000);
  fields.hours.textContent = Math.floor((remaining % 86400000) / 3600000);
  fields.minutes.textContent = Math.floor((remaining % 3600000) / 60000);
  fields.seconds.textContent = Math.floor((remaining % 60000) / 1000);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// PERSONNALISATION AVANT PUBLICATION :
// Remplacez ces valeurs par le lien exact du formulaire et le numéro WhatsApp.
const GOOGLE_FORMS_URL = "https://forms.gle/JEkFDfMX8Kvaj1gJ6";
const WHATSAPP_NUMBER = "243998935191"; // Numéro international sans + ni espaces

const rsvpLink = document.getElementById("rsvp-link");
const whatsappLink = document.getElementById("whatsapp-link");

rsvpLink.href = GOOGLE_FORMS_URL;
whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}`;
