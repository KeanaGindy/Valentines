const envelopeContainer = document.getElementById("envelope-container");
const letterContainer = document.getElementById("letter-container");
const letterWindow = document.querySelector(".letter-window");
const imperialBtn = document.querySelector(".imperial-btn");

imperialBtn.addEventListener("click", () => {
  // hide first screen
  envelopeContainer.style.display = "none";

  // show letter screen
  letterContainer.style.display = "flex";

  // trigger animation
  setTimeout(() => {
    letterWindow.classList.add("open");
  }, 50);
});
