import { apiService } from './api'

class ProductService {

  async getProducts(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return apiService.request(`/api/products?${queryString}`)
  }

  async getProduct(id) {
    return apiService.request(`/api/products/${id}`)
  }

  async getFeaturedProducts() {
    const response = await this.getProducts({ featured: true, limit: 8 })
    return response.products || []
  }

  async getDiscountedProducts(params = {}) {
    const response = await this.getProducts({ onSale: true, ...params })
    return response.products || []
  }

  async getCategories() {
    try {
      const response = await apiService.request('/api/categories')
      return response.categories || response || []
    } catch (error) {
      console.error('Error fetching categories:', error)
      return [
        'electronics','clothing','books','home','sports',
        'beauty','toys','automotive'
      ]
    }
  }

  // CRUD (Admin)
  async createProduct(productData, token) {
    return apiService.authenticatedRequest(
      '/api/products/admin',
      {
        method: 'POST',
        body: JSON.stringify(productData),
        headers: { 'Content-Type': 'application/json' }
      },
      token
    )
  }

  async updateProduct(id, productData, token) {
    return apiService.authenticatedRequest(
      `/api/products/admin/${id}`,
      {
        method: 'PUT',
        body: JSON.stringify(productData),
        headers: { 'Content-Type': 'application/json' }
      },
      token
    )
  }

  async deleteProduct(id, token) {
    return apiService.authenticatedRequest(
      `/api/products/admin/${id}`,
      { method: 'DELETE' },
      token
    )
  }

  async uploadProductImage(file, token) {
    const formData = new FormData()
    formData.append('image', file)

    return apiService.uploadFile('/api/products/upload', formData, token)
  }

  async updateProductDiscount(id, discountData, token) {
    return apiService.authenticatedRequest(
      `/api/products/admin/${id}/discount`,
      {
        method: 'PATCH',
        body: JSON.stringify({ discount: discountData }),
        headers: { 'Content-Type': 'application/json' }
      },
      token
    )
  }

  async bulkUpdateDiscounts(productIds, discountData, token) {
    return apiService.authenticatedRequest(
      '/api/admin/products/discount/bulk',
      {
        method: 'PATCH',
        body: JSON.stringify({ productIds, discountData }),
        headers: { 'Content-Type': 'application/json' }
      },
      token
    )
  }

  async getAdminDiscountedProducts(token) {
    return apiService.authenticatedRequest(
      '/api/admin/products/discounted',
      { method: 'GET' },
      token
    )
  }

  async getActiveDiscountedProducts() {
    return apiService.request('/api/products/discounted/active')
  }
}

export const productService = new ProductService()
