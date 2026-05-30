const loader = document.getElementById('loader');
const navbar = document.getElementById('navbar');
const revealElements = document.querySelectorAll('.reveal-card');
const heroVisual = document.getElementById('heroVisual');
const showcaseStage = document.getElementById('showcaseStage');
const showcaseShoe = document.getElementById('showcaseShoe');
const customCursor = document.getElementById('customCursor');
const cursorTrail = document.getElementById('cursorTrail');
const soundToggle = document.getElementById('soundToggle');
let soundEnabled = true;
let audioContext;

// Remove loader after content is ready
window.addEventListener('load', () => {
  loader.classList.add('loaded');
  setTimeout(() => loader.remove(), 900);
  revealOnScroll();
});

// Smooth reveal animations on scroll
const revealOnScroll = () => {
  const triggerHeight = window.innerHeight * 0.85;
  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < triggerHeight) {
      element.classList.add('active');
    }
  });
};

window.addEventListener('scroll', () => {
  revealOnScroll();
  const scrolled = window.scrollY;
  navbar.style.backdropFilter = scrolled > 30 ? 'blur(18px)' : 'blur(16px)';
});

// Parallax mouse movement for hero and showcase
window.addEventListener('mousemove', (event) => {
  const x = (event.clientX / window.innerWidth) - 0.5;
  const y = (event.clientY / window.innerHeight) - 0.5;

  if (heroVisual) {
    heroVisual.style.transform = `translate3d(${x * 20}px, ${y * 20}px, 0)`;
  }

  if (showcaseShoe) {
    showcaseShoe.style.transform = `rotateX(${y * 8}deg) rotateY(${x * 16}deg)`;
    showcaseStage.style.backgroundPosition = `${50 - x * 10}% ${50 - y * 10}%`;
  }

  // Custom cursor follow effects
  customCursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
  cursorTrail.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
});

// Custom cursor hover interactions
const hoverTargets = document.querySelectorAll('a, button, .icon-btn, input');
hoverTargets.forEach((target) => {
  target.addEventListener('mouseenter', () => {
    customCursor.style.width = '42px';
    customCursor.style.height = '42px';
    customCursor.style.opacity = '0.9';
    cursorTrail.style.width = '140px';
    cursorTrail.style.height = '140px';
    if (soundEnabled) playHoverTone();
  });
  target.addEventListener('mouseleave', () => {
    customCursor.style.width = '28px';
    customCursor.style.height = '28px';
    customCursor.style.opacity = '0.85';
    cursorTrail.style.width = '100px';
    cursorTrail.style.height = '100px';
  });
});

// Sound effect toggle
soundToggle.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundToggle.textContent = `Sound: ${soundEnabled ? 'On' : 'Off'}`;
});

// Play subtle hover tone using Web Audio API
const playHoverTone = () => {
  if (!window.AudioContext) return;
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(380, audioContext.currentTime);
  gainNode.gain.setValueAtTime(0.0015, audioContext.currentTime);
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.08);
};

// Animate the hero shoe subtle floating motion
let floatOffset = 0;
const floatShoe = () => {
  floatOffset += 0.02;
  const floatY = Math.sin(floatOffset) * 10;
  const shoeCard = document.querySelector('.shoe-card');
  if (shoeCard) shoeCard.style.transform = `translateY(${floatY}px)`;
  requestAnimationFrame(floatShoe);
};
requestAnimationFrame(floatShoe);

// Scroll reveal initialization for elements already in view
revealOnScroll();

// Prevent jump from focus outlines on cursor-visible elements
window.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') {
    document.body.classList.add('user-is-tabbing');
  }
});
