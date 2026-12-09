/**
 * Shows a "back to top" button once the page is scrolled past a distance, and scrolls smoothly
 * to the top when it is clicked. Logs a warning if the button is not found.
 *
 * @param {object} [options={}] - Button options.
 * @param {number} [options.scrollDistance=300] - Pixels scrolled before the button appears.
 * @param {string} [options.buttonId="scrollToTopBtn"] - ID of the button element.
 * @returns {void}
 */
export function initScrollToTopButton({
  scrollDistance = 300,
  buttonId = "scrollToTopBtn",
} = {}) {
  const scrollBtn = document.getElementById(buttonId);

  if (!scrollBtn) {
    console.warn(`Button with id "${buttonId}" not found.`);
    return;
  }

  // Show button after scrolling down `scrollDistance` px
  window.addEventListener("scroll", () => {
    if (window.scrollY > scrollDistance) {
      scrollBtn.classList.remove("opacity-0", "pointer-events-none");
      scrollBtn.classList.add("opacity-100");
    } else {
      scrollBtn.classList.add("opacity-0", "pointer-events-none");
      scrollBtn.classList.remove("opacity-100");
    }
  });

  // Smooth scroll to top
  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Refresh Feather icons (optional if using feather)
  if (window.feather) window.feather.replace();
}
