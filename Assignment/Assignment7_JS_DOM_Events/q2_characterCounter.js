// Q2: Live Character Counter with Warning Behavior
const MAX_CHARS = 100;
const messageBox = document.getElementById('messageBox');
const charCounter = document.getElementById('charCounter');
const resetBtn = document.getElementById('resetBtn');

// Update remaining character count and color state
function updateCounter() {
  const remaining = MAX_CHARS - messageBox.value.length;
  charCounter.textContent = `${remaining} characters remaining`;

  charCounter.classList.remove('warning', 'limit-reached');
  if (remaining === 0) {
    charCounter.classList.add('limit-reached');
  } else if (remaining <= 20) {
    charCounter.classList.add('warning');
  }
}

// Prevent further typing when limit (0 remaining) is reached
messageBox.addEventListener('keydown', (event) => {
  const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Tab'];
  if (messageBox.value.length >= MAX_CHARS && !allowedKeys.includes(event.key) && !event.ctrlKey && !event.metaKey) {
    event.preventDefault();
  }
});

messageBox.addEventListener('input', () => {
  if (messageBox.value.length > MAX_CHARS) {
    messageBox.value = messageBox.value.slice(0, MAX_CHARS);
  }
  updateCounter();
});

resetBtn.addEventListener('click', () => {
  messageBox.value = '';
  updateCounter();
});
