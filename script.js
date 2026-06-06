const filterButtons = document.querySelectorAll(".filter-button");
const paintingCards = document.querySelectorAll(".painting-card");
const featureFrames = document.querySelectorAll(".feature-frame");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    paintingCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

featureFrames.forEach((frame) => {
  frame.addEventListener("click", () => {
    featureFrames.forEach((item) => {
      if (item !== frame) {
        item.classList.remove("is-active");
      }
    });

    frame.classList.toggle("is-active");
  });
});
