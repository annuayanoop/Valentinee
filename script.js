let messageIndex = 0;

const messages = [
  "Are you sure? 🥺",
  "Think again 😢",
  "Mio please 💔",
  "Don't do this 😭",
  "Okay… last chance 😅"
];

function handleNoClick() {
  const noButton = document.querySelector('.no-button');
  const yesButton = document.querySelector('.yes-button');

  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  const currentSize = parseFloat(
    window.getComputedStyle(yesButton).fontSize
  );
  yesButton.style.fontSize = (currentSize * 1.4) + "px";
}

function handleYesClick() {
  document.querySelector('.container').style.display = "none";
  document.querySelector('.result').classList.remove('hidden');
}
