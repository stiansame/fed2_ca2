import { escapeHtml } from "./sanitizer.js";

/**
 * Shows a floating box listing users (max 20, then "...and more") while the mouse is over an element.
 * Creates one shared #hoverInfoBox element in the body the first time it is used.
 *
 * @param {HTMLElement} targetElem - The element that shows the box on hover.
 * @param {Array<object>} usersArr - Users to list; each shown by name, or username.
 * @param {string} label - Heading shown in the box, e.g. "Followers".
 * @returns {void}
 */
export function attachHoverInfoBox(targetElem, usersArr, label) {
  let infoBox = document.getElementById("hoverInfoBox");
  if (!infoBox) {
    infoBox = document.createElement("div");
    infoBox.id = "hoverInfoBox";
    infoBox.className = [
      "hidden absolute z-[9999]",
      "min-w-[180px] max-w-xs",
      "bg-black/75 text-white",
      "border-2 border-blue-600",
      "rounded-lg shadow-2xl",
      "px-4 py-2",
      "transition-all duration-150",
      "backdrop-blur-sm",
      "text-xs",
    ].join(" ");
    document.body.appendChild(infoBox);
  }

  function showInfoBox(e) {
    // Limit to 20 names, then ellipsis
    const displayArr = usersArr ? usersArr.slice(0, 20) : [];
    const overflow = usersArr && usersArr.length > 20;
    const names = displayArr.length
      ? displayArr
          .map(
            (u) =>
              `<div class="truncate font-medium hover:text-blue-200 cursor-default">${escapeHtml(u.name || u.username || "Unknown")}</div>`,
          )
          .join("")
      : "<div class='text-gray-400 italic'>None found</div>";
    const more = overflow
      ? `<div class="text-gray-400 italic">...and more</div>`
      : "";
    const innerHtml = `<div class="font-bold text-blue-400 mb-1">${label}</div>${names}${more}<div id="hoverInfoBoxPointer" class="absolute left-1/2 -top-2.5 -translate-x-1/2 w-4 h-4 z-[-1]"></div>`;

    infoBox.innerHTML = innerHtml;

    // Tooltip position
    const rect = targetElem.getBoundingClientRect();
    let left = e.clientX - 110;
    const maxLeft = window.innerWidth - 230;
    if (left > maxLeft) left = maxLeft;
    if (left < 10) left = 10;
    infoBox.style.left = `${left}px`;
    infoBox.style.top = `${rect.bottom + window.scrollY + 10}px`;
    infoBox.classList.remove("hidden");
    infoBox.style.opacity = 1;
  }

  function hideInfoBox() {
    infoBox.classList.add("hidden");
    infoBox.style.opacity = 0;
  }

  targetElem.addEventListener("mouseenter", showInfoBox);
  targetElem.addEventListener("mousemove", showInfoBox);
  targetElem.addEventListener("mouseleave", hideInfoBox);
}
