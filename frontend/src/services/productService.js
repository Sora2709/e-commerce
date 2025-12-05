import { apiService } from './api'

// Base URL of your deployed backend
const BASE_URL = 'https://e-commerce-backend-sehq.onrender.com'

class ProductService {

  async getProducts(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    const response = await apiService.request(`/api/products?${queryString}`)

    // Fix image URLs
    if (response.products) {
      response.products = response.products.map(product => ({
        ...product,
        image: product.image ? `${BASE_URL}/uploads/${product.image}` : null
      }))
    }

    return response
  }

  async getProduct(id) {
    const response = await apiService.request(`/api/products/${id}`)
    if (response.product && response.product.image) {
      response.product.image = `${BASE_URL}/uploads/${response.product.image}`
    }
    return response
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
      return await apiService.request('/api/categories')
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
      { method: 'POST', body: JSON.stringify(productData), headers: { 'Content-Type': 'application/json' } },
      token
    )
  }

  async updateProduct(id, productData, token) {
    return apiService.authenticatedRequest(
      `/api/products/admin/${id}`,
      { method: 'PUT', body: JSON.stringify(productData), headers: { 'Content-Type': 'application/json' } },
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
    const response = await apiService.uploadFile('/api/products/upload', formData, token)

    // Return full HTTPS URL for uploaded image
    if (response && response.fileName) {
      response.url = `${BASE_URL}/uploads/${response.fileName}`
    }

    return response
  }

  async updateProductDiscount(id, discountData, token) {
    return apiService.authenticatedRequest(
      `/api/products/admin/${id}/discount`,
      { method: 'PATCH', body: JSON.stringify({ discount: discountData }), headers: { 'Content-Type': 'application/json' } },
      token
    )
  }

  async bulkUpdateDiscounts(productIds, discountData, token) {
    return apiService.authenticatedRequest(
      '/api/admin/products/discount/bulk',
      { method: 'PATCH', body: JSON.stringify({ productIds, discountData }), headers: { 'Content-Type': 'application/json' } },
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
    const response = await apiService.request('/api/products/discounted/active')

    // Fix image URLs
    if (response.products) {
      response.products = response.products.map(product => ({
        ...product,
        image: product.image ? `${BASE_URL}/uploads/${product.image}` : null
      }))
    }

    return response
  }
}

export const productService = new ProductService()
