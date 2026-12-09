import { displayNotification } from "./displayUserNotifications.js";
import { createLikeButtonHandler } from "./handlers/likeHandlers.js";
import { deleteComment } from "../posts/apiService.js";
import { refreshAll } from "../utility/handlers/refreshAll.js";
import { getFromLocalStorage } from "../user/localStorage.js";

/**
 * Attaches listeners to a post card's buttons: the like button toggles the like via the API,
 * and the comment and edit buttons show an info notification.
 *
 * @param {HTMLElement} card - The root element of the post card.
 * @param {string|number} postId - The ID of the post.
 * @returns {void}
 */
export function addPostEventListeners(card, postId) {
  const likeBtn = card.querySelector("#postLikeBtn");
  if (likeBtn) {
    // Use the new handler that works with server-side data
    likeBtn.addEventListener("click", createLikeButtonHandler(card, postId));
  }

  const commentBtn = card.querySelector("#postCommentBtn");
  if (commentBtn) {
    commentBtn.addEventListener("click", () => {
      displayNotification("Comment mode activated", "info");
    });
  }

  const editBtn = card.querySelector("#editPostBtn");
  if (editBtn) {
    editBtn.addEventListener("click", () => {
      displayNotification("Edit mode activated", "info");
    });
  }
}

/**
 * Adds click listeners that show a success notification to the update, comment, reply and new-post
 * buttons found inside a modal.
 *
 * @param {HTMLElement} modal - The modal element to search for buttons.
 * @returns {void}
 */
export function modalSubmitEventListener(modal) {
  const updatePostBtn = modal.querySelector("#updatePostBtn");
  if (updatePostBtn) {
    updatePostBtn.addEventListener("click", () => {
      displayNotification("Post updated", "success");
    });
  }

  const commentReplyBtn = modal.querySelector("#comment-reply-btn");
  if (commentReplyBtn) {
    commentReplyBtn.addEventListener("click", () => {
      displayNotification("You replied to this comment", "success");
    });
  }

  const commentBtn = modal.querySelector("#comment-btn");
  if (commentBtn) {
    commentBtn.addEventListener("click", () => {
      displayNotification("You commented this post", "success");
    });
  }

  const submitPostBtn = modal.querySelector("#submitPostBtn");
  if (submitPostBtn) {
    submitPostBtn.addEventListener("click", () => {
      displayNotification("You posted a new Post 🥳", "success");
    });
  }
}

/**
 * Adds listeners to the comment buttons in a container: reply shows an info notification;
 * delete asks for confirmation, deletes the comment, shows a notification and re-renders the post
 * (or shows an error notification if the delete fails).
 *
 * @param {HTMLElement} container - Element containing the rendered comments.
 * @returns {void}
 */
export function addCommentEventListeners(container) {
  // Reply buttons
  container.querySelectorAll(".reply-comment-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      displayNotification("Reply mode activated", "info");
    });
  });

  // Delete buttons
  container.querySelectorAll(".delete-comment-btn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const postId = e.currentTarget.dataset.postId;
      const commentId = e.currentTarget.dataset.commentId;
      if (!confirm("Are you sure you want to delete this comment?")) return;

      try {
        await deleteComment(postId, commentId);
        displayNotification("Comment deleted", "warning");

        // reload Post
        await refreshAll(postId, getFromLocalStorage("profile")?.name);
      } catch (error) {
        displayNotification(
          error.message || "Could not delete comment.",
          "error",
        );
      }
    });
  });
}

/**
 * Shows an info notification when the "new post" button (#newPostBtn) is clicked, if it exists.
 *
 * @returns {void}
 */
export function addNewPostListener() {
  const newPostBtn = document.getElementById("newPostBtn");
  if (newPostBtn) {
    newPostBtn.addEventListener("click", () => {
      displayNotification("Create new mode activated", "info");
    });
  }
}

/**
 * Shows an info notification when the "edit profile" button (#editProfileBtn) is clicked, if it exists.
 *
 * @returns {void}
 */
export function editProfileButtonListener() {
  const editProfileBtn = document.getElementById("editProfileBtn");
  if (editProfileBtn) {
    editProfileBtn.addEventListener("click", () => {
      displayNotification("Edit mode activated", "info");
    });
  }
}
