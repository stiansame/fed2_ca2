import { escapeHtml } from "./sanitizer.js";

/**
 * Shortens text to at most maxLength characters, cut at the last space, and adds
 * "..." plus an HTML hint to click the post. The text is HTML-escaped, so the result is safe for innerHTML.
 *
 * @param {string} text - The text to shorten.
 * @param {number} [maxLength=100] - Maximum number of characters to keep.
 * @returns {string} HTML: the escaped (possibly shortened) text, or an empty string if text is empty.
 */
export function truncateTextAtWordBoundary(text, maxLength = 100) {
  if (!text) return "";
  if (text.length <= maxLength) return escapeHtml(text);

  const truncated = text.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(" ");
  const cleanText = truncated.slice(0, lastSpace);

  return `${escapeHtml(cleanText)}...<br><em>[Click post to read more👀]</em>`;
}
