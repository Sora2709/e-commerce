import { apiService } from './api'

class CategoryService {
  async getCategories() {
    try {
      return await apiService.request('/categories')
    } catch (error) {
      console.error('Error fetching categories:', error)
      return []
    }
  }

  async getCategoryDetails(categoryName) {
    try {
      return await apiService.request(`/categories/${categoryName}`)
    } catch (error) {
      console.error('Error fetching category details:', error)
      return null
    }
  }

  async getCategoryProducts(categoryName, params = {}) {
    try {
      const queryString = new URLSearchParams(params).toString()
      return await apiService.request(`/categories/${categoryName}/products?${queryString}`)
    } catch (error) {
      console.error('Error fetching category products:', error)
      return { products: [], totalProducts: 0 }
    }
  }

  // Optional: Get categories with product counts
  async getCategoriesWithCounts() {
    try {
      const categories = await this.getCategories()
      
      // If your backend doesn't return counts, fetch them
      const categoriesWithCounts = await Promise.all(
        categories.map(async (category) => {
          const response = await this.getCategoryProducts(category.name, { limit: 1 })
          return {
            ...category,
            productCount: response.totalProducts || 0
          }
        })
      )
      
      return categoriesWithCounts
    } catch (error) {
      console.error('Error fetching categories with counts:', error)
      return []
    }
  }

  // Create, update, delete categories (admin only)
  async createCategory(categoryData, token) {
    return apiService.authenticatedRequest(
      '/categories',
      {
        method: 'POST',
        body: JSON.stringify(categoryData),
        headers: { 'Content-Type': 'application/json' }
      },
      token
    )
  }

  async updateCategory(id, categoryData, token) {
    return apiService.authenticatedRequest(
      `/categories/${id}`,
      {
        method: 'PUT',
        body: JSON.stringify(categoryData),
        headers: { 'Content-Type': 'application/json' }
      },
      token
    )
  }

  async deleteCategory(id, token) {
    return apiService.authenticatedRequest(
      `/categories/${id}`,
      { method: 'DELETE' },
      token
    )
  }
}

export const categoryService = new CategoryService()