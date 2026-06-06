const tabs = document.querySelectorAll(".tab");
const customFlow = document.querySelector(".custom-flow");
const premadeFlow = document.querySelector(".premade-flow");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");

    const showCustom = tab.dataset.flow === "custom";
    customFlow.classList.toggle("is-hidden", !showCustom);
    premadeFlow.classList.toggle("is-hidden", showCustom);
  });
});
