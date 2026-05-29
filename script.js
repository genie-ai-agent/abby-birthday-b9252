// Confetti rain on load + on shot pour
const confettiLayer = document.getElementById('confetti');
const CONFETTI_EMOJIS = ['🍋', '✨', '🎉', '💫', '🍸', '⭐'];

function spawnConfetti(count = 24, opts = {}) {
  const { fromBottom = false } = opts;
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.textContent = CONFETTI_EMOJIS[Math.floor(Math.random() * CONFETTI_EMOJIS.length)];
    const startX = Math.random() * 100;
    const drift = (Math.random() - 0.5) * 30;
    const size = 18 + Math.random() * 22;
    const duration = 3 + Math.random() * 2.5;
    const delay = Math.random() * 0.6;
    const rot = (Math.random() - 0.5) * 720;

    piece.style.left = startX + 'vw';
    piece.style.fontSize = size + 'px';
    piece.style.top = fromBottom ? '100vh' : '-10vh';
    piece.style.opacity = '0';

    confettiLayer.appendChild(piece);

    const endY = fromBottom ? '-110vh' : '110vh';
    const anim = piece.animate(
      [
        { transform: `translate(0, 0) rotate(0deg)`, opacity: 0 },
        { opacity: 1, offset: 0.1 },
        { transform: `translate(${drift}vw, ${endY}) rotate(${rot}deg)`, opacity: 0 }
      ],
      { duration: duration * 1000, delay: delay * 1000, easing: 'cubic-bezier(0.2, 0.6, 0.4, 1)' }
    );
    anim.onfinish = () => piece.remove();
  }
}

// Initial burst
window.addEventListener('load', () => {
  spawnConfetti(40);
});

// Periodic gentle confetti
setInterval(() => spawnConfetti(8), 4500);

// Cake candle blow-out
const flame = document.getElementById('flame');
const blowBtn = document.getElementById('blowBtn');
let blown = false;
blowBtn.addEventListener('click', () => {
  if (blown) {
    flame.classList.remove('out');
    blowBtn.textContent = 'blow out the candle 💫';
    blown = false;
  } else {
    flame.classList.add('out');
    blowBtn.textContent = 'make a wish ✨ (relight?)';
    blown = true;
    spawnConfetti(50);
  }
});

// Shot counter, persisted in localStorage
const KEY = 'abby-lemon-drops';
const counterDisplay = document.getElementById('counterDisplay');
const shotBtn = document.getElementById('shotBtn');

function loadCount() {
  const v = parseInt(localStorage.getItem(KEY) || '0', 10);
  return Number.isFinite(v) ? v : 0;
}
function saveCount(v) { localStorage.setItem(KEY, String(v)); }
function renderCount(v) { counterDisplay.textContent = v; }

let count = loadCount();
renderCount(count);

shotBtn.addEventListener('click', () => {
  count += 1;
  saveCount(count);
  renderCount(count);
  counterDisplay.classList.remove('bump');
  void counterDisplay.offsetWidth;
  counterDisplay.classList.add('bump');
  spawnConfetti(18);
  // milestone bursts
  if (count % 10 === 0) spawnConfetti(80);
});

// Konami-ish: clicking the title spawns confetti
document.querySelector('.title')?.addEventListener('click', () => spawnConfetti(30));
