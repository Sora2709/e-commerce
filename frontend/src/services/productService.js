import { apiService } from './api';

class ProductService {
  async getProducts(params = {}) {
    try {
      const queryString = new URLSearchParams(params).toString();
      const endpoint = queryString ? `/products?${queryString}` : '/products';
      
      return await apiService.get(endpoint);
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  }

  async getProduct(id) {
    try {
      return await apiService.get(`/products/${id}`);
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      throw error;
    }
  }

  async getFeaturedProducts() {
    try {
      const response = await this.getProducts({ featured: true, limit: 8 });
      return response.products || [];
    } catch (error) {
      console.error('Error fetching featured products:', error);
      return [];
    }
  }

  async getCategories() {
    try {
      const categories = await apiService.get('/categories');
      return Array.isArray(categories) ? categories : [];
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [
        'electronics', 'clothing', 'books', 'home', 
        'sports', 'beauty', 'toys', 'automotive'
      ];
    }
  }

  // Admin methods
  async createProduct(productData) {
    try {
      // Ensure proper data types
      const processedData = {
        ...productData,
        price: parseFloat(productData.price) || 0,
        stock: parseInt(productData.stock) || 0,
        // Ensure images are processed correctly
        images: Array.isArray(productData.images) 
          ? productData.images.map(img => typeof img === 'string' ? img : img.url)
          : []
      };

      return await apiService.authPost('/products', processedData);
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  }

  async uploadProductImage(file) {
    try {
      const formData = new FormData();
      formData.append('image', file);
      
      return await apiService.uploadFile('/upload', formData);
    } catch (error) {
      console.error('Error uploading product image:', error);
      throw error;
    }
  }

  async updateProduct(id, productData) {
    try {
      const processedData = { ...productData };
      
      // Convert numeric fields
      if (productData.price !== undefined) {
        processedData.price = parseFloat(productData.price);
      }
      if (productData.stock !== undefined) {
        processedData.stock = parseInt(productData.stock);
      }
      
      return await apiService.authPut(`/products/${id}`, processedData);
    } catch (error) {
      console.error(`Error updating product ${id}:`, error);
      throw error;
    }
  }
}

export const productService = new ProductService();