import {
  randomBugFile,
  userSelectedFile,
  getScanLeft,
  getSystemHealth,
  isGameActive,
  restartGame,
  getHiddenBug,
} from "./game.js";

const files = [
  "index.html",
  "style.css",
  "script.js",
  "data.json",
  "README.md",
  "config.js",
  "utils.js",
  "package.json",
];
randomBugFile(files);

const fileContainer = document.querySelector("#file-container");
const scansValue = document.querySelector("#scans-value");
const healthValue = document.querySelector("#health-value");
const healthProgress = document.querySelector("#health-progress");
const restartButton = document.querySelector("#restart-btn");
const resultModal = document.querySelector("#result-modal");
const resultIcon = document.querySelector("#result-icon");
const resultTitle = document.querySelector("#result-title");
const resultMessage = document.querySelector("#result-message");
const playAgainButton = document.querySelector("#play-again-btn");
const showHiddenBugFile = document.querySelector("#show-hidden-bug-file");
const bugFileName = document.querySelector("#bug-file-name");
const scanFeedback = document.querySelector("#scan-feedback");

files.forEach((file) => {
  const button = document.createElement("button");
  button.classList.add("file-card");
  button.type = "button";

  let icon = document.createElement("span");
  icon.classList.add("file-icon");
  icon.textContent = "📄";

  const fileName = document.createElement("span");
  fileName.classList.add("file-name");
  fileName.textContent = file;

  button.appendChild(icon);
  button.appendChild(fileName);

  button.addEventListener("click", () => {
    const isCorrect = userSelectedFile(file);
    if (!isCorrect) {
      button.classList.add("wrong-file");
      // This will REPLACE the file icon with an incorrect scan icon (Dynamic replacement of HTML element)
      const wrongIcon = document.createElement("span");
      wrongIcon.classList.add("file-icon");
      wrongIcon.textContent = "❌";

      icon.replaceWith(wrongIcon);
      icon = wrongIcon;
      button.disabled = true;
    }
    scansValue.textContent = getScanLeft();
    const health = getSystemHealth();

    healthValue.textContent = health + "%";

    console.log("Selected file:", file);
    console.log("Correct file?", isCorrect);

    // 1st approach- Using alerts
    /*  if (!isGameActive()) {
      const fileCards = document.querySelectorAll(".file-card");

      fileCards.forEach((card) => {
        card.disabled = true;
      });

      if (isCorrect) {
        alert("🎉 Congratulations! You found the bug and saved your system!");
      } else {
        alert("💀 Game Over! Your system has been compromised.");
      }
    } */

    //Using popup/modal instead of alerts for better UI !!

    if (!isCorrect && isGameActive()) {
      scanFeedback.textContent = "⚠️ Wrong file! Try another file.";
    } else {
      scanFeedback.textContent = "";
    }

    if (!isGameActive()) {
      const fileCards = document.querySelectorAll(".file-card");

      fileCards.forEach((card) => {
        card.disabled = true;
      });

      showResultModal(isCorrect);
    }
  });

  fileContainer.appendChild(button);
});
function showResultModal(isCorrect) {
  if (isCorrect) {
    resultIcon.textContent = "🏆";
    resultIcon.classList.remove("jumping-bug");

    resultTitle.textContent = "SYSTEM SAVED!";
    resultTitle.style.color = "#4ade80";

    resultMessage.textContent =
      "Congratulations! You found the hidden bug and saved your system!";

    playAgainButton.textContent = "Play Again";
    playAgainButton.style.backgroundColor = "#4ade80";
    playAgainButton.style.color = "#0f172a";
    showHiddenBugFile.classList.add("hidden");
  } else {
    resultIcon.textContent = "🐞";
    resultIcon.classList.add("jumping-bug");

    resultTitle.textContent = "GAME OVER!";
    resultTitle.style.color = "#ef4444";

    resultMessage.textContent = "The bug has taken over your system!";

    playAgainButton.textContent = "Try Again";
    playAgainButton.style.backgroundColor = "#ef4444";
    playAgainButton.style.color = "#ffffff";

    bugFileName.textContent = "📄 " + getHiddenBug();
    showHiddenBugFile.classList.remove("hidden");
  }

  resultModal.classList.remove("hidden");
}
function resetGame() {
  restartGame(files);
  // Clear the scan feedback message
  scanFeedback.textContent = "";

  // Reset the scans display
  scansValue.textContent = getScanLeft();

  // Reset the health percentage
  const health = getSystemHealth();
  healthValue.textContent = health + "%";
  healthValue.style.color = "#4ade80";

  // Reset the health bar
  healthProgress.style.width = health + "%";
  healthProgress.style.backgroundColor = "#4ade80";

  // Enable all file cards
  const fileCards = document.querySelectorAll(".file-card");

  fileCards.forEach((card) => {
    card.disabled = false;
    card.classList.remove("wrong-file");

    const icon = card.querySelector(".file-icon");
    icon.textContent = "📄";
  });

  // Hide the result modal
  resultModal.classList.add("hidden");
}

restartButton.addEventListener("click", resetGame);
playAgainButton.addEventListener("click", resetGame);
