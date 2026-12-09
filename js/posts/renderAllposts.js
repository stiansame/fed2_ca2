import { createFeedCard } from "./postCard.js";
import { escapeHtml } from "../utility/sanitizer.js";

const GRID = "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4";

/**
 * Clears a posts container, sets the grid classes and marks it as no longer loading.
 *
 * @param {HTMLElement} container - The posts container.
 * @returns {void}
 */
function resetContainer(container) {
  container.innerHTML = "";
  container.removeAttribute("aria-busy");
  container.className = `postsContainer min-h-80 ${GRID}`;
}

/**
 * Replaces the content of a container with one card per post (see createFeedCard).
 * The feed and the profile page use the same cards in the same 1–3 column grid.
 *
 * @param {Array<object>} posts - Post objects from the Noroff API.
 * @param {HTMLElement} [container] - Element to render into; defaults to the first .postsContainer on the page.
 * @returns {void}
 */
export function renderPosts(
  posts,
  container = document.querySelector(".postsContainer"),
) {
  if (!container) {
    console.error("renderPosts: No container element provided or found.");
    return;
  }
  resetContainer(container);
  posts.forEach((post) => container.appendChild(createFeedCard(post)));
  if (window.feather) window.feather.replace();
}

/**
 * Shows six pulsing placeholder cards (two rows at 3 columns) while posts load, and marks the container as busy
 * with a visually hidden "Loading posts" status. renderPosts or renderPostsEmpty replaces them.
 *
 * @param {HTMLElement} container - The posts container.
 * @returns {void}
 */
export function renderPostsSkeleton(container) {
  resetContainer(container);
  container.setAttribute("aria-busy", "true");
  const card = `
    <div class="bg-white rounded-xl shadow-sm overflow-hidden animate-pulse motion-reduce:animate-none" aria-hidden="true">
      <div class="flex items-center gap-3 p-4">
        <div class="h-9 w-9 rounded-full bg-gray-200"></div>
        <div class="space-y-2"><div class="h-3 w-24 rounded bg-gray-200"></div><div class="h-2 w-16 rounded bg-gray-200"></div></div>
      </div>
      <div class="aspect-video bg-gray-200"></div>
      <div class="p-4 space-y-3">
        <div class="h-4 w-2/3 rounded bg-gray-200"></div>
        <div class="h-3 w-full rounded bg-gray-200"></div>
        <div class="h-3 w-5/6 rounded bg-gray-200"></div>
      </div>
      <div class="h-11 border-t"></div>
    </div>`;
  container.innerHTML = `<p class="sr-only" role="status">Loading posts</p>${card.repeat(6)}`;
}

/**
 * Shows an "empty" card when there are no posts to show. With a query it says nothing matched
 * and offers a Clear search button; a New Post button is shown when the page has the new-post modal.
 *
 * @param {HTMLElement} container - The posts container.
 * @param {object} [options={}] - Empty-state options.
 * @param {string} [options.query] - The active search or tag; shown escaped in the heading.
 * @param {Function} [options.onClear] - Called by the Clear search button (only shown with a query).
 * @returns {void}
 */
export function renderPostsEmpty(container, { query, onClear } = {}) {
  resetContainer(container);
  const newPostBtn = document.getElementById("newPostBtn");
  container.innerHTML = `
    <div class="col-span-full bg-white rounded-xl shadow-sm p-8 text-center">
      <i data-feather="inbox" class="h-10 w-10 mx-auto text-gray-500" aria-hidden="true"></i>
      <h2 class="mt-3 text-lg font-bold text-gray-900">
        ${query ? `No posts found for "${escapeHtml(query)}"` : "No posts yet"}
      </h2>
      <p class="mt-1 text-sm text-gray-600">
        ${query ? "Try another word or tag." : "When posts are published, they will show up here."}
      </p>
      <div class="mt-4 flex justify-center gap-3">
        ${newPostBtn ? `<button type="button" data-action="new-post" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800">New Post</button>` : ""}
        ${query && onClear ? `<button type="button" data-action="clear" class="px-4 py-2 rounded-lg text-blue-700 underline hover:bg-gray-100">Clear search</button>` : ""}
      </div>
    </div>`;
  container
    .querySelector('[data-action="new-post"]')
    ?.addEventListener("click", () => newPostBtn.click());
  container
    .querySelector('[data-action="clear"]')
    ?.addEventListener("click", onClear);
  if (window.feather) window.feather.replace();
}
