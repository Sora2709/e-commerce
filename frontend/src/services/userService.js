import { apiService } from './api'

class UserService {
  async getUsers(token) {
    return apiService.authenticatedRequest('/api/admin/users', {}, token)
  }

  async deleteUser(userId, token) {
    return apiService.authenticatedRequest(
      `/api/admin/users/${userId}`,
      { method: 'DELETE' },
      token
    )
  }

  async updateUserRole(userId, role, token) {
    return apiService.authenticatedRequest(
      `/api/admin/users/${userId}/role`,
      {
        method: 'PUT',
        body: { role }
      },
      token
    )
  }
}

export const userService = new UserService()
