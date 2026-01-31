// Timer state
let timerMinutes = 7;
let timerSeconds = 0;
let totalSeconds = timerMinutes * 60;
let remainingSeconds = totalSeconds;
let timerInterval = null;
let breathingInterval = null;
let isRunning = false;

// Meditation quotes
const quotes = [
  '"The present moment is filled with joy and happiness. If you are attentive, you will see it." — Thich Nhat Hanh',
  '"Meditation is not about stopping thoughts, but recognizing that we are more than our thoughts and our feelings." — Arianna Huffington',
  '"In the midst of movement and chaos, keep stillness inside of you." — Deepak Chopra',
  '"The thing about meditation is you become more and more you." — David Lynch',
  '"Meditation is the ultimate mobile device; you can use it anywhere, anytime, unobtrusively." — Sharon Salzberg',
  '"Quiet the mind and the soul will speak." — Ma Jaya Sati Bhagavati',
  '"Meditation is a way for nourishing and blossoming the divinity within you." — Amit Ray',
  '"The mind is everything. What you think you become." — Buddha',
  '"Your calm mind is the ultimate weapon against your challenges." — Bryant McGill',
  '"Peace comes from within. Do not seek it without." — Buddha'
];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  // Get the blocked site URL from query parameter
  const urlParams = new URLSearchParams(window.location.search);
  const blockedUrl = urlParams.get('url');

  if (blockedUrl) {
    document.getElementById('blockedSiteInfo').textContent = `Blocked: ${decodeURIComponent(blockedUrl)}`;
  } else {
    document.getElementById('blockedSiteInfo').textContent = 'Take a moment to breathe';
  }

  // Show a random quote
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById('quote').textContent = randomQuote;

  // Add event listeners for buttons (required for Chrome extension CSP)
  document.getElementById('startBtn').addEventListener('click', toggleTimer);
  document.getElementById('resetBtn').addEventListener('click', resetTimer);
  document.getElementById('customTimeBtn').addEventListener('click', setCustomTime);
  document.getElementById('continueBtn').addEventListener('click', hideCompletionModal);

  // Add event listeners for time presets (use the element directly)
  document.querySelectorAll('.time-preset').forEach(preset => {
    preset.addEventListener('click', (evt) => {
      const minutes = parseInt(preset.dataset.minutes, 10);
      setTimer(minutes, preset);
    });
  });

  // Allow Enter key to set custom time
  const customInput = document.getElementById('customMinutes');
  customInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      setCustomTime();
    }
  });

  updateDisplay();
  updateProgress();
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  // Don't trigger if user is typing in input
  if (e.target && e.target.tagName === 'INPUT') return;

  if (e.code === 'Space') {
    e.preventDefault();
    toggleTimer();
  } else if (e.code === 'KeyR') {
    resetTimer();
  } else if (e.code === 'Escape') {
    hideCompletionModal();
  } else if (e.code === 'Minus' || e.code === 'NumpadSubtract') {
    // Decrease minutes by 1
    changeMinutes(-1);
  } else if (e.code === 'Equal' || e.code === 'NumpadAdd') {
    // '+' is usually Shift+'=' on many keyboards; we listen for Equal and NumpadAdd
    changeMinutes(1);
  }
});

function setTimer(minutes, presetEl) {
  if (isRunning) {
    return; // Don't change timer while running
  }

  timerMinutes = minutes;
  timerSeconds = 0;
  totalSeconds = minutes * 60;
  remainingSeconds = totalSeconds;

  // Update active preset: mark the matching preset if any
  document.querySelectorAll('.time-preset').forEach(preset => {
    preset.classList.toggle('active', parseInt(preset.dataset.minutes, 10) === minutes);
  });

  // If a preset element was passed, ensure it has active class
  if (presetEl && presetEl.classList) {
    presetEl.classList.add('active');
  }

  updateDisplay();
  updateProgress();
}

function setCustomTime() {
  if (isRunning) {
    return; // Don't change timer while running
  }

  const input = document.getElementById('customMinutes');
  const customMinutes = parseInt(input.value, 10);

  if (Number.isInteger(customMinutes) && customMinutes > 0 && customMinutes <= 60) {
    timerMinutes = customMinutes;
    timerSeconds = 0;
    totalSeconds = customMinutes * 60;
    remainingSeconds = totalSeconds;

    // Remove active class from all presets
    document.querySelectorAll('.time-preset').forEach(preset => {
      preset.classList.remove('active');
    });

    updateDisplay();
    updateProgress();
    input.value = '';
  }
}

