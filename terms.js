const termButtons = document.querySelectorAll(".terms-index button");

termButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.target);

    termButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

if (termButtons.length > 0) {
  termButtons[0].classList.add("active");
}
