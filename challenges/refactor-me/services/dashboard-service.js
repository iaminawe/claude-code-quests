/**
 * Dashboard service - aggregates data for the dashboard.
 */

import { getData } from '../utils/api.js';
import { UserService } from './user-service.js';

export class DashboardService {
  constructor() {
    this.userService = new UserService();
  }

  /**
   * Get dashboard data for a user.
   * Internally uses getData to fetch user info.
   */
  async getDashboardData(userId) {
    // getData returns the core user object
    const userData = await getData(userId);

    return {
      user: userData,
      lastLogin: new Date(),
      notifications: [],
    };
  }

  /**
   * Refresh all dashboard data.
   */
  async refresh(userId) {
    this.userService.clearCache();
    // Re-fetch using getData
    return this.getDashboardData(userId);
  }
}
