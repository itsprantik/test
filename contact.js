const WHATSAPP_NUMBER = "910000000000";
const STUDIO_EMAIL = "bowbirdart@example.com";

const premadeMessage = "Hello Bowbird Art, I want to buy a pre-made painting. Please share available pieces, prices, and delivery details.";
const customMessage = "Hello Bowbird Art, I want to commission a custom painting. I will share references, size, style, and deadline details.";

const links = {
  premadeWhatsapp: document.querySelector(".premade-whatsapp"),
  premadeEmail: document.querySelector(".premade-email"),
  customWhatsapp: document.querySelector(".custom-whatsapp"),
  customEmail: document.querySelector(".custom-email")
};

links.premadeWhatsapp.href = createWhatsappLink(premadeMessage);
links.customWhatsapp.href = createWhatsappLink(customMessage);
links.premadeEmail.href = createEmailLink("Pre-made painting order request", premadeMessage);
links.customEmail.href = createEmailLink("Custom painting commission request", customMessage);

function createWhatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function createEmailLink(subject, message) {
  return `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}