function changeMinutes(delta) {
  // Change the minutes value (used for +/- keyboard shortcuts or programmatic changes)
  if (isRunning) return; // don't change while running

  let newMinutes = timerMinutes + delta;
  newMinutes = Math.max(1, Math.min(60, newMinutes));

  // If nothing changed, exit
  if (newMinutes === timerMinutes) return;

  // Use setTimer to ensure all state is updated consistently
  setTimer(newMinutes);
}

function toggleTimer() {
  if (isRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

function startTimer() {
  // Prevent double-start
  if (isRunning) return;

  isRunning = true;
  document.getElementById('startBtn').textContent = 'Pause';
  document.getElementById('breathingCircle').classList.add('active');

  // Start breathing guidance
  startBreathingGuidance();

  // Ensure remainingSeconds is set (in case user changed minutes before starting)
  if (typeof remainingSeconds === 'undefined' || remainingSeconds === null) {
    remainingSeconds = totalSeconds;
  }

  timerInterval = setInterval(() => {
    remainingSeconds--;

    if (remainingSeconds <= 0) {
      completeTimer();
      return;
    }

    updateDisplay();
    updateProgress();
  }, 1000);
}

function startBreathingGuidance() {
  const breathingText = document.getElementById('breathingText');
  let isInhale = true;

  // Immediately show first instruction
  breathingText.textContent = 'Inhale...';

  // Toggle between Inhale and Exhale every 4 seconds
  breathingInterval = setInterval(() => {
    isInhale = !isInhale;
    breathingText.textContent = isInhale ? 'Inhale...' : 'Exhale...';
  }, 4000);
}

function stopBreathingGuidance() {
  clearInterval(breathingInterval);
  breathingInterval = null;
  document.getElementById('breathingText').textContent = 'Breathe';
}

function pauseTimer() {
  isRunning = false;
  document.getElementById('startBtn').textContent = 'Resume';
  document.getElementById('breathingCircle').classList.remove('active');
  clearInterval(timerInterval);
  timerInterval = null;
  stopBreathingGuidance();
}

function resetTimer() {
  isRunning = false;
  clearInterval(timerInterval);
  timerInterval = null;
  stopBreathingGuidance();
  remainingSeconds = totalSeconds;
  document.getElementById('startBtn').textContent = 'Start Meditation';
  document.getElementById('breathingCircle').classList.remove('active');
  updateDisplay();
  updateProgress();
}

function completeTimer() {
  isRunning = false;
  clearInterval(timerInterval);
  timerInterval = null;
  stopBreathingGuidance();
  document.getElementById('startBtn').textContent = 'Start Meditation';
  document.getElementById('breathingCircle').classList.remove('active');
  document.getElementById('timerDisplay').textContent = '00:00';
  document.getElementById('breathingText').textContent = '✓ Complete!';

  // Play completion sound
  try {
    playCompletionSound();
  } catch (err) {
    // Audio might be blocked in some contexts; fail silently
  }

  // Show completion modal
  showCompletionModal();
}

function showCompletionModal() {
  const modal = document.getElementById('completionModal');
  if (modal) {
    modal.classList.add('visible');
  }
}

function hideCompletionModal() {
  const modal = document.getElementById('completionModal');
  if (modal) {
    modal.classList.remove('visible');
    resetTimer();
  }
}

function updateDisplay() {
  // Ensure remainingSeconds is a number
  if (typeof remainingSeconds !== 'number' || isNaN(remainingSeconds)) {
    remainingSeconds = totalSeconds;
  }

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  document.getElementById('timerDisplay').textContent =
    `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function updateProgress() {
  if (!totalSeconds || totalSeconds <= 0) {
    document.getElementById('progressFill').style.width = `0%`;
    return;
  }

  const progress = ((totalSeconds - remainingSeconds) / totalSeconds) * 100;
  // Clamp progress 0-100
  const clamped = Math.max(0, Math.min(100, progress));
  document.getElementById('progressFill').style.width = `${clamped}%`;
}

// Play a pleasant bell sound using Web Audio API
function playCompletionSound() {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();

  // Create a more pleasant bell-like sound with multiple harmonics
  const playTone = (frequency, startTime, duration) => {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';

    // Envelope for bell-like decay
    gainNode.gain.setValueAtTime(0.3, startTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);

    oscillator.start(startTime);
    oscillator.stop(startTime + duration);
  };

  const now = audioContext.currentTime;

  // Play three bell tones with harmonics
  for (let i = 0; i < 3; i++) {
    const startTime = now + (i * 0.5);
    // Fundamental and harmonics for rich bell sound
    playTone(523.25, startTime, 1.5); // C5
    playTone(659.25, startTime, 1.2); // E5
    playTone(783.99, startTime, 1.0); // G5
  }
}
