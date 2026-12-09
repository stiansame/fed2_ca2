/**
 * Shows the character count of a textarea in a counter element, and keeps it updated as the user types.
 * Does nothing if either element is missing.
 *
 * @param {string} textareaId - ID of the textarea.
 * @param {string} counterId - ID of the element that shows the count.
 * @returns {void}
 */
export function updateCount(textareaId, counterId) {
  const textarea = document.getElementById(textareaId);
  const counter = document.getElementById(counterId);

  if (!textarea || !counter) return;

  counter.textContent = textarea.value.length;

  textarea.addEventListener("input", () => {
    counter.textContent = textarea.value.length;
  });
}
