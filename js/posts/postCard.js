import { truncateTextAtWordBoundary } from "../utility/textTruncater.js";
import { formatTimeAgo } from "../utility/dateFormatter.js";
import { isReacted } from "../utility/handlers/postHandlers.js";
import { createLikeButtonHandler } from "../utility/handlers/likeHandlers.js";
import { escapeHtml } from "../utility/sanitizer.js";

const FALLBACK_IMAGE = "/api/images/posts/fallback.jpg";
const FALLBACK_AVATAR = "/api/images/profile/default_profile.jpg";

/**
 * Builds one post card, used by both the feed and the profile page: author row, 16:9 image,
 * title, shortened body, tag links and an action bar with a like button wired to the API.
 * Clicking the card (outside buttons and links) opens the single-post page.
 *
 * @param {object} post - Post object from the Noroff API (with author, reactions and _count).
 * @returns {HTMLElement} The card element, ready to append.
 */
export function createFeedCard(post) {
  const url = `/post/single.html?id=${encodeURIComponent(post.id)}`;
  const card = document.createElement("article");
  card.className =
    "card group flex flex-col bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer transition duration-300 hover:shadow-lg hover:scale-[1.02] hover:rotate-1 motion-reduce:transition-none motion-reduce:hover:transform-none";

  const tags = (post.tags || [])
    .filter(Boolean)
    .map(
      (tag) =>
        `<a href="/feed/index.html?tag=${encodeURIComponent(tag)}" class="px-2.5 py-0.5 bg-blue-100 text-blue-900 text-xs rounded-full hover:bg-blue-200 transition-colors">#${escapeHtml(tag)}</a>`,
    )
    .join("");

  card.innerHTML = `
    <div class="flex items-center gap-3 p-4">
      <img src="${escapeHtml(post.author?.avatar?.url || FALLBACK_AVATAR)}" alt="" class="h-9 w-9 rounded-full object-cover ring-2 ring-blue-700">
      <div class="min-w-0">
        <p class="text-sm font-semibold text-gray-900 truncate">${escapeHtml(post.author?.name || "Unknown")}</p>
        <p class="text-xs text-gray-600">${post.created ? formatTimeAgo(post.created) : "Unknown date"}</p>
      </div>
    </div>
    <div class="aspect-video overflow-hidden">
      <img src="${escapeHtml(post.media?.url || FALLBACK_IMAGE)}" alt="${escapeHtml(post.media?.alt || post.title || "")}" loading="lazy"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:transform-none">
    </div>
    <div class="flex flex-col gap-2 p-4 grow">
      <h2 class="text-lg font-bold text-gray-900"><a href="${url}" class="hover:underline">${escapeHtml(post.title || "Untitled")}</a></h2>
      <p class="text-sm text-gray-700">${truncateTextAtWordBoundary(post.body, 100) || "Post has no text..."}</p>
      ${tags ? `<div class="flex flex-wrap gap-2 mt-auto pt-2">${tags}</div>` : ""}
    </div>
    <div class="flex justify-between items-center px-2 py-2 border-t">
      <div class="flex items-center gap-1">
        <button id="postLikeBtn" type="button" class="like-btn flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-gray-600 hover:bg-gray-100">
          <i data-feather="heart" class="h-4 w-4" aria-hidden="true"></i>
          <span class="sr-only">Like post. Likes:</span>
          <span class="like-count">${post._count?.reactions ?? 0}</span>
        </button>
        <span class="flex items-center gap-1.5 px-2.5 py-1.5 text-gray-600">
          <i data-feather="message-circle" class="h-4 w-4" aria-hidden="true"></i>
          <span class="sr-only">Comments:</span>
          ${post._count?.comments ?? 0}
        </span>
      </div>
      <div class="flex items-center gap-1">
        <button type="button" class="px-2.5 py-1.5 rounded-lg text-gray-600 hover:bg-gray-100" aria-label="Share post">
          <i data-feather="share-2" class="h-4 w-4" aria-hidden="true"></i>
        </button>
        <button type="button" class="px-2.5 py-1.5 rounded-lg text-gray-600 hover:bg-gray-100" aria-label="Bookmark post">
          <i data-feather="bookmark" class="h-4 w-4" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  `;

  isReacted(card, post);

  card.querySelector("#postLikeBtn").addEventListener("click", (e) => {
    e.stopPropagation(); // keep the card click from navigating
    createLikeButtonHandler(card, post.id)();
  });

  card.addEventListener("click", (e) => {
    if (e.target.closest("button, a")) return;
    window.location.href = url;
  });

  return card;
}
