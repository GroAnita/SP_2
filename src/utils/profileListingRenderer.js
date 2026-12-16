/**
 * Renders a list of listings into a container.
 *
 * Applies fade-out/fade-in animation during updates.
 *
 * @param {Object} options
 * @param {Array<Object>} options.listings - Array of listing objects.
 * @param {Function} options.cardComponent - Returns a DOM card element.
 * @param {HTMLElement} options.container - Element to render into.
 *
 * @returns {void}
 */
export default function renderListings({ listings, cardComponent, container }) {
  container.classList.add('opacity-0');

  setTimeout(() => {
    const cards = listings
      .filter((listing) => listing?.title)
      .map((listing) => cardComponent(listing));

    if (cards.length) {
      container.replaceChildren(...cards);
    } else {
      renderMessage(container, 'No listings found.');
    }
    container.classList.remove('opacity-0');
  }, 150);
}

/**
 * Replaces the container content with a text message.
 *
 * @param {HTMLElement} container - Element to render into.
 * @param {string} text - Message text.
 * @param {'status' | 'alert'} [role='status'] - ARIA role.
 *
 * @returns {void}
 */
export function renderMessage(container, text, role = 'status') {
  const message = document.createElement('p');
  message.setAttribute('role', role);
  message.className = 'text-text';
  message.textContent = text;
  container.replaceChildren(message);
}
