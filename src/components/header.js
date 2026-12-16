import logInModal from './logInModal.js';
import { getAuthState } from '../state/authState.js';
import { fetchMyProfile } from '../services/profileService.js';
import hamburgerMenu from './hamburgerMenu.js';
import { toggleTheme } from '../utils/theme.js';

/**
 * Creates the main application header.
 *
 * Includes:
 * - Logo and title
 * - Search input with SPA navigation
 * - Dark mode toggle
 * - User profile (avatar, username, credits)
 * - Hamburger menu (mobile)
 *
 * Behavior:
 * - If user is logged in  shows profile + credits
 * - If not logged in  shows guest state and login modal on interaction
 * - Listens for:
 *   - "credits:updated"  refresh user credits
 *   - search input "Enter"  navigates to listings with query
 *
 * Side effects:
 * - Reads auth state from localStorage
 * - Fetches profile data for credits
 * - Updates DOM dynamically
 *
 * @function Header
 *
 * @returns {HTMLElement} Fully constructed header element
 *
 * @example
 * import Header from './components/header.js';
 * document.getElementById('header').appendChild(Header());
 */
export default function Header() {
  const user = getAuthState();
  const base = import.meta.env.BASE_URL;
  const fallback = `${import.meta.env.BASE_URL}images/lemonmascot-1.png`;
  const header = document.createElement('header');
  header.className =
    ' fixed top-0 left-0 w-full z-50 flex flex-col justify-between items-center';

  const topHeader = document.createElement('div');
  topHeader.className =
    'bg-header p-4 flex flex-col md:flex-row justify-between items-center w-full';

  const imgContainer = document.createElement('div');
  imgContainer.className = 'flex items-center';
  const title = document.createElement('h1');
  title.className = 'text-primary text-4xl font-bold font-poppins';
  title.textContent = 'LemonBids';
  const logo = document.createElement('img');
  logo.src = `${import.meta.env.BASE_URL}images/lemonmascot-1.png`;
  logo.alt = 'LemonBids Logo';
  logo.className = 'w-14 h-14 mr-2';

  const searchInputLabel = document.createElement('label');
  searchInputLabel.className = 'sr-only';
  searchInputLabel.htmlFor = 'header-search';
  searchInputLabel.textContent = 'Search listings';

  const searchInput = document.createElement('input');
  searchInput.type = 'text';
  searchInput.placeholder = 'Search listings...';
  searchInput.className = 'input hidden md:block md:w-[600px] ';
  searchInput.id = 'header-search';

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const query = searchInput.value.trim();
      if (!query) return;
      const base = import.meta.env.BASE_URL || '';
      history.pushState(
        {},
        '',
        `${base}listings?q=${encodeURIComponent(query)}`
      );
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  });

  const nav = document.createElement('nav');

  /** Dark mode toggle section*/
  const toggleWrapper = document.createElement('div');
  toggleWrapper.className = 'relative group flex items-center';

  const tooltip = document.createElement('span');
  tooltip.textContent = 'Mode';
  tooltip.className =
    'absolute top-[30px] left-1/2 -translate-x-1/2 bg-primary text-black text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity';

  const toggleButton = document.createElement('button');
  toggleButton.type = 'button';
  toggleButton.setAttribute('aria-label', 'Toggle dark mode');
  toggleButton.className =
    'text-xl text-primary mr-4 transition-transform duration-500 ease-in-out hover:scale-110 cursor-pointer mr-4 items-center justify-center';

  // CSS shows the icon that matches the theme, also when the OS changes it
  toggleButton.innerHTML = `
    <span class="dark:hidden"><i class="fa-solid fa-moon fa-fw" aria-hidden="true"></i></span>
    <span class="hidden dark:inline"><i class="fa-regular fa-sun fa-fw" aria-hidden="true"></i></span>
  `;

  toggleButton.addEventListener('click', () => {
    // Animate spin on toggle
    toggleButton.classList.add('rotate-180');

    setTimeout(() => {
      toggleTheme();
      toggleButton.classList.remove('rotate-180');
    }, 200);
  });

  const profileContainer = document.createElement('div');
  profileContainer.className = 'flex items-center gap-4';

  const userName = document.createElement('a');
  userName.className = 'text-sm text-primary font-semibold cursor-pointer';
  userName.textContent = user?.name || 'Guest';
  userName.href = '/profile';
  userName.dataset.link = '';

  const coins = document.createElement('div');
  coins.className =
    'bg-header text-primary px-3 py-1 border-2 border-primary rounded-full font-bold text-sm';
  coins.textContent = '...';
  if (user) {
    fetchMyProfile()
      .then((profile) => {
        coins.textContent = `${profile.credits} Coins`;
      })
      .catch(() => {
        coins.textContent = `${user.credits || 0} Coins`;
      });
  } else {
    coins.style.display = 'none';
  }

  const avatarLink = document.createElement('a');
  avatarLink.href = '/profile';
  avatarLink.dataset.link = '';
  avatarLink.addEventListener('click', (e) => {
    if (!user) {
      e.preventDefault();
      logInModal();
    }
  });

  const avatar = document.createElement('img');
  avatar.src = user?.avatar?.url || fallback;
  avatar.alt = 'User Avatar';
  avatar.className = 'w-8 h-8 rounded-full object-cover';

  const hamburger = document.createElement('button');
  hamburger.type = 'button';
  hamburger.className = 'text-2xl text-primary';
  hamburger.setAttribute('aria-label', 'Open navigation menu');
  hamburger.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  hamburger.addEventListener('click', () => {
    hamburgerMenu();
  });

  toggleWrapper.appendChild(tooltip);
  toggleWrapper.appendChild(toggleButton);
  profileContainer.appendChild(avatarLink);
  avatarLink.appendChild(avatar);
  profileContainer.appendChild(toggleWrapper);

  imgContainer.appendChild(logo);
  topHeader.appendChild(imgContainer);
  topHeader.appendChild(searchInputLabel);
  topHeader.appendChild(searchInput);

  profileContainer.appendChild(coins);

  profileContainer.appendChild(hamburger);
  imgContainer.appendChild(title);

  topHeader.appendChild(profileContainer);
  topHeader.appendChild(nav);
  header.appendChild(topHeader);

  document.addEventListener('credits:updated', async () => {
    const profile = await fetchMyProfile();
    coins.textContent = `${profile.credits} Coins`;
  });

  return header;
}
