import Breadcrumbs from '../components/breadcrumbs.js';
import ProfileInfo from '../components/profileInfo.js';
import ProfileTabs from '../components/profileTabs.js';
import { getAuthState } from '../state/authState.js';

/**
 * Creates the Profile page view.
 *
 * Only puts the page together. The parts live in:
 * - ProfileInfo: avatar, user details and bio
 * - ProfileTabs: "My Listings" and "My Bids"
 *
 * @function Profile
 *
 * @returns {Promise<HTMLElement>} Fully rendered profile page container
 *
 * @example
 * const view = await Profile();
 * document.getElementById('app').appendChild(view);
 */
export default async function Profile() {
  const container = document.createElement('main');
  container.className = 'w-full mx-auto p-4';
  container.setAttribute('aria-labelledby', 'profile-heading');

  const breadcrumbs = Breadcrumbs([
    { label: 'Home', path: '/' },
    { label: 'Profile' },
  ]);

  const pageTitle = document.createElement('h1');
  pageTitle.className = 'text-3xl text-text font-poppins font-bold mb-4';
  pageTitle.textContent = 'My Profile';
  pageTitle.id = 'profile-heading';

  const divider = document.createElement('hr');
  divider.className = 'my-4 border-text';

  container.append(
    breadcrumbs,
    pageTitle,
    ProfileInfo(getAuthState()),
    divider,
    ProfileTabs()
  );

  return container;
}
