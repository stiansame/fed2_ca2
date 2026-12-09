import { apiPut } from "../../api/putAPI.js";

/**
 * Checks whether a user is among a profile's followers.
 *
 * @param {string} name - Name of the user to look for (usually the logged-in user).
 * @param {Array<object>} followers - The profile's followers, each with a name.
 * @returns {boolean} True if a follower has that name.
 */
export function followState(name, followers) {
  return followers.some((f) => f.name === name);
}

/**
 * Sets up a follow/unfollow button for a profile. Hides it on the user's own profile.
 * The button shows "Follow" or "Following" ("Unfollow" on hover); a click sends the follow or
 * unfollow request, updates the button and then calls onFollowChange. Calling it again on the same
 * button replaces the previous handlers. Does nothing if the button is not found.
 *
 * @param {object} params - Setup options.
 * @param {string} params.btnId - ID of the button element.
 * @param {string} params.profileName - Name of the profile to follow or unfollow.
 * @param {string} params.userName - Name of the logged-in user.
 * @param {Array<object>} params.followersArray - The profile's current followers.
 * @param {Function} [params.onFollowChange] - Async function called after a successful follow/unfollow.
 * @param {{follow: string, unfollow: string}} [params.endpoints] - API paths; default to the Noroff follow/unfollow endpoints for profileName.
 * @returns {Promise<void>} Resolves when the button is set up.
 */
export async function setupFollowButton({
  btnId,
  profileName,
  userName,
  followersArray,
  onFollowChange,
  endpoints = {
    follow: `/social/profiles/${profileName}/follow`,
    unfollow: `/social/profiles/${profileName}/unfollow`,
  },
}) {
  const followBtn = document.getElementById(btnId);

  if (!followBtn) return;

  let following = followState(userName, followersArray);

  function setBtnFollow() {
    followBtn.className =
      "w-28 bg-white hover:bg-blue-50 border border-blue-700 text-blue-700 rounded-md flex items-center gap-1 px-3 py-1 transition-colors duration-200";
    followBtn.innerHTML = `<i data-feather="user-plus" class="h-4 w-4"></i><span>Follow</span>`;
    if (window.feather) feather.replace();
  }

  function setBtnFollowing() {
    followBtn.className =
      "w-28 bg-blue-50 hover:bg-red-50 border border-blue-700 text-blue-700 rounded-md flex items-center gap-1 px-3 py-1 transition-colors duration-200";
    followBtn.innerHTML = `<i data-feather="user-check" class="h-4 w-4"></i><span>Following</span>`;
    if (window.feather) feather.replace();
  }

  function setBtnUnfollow() {
    followBtn.className =
      "w-28 bg-red-50 border border-blue-700 text-blue-700 rounded-md flex items-center gap-1 px-3 py-1 transition-colors duration-200";
    followBtn.innerHTML = `<i data-feather="user-minus" class="h-4 w-4"></i><span>Unfollow</span>`;
    if (window.feather) feather.replace();
  }

  function setLoading() {
    followBtn.disabled = true;
    followBtn.innerHTML = `<span>Please wait...</span>`;
  }

  function renderState() {
    if (following) {
      setBtnFollowing();
    } else {
      setBtnFollow();
    }
  }

  // Initial render
  renderState();

  // remove follow button for own profile
  if (userName === profileName) {
    followBtn.classList.add("hidden");
  } else {
    followBtn.classList.remove("hidden");
  }

  // on* properties, not addEventListener: this runs again after every follow, and each call must replace the old handlers.
  // Hover events for "Following" -> "Unfollow"
  followBtn.onmouseenter = () => {
    if (following) setBtnUnfollow();
  };
  followBtn.onmouseleave = () => {
    if (following) setBtnFollowing();
  };

  // Click toggles follow/unfollow
  followBtn.onclick = async () => {
    setLoading();
    const action = following ? "unfollow" : "follow";
    const url = endpoints[action];

    try {
      await apiPut(url);
      following = !following;
      renderState();

      if (onFollowChange) {
        await onFollowChange();
      }
    } catch (error) {
      console.error("Something went wrong", error);
      renderState();
    }
    followBtn.disabled = false;
  };
}
