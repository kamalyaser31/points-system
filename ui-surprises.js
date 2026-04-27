function showSurprise() {
  document.getElementById('surprise-overlay').style.display = 'flex';
  document.getElementById('gift-icon').style.display = 'block';
  document.getElementById('reward-text').style.display = 'none';
  document.getElementById('btn-close-surprise').style.display = 'none';
  document.getElementById('surprise-title').textContent = `${i18n.surprise.title} (${activeStudent})`;
  playSound(659, 0.5);
}

function openGift() {
  const giftIcon = document.getElementById('gift-icon');
  giftIcon.textContent = '🎊';
  const reward = i18n.rewards[Math.floor(Math.random() * i18n.rewards.length)];
  const rewardText = document.getElementById('reward-text');
  rewardText.textContent = reward;
  rewardText.style.display = 'block';
  document.getElementById('btn-close-surprise').style.display = 'inline-block';
  launchCelebration();
}

function closeSurprise() {
  document.getElementById('surprise-overlay').style.display = 'none';
  document.getElementById('gift-icon').textContent = '🎁';
}

function launchCelebration() {
  confetti({ 
    particleCount: 150, 
    spread: 100, 
    origin: { y: 0.6 }, 
    colors: ['#FFD700', '#228B22', '#FFFFFF'] 
  });
}

let audioCtx = null;

function playSound(frequency, duration) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    oscillator.type = 'triangle';
    oscillator.frequency.value = frequency;
    gain.gain.value = 0.05;
    oscillator.connect(gain);
    gain.connect(audioCtx.destination);
    oscillator.start();
    setTimeout(() => oscillator.stop(), duration * 1000);
  } catch(e) {}
}
