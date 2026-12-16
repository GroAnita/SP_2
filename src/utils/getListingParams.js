/**
 * Reads the listing filters from the current URL.
 *
 * @returns {{
 *   query: string,
 *   tag: string,
 *   sort: string,
 *   sortOrder: string,
 *   active: boolean
 * }} Filters in the format `fetchListings` expects.
 */
export default function getListingParams() {
  const params = new URLSearchParams(window.location.search);

  return {
    query: params.get('q')?.trim() || '',
    tag: params.get('tag')?.trim() || '',
    sort: params.get('sort') || 'created',
    sortOrder: params.get('sortOrder') || 'desc',
    active: params.get('active') === 'true',
  };
}
