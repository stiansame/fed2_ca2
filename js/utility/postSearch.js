import { apiGet } from "../api/getAPI.js";
import { renderPosts } from "../posts/renderAllposts.js";

/**
 * Searches posts as the user types: after a pause in typing it calls the Noroff search endpoint
 * and renders the results with renderPosts. An empty input calls onReset instead.
 *
 * @param {HTMLInputElement} inputElement - The search input.
 * @param {HTMLElement} resultsContainer - Where the results are rendered.
 * @param {object} [options={}] - Search options.
 * @param {number} [options.debounceMs=300] - Milliseconds to wait after the last keystroke.
 * @param {Function} [options.onReset] - Called when the input is empty; defaults to clearing the results.
 * @returns {void}
 */
export function setupInstantPostSearch(
  inputElement,
  resultsContainer,
  options = {},
) {
  const debounceMs = options.debounceMs || 300;
  const onReset =
    options.onReset ||
    (() => {
      resultsContainer.innerHTML = "";
    });
  let debounceTimeout = null;

  inputElement.addEventListener("input", () => {
    clearTimeout(debounceTimeout);
    debounceTimeout = setTimeout(async () => {
      const query = inputElement.value.trim();

      if (query === "") {
        onReset();
        return;
      }

      try {
        const json = await apiGet(
          `/social/posts/search?q=${encodeURIComponent(query)}`,
        );

        const posts = json.data || [];

        renderPosts(posts, resultsContainer, {
          containerLayout: "column",
          cardLayout: "responsive",
        });
      } catch (err) {
        resultsContainer.innerHTML = `<div class="text-red-600">Error loading results.</div>`;
        console.error("Error fetching or rendering search results:", err);
      }
    }, debounceMs);
  });
}
