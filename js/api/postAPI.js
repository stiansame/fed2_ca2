import { API_BASE } from "./apiEndpoints.js";
import { getFromLocalStorage } from "../user/localStorage.js";
import { socialKey } from "./apiKeys.js";

/**
 * Sends an authenticated POST request with a JSON body to the Noroff API and returns the parsed JSON.
 * On a 401 response the user is redirected to the login page.
 *
 * @param {string} endpoint - API path appended to API_BASE, e.g. "/social/posts".
 * @param {object} [body={}] - Data sent as the JSON request body.
 * @returns {Promise<object>} The parsed response body (Noroff format: { data, meta }).
 * @throws {Error} If no access token is stored, or the response is not ok.
 */
export async function apiPost(endpoint, body = {}) {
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

    //make post request
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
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

    return await response.json();
  } catch (error) {
    console.error("API Request Error:", error);
    throw error;
  }
}
