const THEME_STORAGE_KEY = 'mode';
const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');

/**
 * Adds or removes the `dark` class on the root element.
 *
 * @param {boolean} isDark - Whether dark mode should be active.
 * @returns {void}
 */
function applyTheme(isDark) {
  document.documentElement.classList.toggle('dark', isDark);
}

/**
 * Sets the initial theme and follows OS theme changes.
 *
 * A theme the user picked with the toggle always wins over the OS setting.
 *
 * @returns {void}
 */
export function initTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  applyTheme(savedTheme ? savedTheme === 'dark' : darkModeQuery.matches);

  darkModeQuery.addEventListener('change', (e) => {
    if (localStorage.getItem(THEME_STORAGE_KEY)) return;
    applyTheme(e.matches);
  });
}

/**
 * Switches between light and dark mode and saves the choice.
 *
 * @returns {void}
 */
export function toggleTheme() {
  const isDark = !document.documentElement.classList.contains('dark');
  applyTheme(isDark);
  localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
}
