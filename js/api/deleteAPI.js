import { API_BASE } from "./apiEndpoints.js";
import { getFromLocalStorage } from "../user/localStorage.js";
import { socialKey } from "./apiKeys.js";

/**
 * Sends an authenticated DELETE request to the Noroff API.
 * On a 401 response the user is redirected to the login page.
 *
 * @param {string} endpoint - API path appended to API_BASE, e.g. "/social/posts/123".
 * @returns {Promise<void>} Resolves when the item has been deleted.
 * @throws {Error} If no access token is stored, or the response is not ok (message taken from the API error when available).
 */
export async function apiDelete(endpoint) {
  try {
    //construct full URL
    const url = new URL(API_BASE + endpoint);

    //check for/get accessToken from LocalStorage
    const token = getFromLocalStorage("accessToken");
    if (!token) {
      throw new Error("Authentication required but no token found");
    }
    //Define Headers
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      "x-noroff-api-key": socialKey,
    };

    //make delete request
    const response = await fetch(url, {
      method: "DELETE",
      headers,
    });

    //basic error handling
    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      const message =
        errorData?.errors?.[0]?.message ||
        errorData?.message ||
        `API request failed: ${response.status}`;
      if (response.status === 401) {
        window.location.href = "../../";
      }
      throw new Error(message);
    }
  } catch (error) {
    console.error("API Request Error:", error);
    throw error;
  }
}
