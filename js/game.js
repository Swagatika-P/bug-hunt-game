let scanLeft = 3;
let hiddenBug = "";
let gameActive = true;

export function randomBugFile(files) {
  const randomIndex = Math.floor(Math.random() * files.length);
  hiddenBug = files[randomIndex];
  console.log("Hidden bug:", hiddenBug);
}

export function userSelectedFile(selectedFile) {
  if (!gameActive) {
    return false;
  }

  if (selectedFile === hiddenBug) {
    gameActive = false;
    return true;
  }

  scanLeft--;

  if (scanLeft === 0) {
    gameActive = false;
  }

  return false;
}
//to dynamically update the scan left value
export function getScanLeft() {
  return scanLeft;
}
// Return the file containing the hidden bug
export function getHiddenBug() {
  return hiddenBug;
}

// to set the progress bar width
export function getSystemHealth() {
  if (scanLeft === 3) {
    return 100;
  } else if (scanLeft === 2) {
    return 67;
  } else if (scanLeft === 1) {
    return 33;
  } else {
    return 0;
  }
}

//to disable all the cards once the game ends( wheather the player wins or loses)
export function isGameActive() {
  return gameActive;
}

//Restart button
export function restartGame(files) {
  scanLeft = 3;
  gameActive = true;
  randomBugFile(files);
}
