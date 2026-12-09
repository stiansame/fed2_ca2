import { deletePost } from "../posts/apiService.js";
import { getUrlParam } from "./urlHandler.js";
import { displayNotification } from "./displayUserNotifications.js";

/**
 * Wires up a modal: open buttons, close button, click on the backdrop and Escape close it.
 * Calling it again for the same modal replaces the listeners from the previous call.
 * The modal's .modal-content element is animated in and out with Tailwind classes.
 * If formId is given, a #deletePostBtn inside the modal deletes the post from the URL's ?id= after
 * confirmation and goes back a page 1.5 seconds after a successful delete; with onSubmit, the form submit calls onSubmit and
 * closes the modal 2 seconds later, or shows an error notification if it throws.
 *
 * @param {object} options - Modal setup options.
 * @param {string} options.openButtonSelector - "#id" for one button, or any CSS selector for several open buttons.
 * @param {string} options.modalId - ID of the modal element.
 * @param {string} options.closeButtonId - ID of the button that closes the modal.
 * @param {string} [options.formId] - ID of a form inside the modal; enables delete-post and submit handling.
 * @param {Function} [options.onSubmit] - Async function called on form submit; should throw on error.
 * @param {Function} [options.onOpen] - Called when the modal opens, with (triggerButton, modalElement).
 * @returns {void}
 *
 * @example
 * // Simple modal without form
 * createModal({
 *   openButtonSelector: "#openModalBtn",
 *   modalId: "modal",
 *   closeButtonId: "modalClose",
 * });
 */
export function createModal({
  openButtonSelector, // can be a selector string (class, attribute, or #id)
  modalId,
  closeButtonId,
  formId,
  onSubmit,
  onOpen,
}) {
  if (!openButtonSelector || typeof openButtonSelector !== "string") {
    console.warn("createModal: Missing or invalid openButtonSelector.");
    return;
  }

  let openButtons;

  // Support both ID (legacy) and selector use
  if (openButtonSelector.startsWith("#")) {
    const btn = document.getElementById(openButtonSelector.slice(1));
    openButtons = btn ? [btn] : [];
  } else {
    openButtons = Array.from(document.querySelectorAll(openButtonSelector));
  }

  const modal = document.getElementById(modalId);
  const modalContent = modal.querySelector(".modal-content");
  const closeButton = document.getElementById(closeButtonId);
  const form = formId ? document.getElementById(formId) : null;

  // The single-post page calls this again after every refresh: drop the previous call's listeners,
  // otherwise each submit runs once per call (stale post id -> "/posts/null/comment", and duplicate comments).
  modal._modalListeners?.abort();
  modal._modalListeners = new AbortController();
  const { signal } = modal._modalListeners;

  /*   if (!openButtons.length || !modal || !closeButton) {
    console.warn(
      `Modal setup failed: Check selectors -> ${openButtonSelector}, ${modalId}, ${closeButtonId}`
    );
    return;
  } */

  // Set ARIA attributes
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");

  function openModal(e) {
    modal.classList.remove("opacity-0", "pointer-events-none");
    modal.classList.add("opacity-100", "pointer-events-auto");
    modalContent.classList.remove("scale-95", "opacity-0");
    modalContent.classList.add("scale-100", "opacity-100");
    document.addEventListener("keydown", handleEscClose);
    // Optionally handle data attributes from the trigger button
    if (typeof onOpen === "function") {
      onOpen(e.currentTarget, modal);
    }
  }

  function closeModal() {
    modal.classList.remove("opacity-100", "pointer-events-auto");
    modal.classList.add("opacity-0", "pointer-events-none");
    modalContent.classList.remove("scale-100", "opacity-100");
    modalContent.classList.add("scale-95", "opacity-0");
    document.removeEventListener("keydown", handleEscClose);
  }

  function handleEscClose(e) {
    if (e.key === "Escape") {
      closeModal();
    }
  }

  openButtons.forEach((btn) =>
    btn.addEventListener("click", openModal, { signal }),
  );
  closeButton.addEventListener("click", closeModal, { signal });

  modal.addEventListener(
    "click",
    (e) => {
      if (e.target === modal) {
        closeModal();
      }
    },
    { signal },
  );

  //deletebutton listener
  modal.addEventListener(
    "click",
    async (e) => {
      if (form && e.target.matches("#deletePostBtn")) {
        const postId = getUrlParam("id");
        if (!confirm("Are you sure you want to delete this post?")) return;

        closeModal();
        try {
          await deletePost(postId);
          displayNotification("Post deleted", "warning");

          //Go back to previous page and reload
          sessionStorage.setItem("reloadOnBack", "true");
          setTimeout(() => {
            window.history.back();
          }, 1500);
        } catch (error) {
          displayNotification(
            error.message || "Could not delete post.",
            "error",
          );
        }
      }
    },
    { signal },
  );

  if (form && typeof onSubmit === "function") {
    form.addEventListener(
      "submit",
      async (e) => {
        e.preventDefault();
        const submitBtn = form.querySelector('[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;

        try {
          await onSubmit();

          // Wait 2 seconds, then close the modal and clear the message
          setTimeout(() => {
            closeModal();
          }, 2000);
        } catch (error) {
          displayNotification("Oh no! Something Happened! Try again", "error");
          console.error("Modal form submission failed:", error);
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      },
      { signal },
    );
  }
}
