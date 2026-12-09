import { API_BASE } from "./apiEndpoints.js";
import { getFromLocalStorage } from "../user/localStorage.js";
import { socialKey } from "./apiKeys.js";

/**
 * Sends an authenticated PUT request to the Noroff API and returns the parsed JSON.
 * The body is only sent when one is given. On a 401 response the user is redirected to the login page.
 *
 * @param {string} endpoint - API path appended to API_BASE, e.g. "/social/posts/123".
 * @param {object} [body] - Optional data sent as the JSON request body.
 * @returns {Promise<object|null>} The parsed response body, or null if the response has no JSON body.
 * @throws {Error} If no access token is stored, or the response is not ok.
 */
export async function apiPut(endpoint, body) {
  try {
    const url = new URL(API_BASE + endpoint);

    const token = getFromLocalStorage("accessToken");
    if (!token) {
      throw new Error("Authentication required but no token found");
    }

    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      "x-noroff-api-key": socialKey,
    };

    // Build the fetch options
    const options = {
      method: "PUT",
      headers,
    };

    // Only add body if explicitly provided AND not undefined/null
    if (body !== undefined && body !== null) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);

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

    // Some endpoints may return no body
    try {
      return await response.json();
    } catch {
      return null;
    }
  } catch (error) {
    console.error("API Request Error:", error);
    throw error;
  }
}
