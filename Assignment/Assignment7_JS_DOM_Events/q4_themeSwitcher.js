// Q4: Theme Switcher Using setAttribute()
const themeButtons = document.querySelectorAll('[data-theme-choice]');
const themeLabel = document.getElementById('themeLabel');

themeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selectedTheme = button.getAttribute('data-theme-choice');
    // Apply theme class and custom data-theme attribute using setAttribute()
    document.body.setAttribute('class', `theme-${selectedTheme}`);
    document.body.setAttribute('data-theme', selectedTheme);
    themeLabel.textContent = selectedTheme;
  });
});
