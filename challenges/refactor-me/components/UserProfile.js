/**
 * UserProfile component - displays user information.
 */

import { getData } from '../utils/api.js';

export class UserProfile {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.user = null;
  }

  /**
   * Load and display user profile.
   * Uses getData to fetch user information.
   */
  async load(userId) {
    try {
      // getData fetches the user from API
      this.user = await getData(userId);
      this.render();
    } catch (error) {
      this.renderError(error);
    }
  }

  render() {
    if (!this.user) return;

    this.container.innerHTML = `
      <div class="user-profile">
        <h2>${this.user.name}</h2>
        <p>${this.user.email}</p>
      </div>
    `;
  }

  renderError(error) {
    this.container.innerHTML = `
      <div class="error">
        Failed to load profile: ${error.message}
      </div>
    `;
  }
}
