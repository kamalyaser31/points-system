let timerInterval = null;
let timeLeft = 30;
let isTimerRunning = false;

function toggleTimer() {
  if (isTimerRunning) {
    stopTimer();
  } else {
    startTimer();
  }
}

function startTimer() {
  isTimerRunning = true;
  timeLeft = 30;
  const control = document.getElementById('timer-control');
  if (control) control.textContent = i18n.timer.stop;
  document.getElementById('timer-clock').style.color = 'var(--accent-color)';
  
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    
    if (timeLeft <= 5) {
      document.getElementById('timer-clock').style.color = 'red';
      playSound(220, 0.05);
    }
    
    if (timeLeft <= 0) {
      stopTimer();
      document.getElementById('timer-clock').textContent = i18n.timer.finish;
      playSound(110, 0.5);
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  isTimerRunning = false;
  const control = document.getElementById('timer-control');
  if (control) control.textContent = i18n.timer.start;
}

function updateTimerDisplay() {
  const m = Math.floor(timeLeft / 60);
  const s = timeLeft % 60;
  const clock = document.getElementById('timer-clock');
  if (clock) {
    clock.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }
}

function showLightning() {
  const lightning = document.getElementById('lightning-star');
  if (!lightning) return;
  lightning.style.display = 'block';
  playSound(1200, 0.1);
  confetti({ particleCount: 50, spread: 30, origin: { y: 0.5 }, colors: ['#FFFF00'] });
  setTimeout(() => { lightning.style.display = 'none'; }, 1000);
}
