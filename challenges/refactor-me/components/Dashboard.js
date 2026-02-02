/**
 * Dashboard component - main dashboard view.
 */

import { getData } from '../utils/api.js';
import { DashboardService } from '../services/dashboard-service.js';

export class Dashboard {
  constructor() {
    this.service = new DashboardService();
    this.data = null;
  }

  /**
   * Initialize the dashboard.
   * getData is used internally by the service.
   */
  async init(userId) {
    this.data = await this.service.getDashboardData(userId);

    // Also fetch directly with getData for quick stats
    const freshUser = await getData(userId);
    this.data.freshUser = freshUser;

    this.render();
  }

  /**
   * Refresh dashboard data.
   */
  async refresh(userId) {
    // getData will be called again through the service
    this.data = await this.service.refresh(userId);
    this.render();
  }

  render() {
    console.log('Rendering dashboard with data:', this.data);
  }
}
