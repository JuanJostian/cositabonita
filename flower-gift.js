const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".yes-btn");
const content = document.querySelector(".content-container");
const background = document.querySelector(".background");
const flowerContainer = document.querySelector(".flower-container");

if (noBtn && content) {
  // Function to move the "No" button to a random position
  const moveNoBtn = () => {
    const left = 12 + Math.random() * 86;
    const top = 50 + Math.random() * 66;
    noBtn.style.left = `${left}%`;
    noBtn.style.top = `${top}%`;
  };

  noBtn.addEventListener("mouseenter", moveNoBtn);
  noBtn.addEventListener("click", (event) => {
    event.preventDefault();
    moveNoBtn();
  });

  window.addEventListener("resize", () => {
    noBtn.style.left = "58%";
    noBtn.style.top = "60%";
  });
}

if (yesBtn && background && flowerContainer) {
  // Fade out background and show flower on "Yes" click
  yesBtn.addEventListener("click", () => {
    background.classList.add("fade-out");
    flowerContainer.classList.add("visible");
  });
}
