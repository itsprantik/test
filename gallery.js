const WHATSAPP_NUMBER = "910000000000";
const STUDIO_EMAIL = "bowbirdart@example.com";

const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".art-card");
const buyButtons = document.querySelectorAll(".buy-btn");
const modal = document.querySelector("#buyModal");
const selectedArt = document.querySelector("#selectedArt");
const whatsappLink = document.querySelector("#whatsappLink");
const emailLink = document.querySelector("#emailLink");
const amazonLink = document.querySelector("#amazonLink");
const closeButtons = document.querySelectorAll("[data-close-modal]");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    cards.forEach((card) => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !visible);
    });
  });
});

buyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const title = button.dataset.title;
    const price = button.dataset.price;
    const size = button.dataset.size;
    const amazon = button.dataset.amazon;
    const message = `Hello Bowbird Art, I want to buy "${title}" (${size}) priced at ${price}. Please share availability and order details.`;
    const subject = `Order request: ${title}`;

    selectedArt.textContent = `${title} | ${size} | ${price}`;
    whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    emailLink.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    amazonLink.href = amazon;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}
