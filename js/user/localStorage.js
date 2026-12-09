/**
 * Saves a value to localStorage as JSON.
 *
 * @param {string} key - The localStorage key.
 * @param {*} value - Any JSON-serialisable value.
 * @returns {void}
 */
export function saveToLocalStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

/**
 * Reads a JSON value from localStorage.
 *
 * @param {string} key - The localStorage key.
 * @returns {*} The parsed value, or null if the key does not exist.
 */
export function getFromLocalStorage(key) {
  return JSON.parse(localStorage.getItem(key));
}
