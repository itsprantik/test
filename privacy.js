const sectionButtons = document.querySelectorAll(".policy-index button");

sectionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.target);

    sectionButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

if (sectionButtons.length > 0) {
  sectionButtons[0].classList.add("active");
}
