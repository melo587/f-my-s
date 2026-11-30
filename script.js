
// Birthday surprise for Manal

const screens = document.querySelectorAll('.screen');
const floatingDecor = document.getElementById('floatingDecor');


// MOVE BETWEEN SCREENS

function showScreen(screenId) {

  screens.forEach((screen) => {

    const isActive = screen.id === screenId;

    screen.classList.toggle('active', isActive);

    screen.hidden = !isActive;

  });

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

}


// BUTTON NAVIGATION

document.querySelectorAll('[data-next]').forEach((button) => {

  button.addEventListener('click', () => {

    showScreen(button.dataset.next);

  });

});


// FLOATING HEARTS AND SPARKLES

const symbols = ['♥', '✦', '♡', '✧'];

function createFloatingDecoration() {

  if (!floatingDecor) return;

  const decoration = document.createElement('span');

  decoration.textContent =
    symbols[Math.floor(Math.random() * symbols.length)];

  decoration.style.left = `${Math.random() * 100}%`;

  decoration.style.fontSize =
    `${12 + Math.random() * 15}px`;

  decoration.style.animationDuration =
    `${8 + Math.random() * 7}s`;

  decoration.style.opacity =
    `${0.25 + Math.random() * 0.4}`;

  floatingDecor.appendChild(decoration);


  window.setTimeout(() => {

    decoration.remove();

  }, 16000);

}


// START THE FLOATING ANIMATION

const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

if (!reduceMotion) {

  window.setInterval(createFloatingDecoration, 700);

}


// START WITH THE WELCOME SCREEN

showScreen('welcome');
