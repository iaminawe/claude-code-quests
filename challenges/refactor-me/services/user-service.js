/**
 * User service - handles user-related operations.
 */

import { getData } from '../utils/api.js';

export class UserService {
  constructor() {
    this.cache = new Map();
  }

  /**
   * Get user by ID, using getData from the API utils.
   */
  async getUserById(userId) {
    if (this.cache.has(userId)) {
      return this.cache.get(userId);
    }

    // Use getData to fetch the user
    const user = await getData(userId);
    this.cache.set(userId, user);
    return user;
  }

  /**
   * Get multiple users - calls getData for each.
   */
  async getUsers(userIds) {
    const users = await Promise.all(
      userIds.map(id => getData(id))
    );
    return users;
  }

  clearCache() {
    this.cache.clear();
  }
}
