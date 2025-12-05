import { apiService } from './api'

class AuthService {
  async login(email, password) {
    return apiService.request('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    })
  }

  async register(userData) {
    return apiService.request('/api/auth/register', {
      method: 'POST',
      body: userData,
    })
  }

  async updateProfile(userData, token) {
    return apiService.authenticatedRequest(
      '/api/auth/profile',
      {
        method: 'PUT',
        body: userData,
      },
      token
    )
  }

  async getProfile(token) {
    return apiService.authenticatedRequest('/api/auth/profile', {}, token)
  }

  async uploadAvatar(formData, token) {
    return apiService.uploadFile('/api/auth/upload-avatar', formData, token)
  }

  // ADD THIS NEW FUNCTION - Update Password
  async updatePassword(passwordData, token) {
    return apiService.authenticatedRequest(
      '/api/auth/update-password',
      {
        method: 'PUT',
        body: passwordData,
      },
      token
    )
  }
}

export const authService = new AuthService()
