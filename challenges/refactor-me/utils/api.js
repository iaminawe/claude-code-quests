/**
 * API utilities for data fetching.
 *
 * The main function here is getData which retrieves user information.
 */

const BASE_URL = 'https://api.example.com';

/**
 * getData - Fetches user data from the API.
 *
 * @param {string} userId - The user's ID
 * @returns {Promise<Object>} The user data
 */
export async function getData(userId) {
  const response = await fetch(`${BASE_URL}/users/${userId}`);
  if (!response.ok) {
    throw new Error(`Failed to getData: ${response.status}`);
  }
  return response.json();
}

/**
 * Post data to the API.
 */
export async function postData(endpoint, data) {
  const response = await fetch(`${BASE_URL}/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
}

export default { getData, postData };
