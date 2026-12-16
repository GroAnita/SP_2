import OwnListingCard from './ownListingCard.js';
import MyBidsCard from './myBidsCard.js';
import CreateNewListing from './createNewListing.js';
import { fetchOwnListings } from '../services/fetchOwnListings.js';
import { fetchMyBidsListings } from '../services/fetchMyBidsListings.js';
import deletesListingsHandler from '../utils/deletesListingsHandler.js';
import renderListings, {
  renderMessage,
} from '../utils/profileListingRenderer.js';

const TABS = {
  listings: {
    label: 'My Listings',
    fetch: fetchOwnListings,
    card: OwnListingCard,
  },
  bids: {
    label: 'My Bids',
    fetch: fetchMyBidsListings,
    card: MyBidsCard,
  },
};

/**
 * Reads the selected tab from the URL (?tab=listings | bids).
 *
 * @returns {'listings' | 'bids'} Tab name, "listings" by default.
 */
function getTabFromUrl() {
  const tab = new URLSearchParams(window.location.search).get('tab');
  return tab === 'bids' ? 'bids' : 'listings';
}

/**
 * Creates the profile tabs and the listings shown below them.
 *
 * Listings are cached per tab, and fetched again when they change.
 *
 * @returns {HTMLElement} Tab buttons and listings.
 */
export default function ProfileTabs() {
  const wrapper = document.createElement('div');
  const cache = {};
  let activeTab = getTabFromUrl();

  const buttonContainer = document.createElement('div');
  buttonContainer.className = 'flex justify-center mb-4 gap-4';

  const newListingButton = createButton('+ Create New Listing', () =>
    CreateNewListing()
  );
  newListingButton.classList.add('bg-secondary');
  buttonContainer.appendChild(newListingButton);

  const tabButtons = {};
  Object.entries(TABS).forEach(([name, { label }]) => {
    tabButtons[name] = createButton(label, () => {
      const base = import.meta.env.BASE_URL || '/';
      history.pushState({}, '', `${base}profile?tab=${name}`);
      showTab(name);
    });
    buttonContainer.appendChild(tabButtons[name]);
  });

  const listingSection = document.createElement('section');
  listingSection.className = 'profile-listings';

  wrapper.append(buttonContainer, listingSection);

  async function showTab(name) {
    activeTab = name;
    Object.entries(tabButtons).forEach(([tabName, button]) => {
      const isActive = tabName === name;
      button.setAttribute('aria-pressed', String(isActive));
      button.classList.toggle('bg-primary', isActive);
      button.classList.toggle('bg-secondary', !isActive);
    });

    try {
      if (!cache[name]) {
        renderMessage(listingSection, 'Loading...');
        cache[name] = await TABS[name].fetch();
      }
      // The user may have switched tab while the request was running
      if (activeTab !== name) return;
      renderListings({
        listings: cache[name],
        cardComponent: TABS[name].card,
        container: listingSection,
      });
    } catch (error) {
      console.error(`Error loading ${name}:`, error);
      if (activeTab !== name) return;
      renderMessage(listingSection, error.message, 'alert');
    }
  }

  /**
   * Clears a tab's cache on an event, and reloads the tab if it is open.
   *
   * @param {string} eventName - Event to listen for.
   * @param {'listings' | 'bids'} name - Tab to refresh.
   * @returns {void}
   */
  function refreshOn(eventName, name) {
    document.addEventListener(eventName, function handleChange() {
      // Stop listening once the user has left the profile page
      if (!wrapper.isConnected) {
        document.removeEventListener(eventName, handleChange);
        return;
      }
      delete cache[name];
      if (activeTab === name) showTab(name);
    });
  }

  refreshOn('bid:placed', 'bids');
  refreshOn('listing:created', 'listings');
  refreshOn('listing:updated', 'listings');
  refreshOn('listingDeleted', 'listings');
  document.addEventListener('listingDeleted', deletesListingsHandler);

  showTab(activeTab);
  return wrapper;
}

function createButton(label, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn-primary mb-4';
  button.textContent = label;
  button.addEventListener('click', onClick);
  return button;
}
