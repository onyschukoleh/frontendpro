let totalSeconds = 87;

const timerElement = document.getElementById("timer");

function updateTimer() {
  const minutes = Math.floor(totalSeconds / 60);

  const seconds = totalSeconds % 60;

  const formattedMinutes = String(minutes).padStart(2, "0");

  const formattedSeconds = String(seconds).padStart(2, "0");

  timerElement.textContent = `${formattedMinutes}:${formattedSeconds}`;
}

updateTimer();

const timerInterval = setInterval(() => {
  totalSeconds--;

  updateTimer();

  if (totalSeconds <= 0) {
    clearInterval(timerInterval);
  }
}, 1000);
