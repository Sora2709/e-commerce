import { apiService } from './api'

class ProductService {
  async getProducts(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return apiService.request(`/products?${queryString}`)
  }

  async getProduct(id) {
    return apiService.request(`/products/${id}`)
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
    // CHANGED: Make actual API call to backend
    try {
      const response = await apiService.request('/categories')
      return response.categories || response || []  // Adjust based on your backend response
    } catch (error) {
      console.error('Error fetching categories:', error)
      // Return fallback categories if API fails
      return [
        'electronics',
        'clothing',
        'books',
        'home',
        'sports',
        'beauty',
        'toys',
        'automotive'
      ]
    }
  }


  // CORRECTED: Your backend expects POST /api/products/admin
  async createProduct(productData, token) {
    return apiService.authenticatedRequest(
      '/products/admin', // CHANGED: Added '/admin' to match backend
      {
        method: 'POST',
        body: JSON.stringify(productData),
        headers: {
          'Content-Type': 'application/json'
        }
      },
      token
    )
  }

  // CORRECTED: Your backend expects PUT /api/products/admin/:id
  async updateProduct(id, productData, token) {
    return apiService.authenticatedRequest(
      `/products/admin/${id}`, // CHANGED: Added '/admin/' to match backend
      {
        method: 'PUT',
        body: JSON.stringify(productData),
        headers: {
          'Content-Type': 'application/json'
        }
      },
      token
    )
  }

  // CORRECTED: Your backend expects DELETE /api/products/admin/:id
  async deleteProduct(id, token) {
    return apiService.authenticatedRequest(
      `/products/admin/${id}`, // CHANGED: Added '/admin/' to match backend
      {
        method: 'DELETE',
      },
      token
    )
  }

  // CORRECTED: Your backend has upload at POST /api/products/upload
  async uploadProductImage(file, token) {
    const formData = new FormData()
    formData.append('image', file)

    return apiService.uploadFile('/products/upload', formData, token) // CHANGED: Corrected endpoint
  }

  // CORRECTED: Your backend has this at PATCH /api/products/admin/:id/discount
  async updateProductDiscount(id, discountData, token) {
    return apiService.authenticatedRequest(
      `/products/admin/${id}/discount`,
      {
        method: 'PATCH',
        body: JSON.stringify({ discount: discountData }),
        headers: {
          'Content-Type': 'application/json'
        }
      },
      token
    )
  }

  // CORRECTED: Your backend has bulk discount at PATCH /api/admin/products/discount/bulk
  async bulkUpdateDiscounts(productIds, discountData, token) {
    return apiService.authenticatedRequest(
      '/admin/products/discount/bulk',
      {
        method: 'PATCH',
        body: JSON.stringify({ productIds, discountData }),
        headers: {
          'Content-Type': 'application/json'
        }
      },
      token
    )
  }

  // CORRECTED: Your backend has this at GET /api/admin/products/discounted
  async getAdminDiscountedProducts(token) {
    return apiService.authenticatedRequest(
      '/admin/products/discounted',
      {
        method: 'GET'
      },
      token
    )
  }

  // NEW: Get actively discounted products (your backend has this at GET /api/products/discounted/active)
  async getActiveDiscountedProducts() {
    return apiService.request('/products/discounted/active')
  }
}

export const productService = new ProductService()