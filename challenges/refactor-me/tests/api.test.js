/**
 * Tests for API utilities.
 * Tests the getData function.
 */

import { getData, postData } from '../utils/api.js';

// Mock fetch
global.fetch = jest.fn();

describe('API Utils', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  describe('getData', () => {
    it('should fetch user data successfully', async () => {
      const mockUser = { id: '123', name: 'Test User' };
      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockUser),
      });

      // Test getData function
      const result = await getData('123');

      expect(result).toEqual(mockUser);
      expect(fetch).toHaveBeenCalledWith(
        'https://api.example.com/users/123'
      );
    });

    it('should throw error when getData fails', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
      });

      // getData should throw on failure
      await expect(getData('invalid')).rejects.toThrow(
        'Failed to getData: 404'
      );
    });

    it('should handle network errors in getData', async () => {
      fetch.mockRejectedValueOnce(new Error('Network error'));

      // getData should propagate network errors
      await expect(getData('123')).rejects.toThrow('Network error');
    });
  });

  describe('postData', () => {
    it('should post data successfully', async () => {
      const mockResponse = { success: true };
      fetch.mockResolvedValueOnce({
        json: () => Promise.resolve(mockResponse),
      });

      const result = await postData('users', { name: 'New User' });

      expect(result).toEqual(mockResponse);
    });
  });
});
