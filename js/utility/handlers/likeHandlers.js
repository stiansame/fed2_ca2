import { apiPut } from "../../api/putAPI.js";
import { fetchCurrentUser } from "../../user/userChecks.js";
import { findHeartIcon, updateHeartIcon } from "./findReactions.js";

/**
 * Creates a click handler that toggles the logged-in user's ❤️ reaction on a post via the API,
 * then updates the card's heart icon and like count from the response. Errors are logged, not thrown.
 *
 * @param {HTMLElement} card - The post card element.
 * @param {string|number} postId - The ID of the post.
 * @returns {function(): Promise<void>} The async click handler.
 */
export function createLikeButtonHandler(card, postId) {
  return async () => {
    try {
      // Find icon element
      const iconElement = findHeartIcon(card);
      if (!iconElement) {
        console.error("Icon element not found!");
        return;
      }

      // Get current user's name
      const { name: username } = await fetchCurrentUser();

      // Always use /react/{reaction}
      const reaction = "❤️";
      const toggleUrl = `/social/posts/${postId}/react/${reaction}`;

      // API toggles the reaction for you
      const response = await apiPut(toggleUrl, {});

      // Fetch the updated post data after the toggle
      const updatedPost = response.data;

      // Recalculate total reactions
      const totalReactions =
        updatedPost.reactions?.reduce((sum, r) => sum + r.count, 0) || 0;

      // Get the updated list of reactors
      const updatedReactors =
        updatedPost.reactions?.flatMap((r) => r.reactors) || [];
      const updatedReacted = updatedReactors.includes(username);

      // Update the heart icon based on the new reaction status
      updateHeartIcon(iconElement, updatedReacted);

      // Update the like count display
      const countElement = card.querySelector(".like-count");
      if (countElement) {
        countElement.textContent = totalReactions;
      }
    } catch (error) {
      console.error("Error fetching post reaction data:", error);
    }
  };
}
