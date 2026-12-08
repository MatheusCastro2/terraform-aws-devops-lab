const root = document.documentElement;
const toggle = document.querySelector('.theme-toggle');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');

function currentTheme() {
  return root.dataset.mode || (systemTheme.matches ? 'dark' : 'light');
}

function updateThemeControl() {
  toggle.setAttribute('aria-pressed', String(currentTheme() === 'dark'));
}

toggle.addEventListener('click', () => {
  const mode = currentTheme() === 'dark' ? 'light' : 'dark';
  root.dataset.mode = mode;
  try {
    localStorage.setItem('portfolio-theme', mode);
  } catch {}
  updateThemeControl();
});

systemTheme.addEventListener('change', updateThemeControl);
updateThemeControl();
toggle.hidden = false;
