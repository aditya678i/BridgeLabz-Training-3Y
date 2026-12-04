// Q8: Custom Dropdown Using Only JavaScript (Capturing Phase for Closing)
const customDropdown = document.getElementById('customDropdown');
const dropdownBtn = document.getElementById('dropdownBtn');
const dropdownMenu = document.getElementById('dropdownMenu');

dropdownBtn.addEventListener('click', () => {
  dropdownMenu.classList.toggle('show');
});

dropdownMenu.addEventListener('click', (event) => {
  if (event.target.tagName === 'LI') {
    dropdownBtn.textContent = `${event.target.textContent} ▾`;
    dropdownMenu.classList.remove('show');
  }
});

// Use capturing phase (true) to close dropdown when clicking outside
document.addEventListener('click', (event) => {
  if (!customDropdown.contains(event.target)) {
    dropdownMenu.classList.remove('show');
  }
}, true);
