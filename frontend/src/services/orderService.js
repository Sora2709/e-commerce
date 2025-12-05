import { apiService } from './api'

class OrderService {
  async createOrder(orderData, token) {
    return apiService.authenticatedRequest(
      '/api/orders',
      {
        method: 'POST',
        body: orderData,
      },
      token
    )
  }

  async createPosOrder(orderData, token) {
    return apiService.authenticatedRequest(
      '/api/orders/pos',
      {
        method: 'POST',
        body: orderData,
      },
      token
    )
  }

  async getOrders(token) {
    return apiService.authenticatedRequest('/api/orders/myorders', {}, token)
  }

  async getAllOrders(token, params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return apiService.authenticatedRequest(`/api/orders?${queryString}`, {}, token)
  }

  async getOrder(id, token) {
    return apiService.authenticatedRequest(`/api/orders/${id}`, {}, token)
  }

  async getDashboardStats(token) {
    return apiService.authenticatedRequest('/api/orders/stats/dashboard', {}, token)
  }

  async getSalesStats(token, period = 'month') {
    return apiService.authenticatedRequest(`/api/orders/stats/sales?period=${period}`, {}, token)
  }

  async updateOrderToPaid(id, paymentData, token) {
    return apiService.authenticatedRequest(
      `/api/orders/${id}/pay`,
      {
        method: 'PUT',
        body: paymentData,
      },
      token
    )
  }

  async updateOrderToShipped(id, token) {
    return apiService.authenticatedRequest(
      `/api/orders/${id}/ship`,
      {
        method: 'PUT',
      },
      token
    )
  }

  async updateOrderToDelivered(id, token) {
    return apiService.authenticatedRequest(
      `/api/orders/${id}/deliver`,
      {
        method: 'PUT',
      },
      token
    )
  }

  async cancelOrder(id, token) {
    return apiService.authenticatedRequest(
      `/api/orders/${id}/cancel`,
      {
        method: 'PUT',
      },
      token
    )
  }

  // ADD THIS NEW METHOD
  async updateOrderStatus(id, statusData, token) {
    return apiService.authenticatedRequest(
      `/api/orders/${id}/status`,
      {
        method: 'PUT',
        body: statusData,
      },
      token
    )
  }

  // Optional: Get order statistics
  async getOrderStats(token) {
    return apiService.authenticatedRequest('/api/orders/admin/stats', {}, token)
  }

  // Optional: Get admin orders with advanced filtering
  async getAdminOrders(token, params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return apiService.authenticatedRequest(`/api/orders/admin/orders?${queryString}`, {}, token)
  }
}

export const orderService = new OrderService()
