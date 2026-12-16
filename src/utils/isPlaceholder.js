/**
 * Checks whether a value is an unfilled placeholder token from varshitha.md.
 * Matches strings of the form "[PLACEHOLDER: ...]".
 *
 * @param {unknown} value
 * @returns {boolean}
 */
export function isPlaceholder(value) {
  if (typeof value !== 'string') {
    return true;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return true;
  }
  return /^\[PLACEHOLDER:\s*[^\]]+\]$/i.test(trimmed) || trimmed.includes('[PLACEHOLDER:');
}
