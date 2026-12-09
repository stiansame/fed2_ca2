/**
 * Escapes &, <, >, " and ' so a value can be put safely into HTML text or a quoted attribute.
 *
 * @param {*} value - The value to escape; null and undefined become an empty string.
 * @returns {string} The escaped text.
 */
export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
