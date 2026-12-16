/**
 * Finds the bid with the highest amount.
 *
 * @param {Array<Object>} [bids=[]] - Array of bid objects.
 * @returns {Object|null} The highest bid, or null if there are no bids.
 */
export default function getHighestBidder(bids = []) {
  if (!bids.length) return null;
  return bids.reduce((max, b) => (b.amount > max.amount ? b : max));
}

/**
 * Finds the highest bid amount.
 *
 * @param {Array<Object>} [bids=[]] - Array of bid objects.
 * @returns {number} The highest amount, or 0 if there are no bids.
 */
export function getHighestBidAmount(bids = []) {
  return getHighestBidder(bids)?.amount ?? 0;
}
