import './styles/input.css';
import router from './router/router.js';
import navigate from './utils/navigate.js';
import { initTheme } from './utils/theme.js';

/**
 * Entry point for the LemonBids application.
 *
 * Responsibilities:
 * - Loads global styles
 * - Initializes dark mode preference
 * - Handles SPA navigation
 * - Re-renders UI on auth state changes
 * - Initializes the router on page load
 * - Handles browser back/forward navigation
 *
 * Features:
 * - Uses History API navigation
 * - Supports `data-link` SPA links
 * - Follows the saved or system theme, also while the app is open
 * - Responds to custom `auth:changed` events
 *
 * Events handled:
 * - click
 * - auth:changed
 * - DOMContentLoaded
 * - popstate
 *
 * @module main
 */

initTheme();

/**
 * Handles SPA navigation using `data-link`.
 *
 * Only listens inside the header and the page content. Modals handle
 * their own links. Pressing Enter on a link also fires a click event,
 * so this covers keyboard users too.
 *
 * @param {MouseEvent} e - Click event.
 * @returns {void}
 */
function handleLinkClick(e) {
  // Skip links whose own handler has already dealt with the click
  if (e.defaultPrevented) return;
  const link = e.target.closest('a[data-link]');
  if (!link) return;
  e.preventDefault();
  navigate(link.getAttribute('href'));
}

['header', 'app'].forEach((id) => {
  document.getElementById(id).addEventListener('click', handleLinkClick);
});

/**
 * Re-render application when authentication changes.
 *
 * Triggered after:
 * - Login
 * - Logout
 * - Registration
 */
document.addEventListener('auth:changed', () => {
  router();
});

/**
 * Initialize router when DOM is ready.
 */
window.addEventListener('DOMContentLoaded', router);
/**
 * Handle browser back/forward navigation.
 */
window.addEventListener('popstate', router);
