const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002';
const UPLOADS_URL = import.meta.env.VITE_UPLOADS_URL || 'http://localhost:5002/uploads';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.uploadsURL = UPLOADS_URL;
    
    // Force HTTPS in production
    if (import.meta.env.PROD) {
      this.baseURL = this.baseURL.replace(/^http:\/\//, 'https://');
      this.uploadsURL = this.uploadsURL.replace(/^http:\/\//, 'https://');
    }
  }

  getSecureUrl(endpoint) {
    let url = endpoint.startsWith('http') 
      ? endpoint 
      : `${this.baseURL}${endpoint}`;
    
    // Ensure HTTPS in production
    if (import.meta.env.PROD) {
      url = url.replace(/^http:\/\//, 'https://');
    }
    
    return url;
  }

  getImageUrl(imagePath) {
    if (!imagePath) return '';
    
    // If it's already a full URL, ensure HTTPS
    if (imagePath.startsWith('http')) {
      return this.ensureHttps(imagePath);
    }
    
    // If it's a relative path starting with /uploads
    if (imagePath.startsWith('/uploads')) {
      return `${this.baseURL}${imagePath}`;
    }
    
    // If it's just a filename
    return `${this.uploadsURL}/${imagePath}`;
  }

  ensureHttps(url) {
    if (!url || typeof url !== 'string') return '';
    
    // Already HTTPS
    if (url.startsWith('https://')) return url;
    
    // Convert HTTP to HTTPS
    if (url.startsWith('http://')) {
      return url.replace('http://', 'https://');
    }
    
    return url;
  }

  // Transform all URLs in response data to HTTPS
  transformResponseUrls(data) {
    if (!data) return data;

    const transform = (obj) => {
      if (Array.isArray(obj)) {
        return obj.map(item => transform(item));
      }
      
      if (obj && typeof obj === 'object') {
        const result = {};
        
        for (const [key, value] of Object.entries(obj)) {
          // Transform image-related fields
          if (
            key === 'image' || 
            key === 'images' || 
            key === 'avatar' ||
            key === 'profileImage' ||
            key === 'thumbnail' ||
            key.endsWith('Url') ||
            key.includes('Image') ||
            key.includes('image')
          ) {
            if (Array.isArray(value)) {
              result[key] = value.map(url => this.getImageUrl(url));
            } else if (typeof value === 'string') {
              result[key] = this.getImageUrl(value);
            } else {
              result[key] = value;
            }
          } else if (value && typeof value === 'object') {
            result[key] = transform(value);
          } else {
            result[key] = value;
          }
        }
        
        return result;
      }
      
      return obj;
    };

    return transform(data);
  }

  async request(endpoint, options = {}) {
    const url = this.getSecureUrl(endpoint);
    
    const config = {
      credentials: 'include',
      headers: {
        'Accept': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Handle request body
    if (config.body) {
      if (config.body instanceof FormData) {
        // Let browser set Content-Type for FormData
      } else if (typeof config.body === 'object') {
        config.headers['Content-Type'] = 'application/json';
        config.body = JSON.stringify(config.body);
      }
    }

    try {
      const response = await fetch(url, config);
      
      const contentType = response.headers.get('content-type') || '';
      
      let data;
      if (contentType.includes('application/json')) {
        data = await response.json();
        
        // Transform URLs to HTTPS
        data = this.transformResponseUrls(data);
      } else if (contentType.includes('text/')) {
        data = await response.text();
      } else {
        data = await response.blob();
      }

      if (!response.ok) {
        const error = new Error(data?.message || `HTTP error ${response.status}`);
        error.status = response.status;
        error.data = data;
        throw error;
      }

      return data;
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('API request failed:', error.message, 'URL:', endpoint);
      }
      
      throw error;
    }
  }

  async authenticatedRequest(endpoint, options = {}) {
    const token = this.getToken();
    
    if (!token) {
      throw new Error('Authentication required');
    }

    const headers = {
      'Authorization': `Bearer ${token}`,
      ...options.headers,
    };

    return this.request(endpoint, { 
      ...options, 
      headers 
    });
  }

  async uploadFile(endpoint, formData) {
    return this.authenticatedRequest(endpoint, {
      method: 'POST',
      body: formData,
    });
  }

  getToken() {
    return localStorage.getItem('token');
  }

  setToken(token) {
    localStorage.setItem('token', token);
  }

  removeToken() {
    localStorage.removeItem('token');
  }

  // Helper methods
  async get(endpoint, options = {}) {
    return this.request(endpoint, { method: 'GET', ...options });
  }

  async post(endpoint, data, options = {}) {
    return this.request(endpoint, { 
      method: 'POST', 
      body: data, 
      ...options 
    });
  }

  async authGet(endpoint, options = {}) {
    return this.authenticatedRequest(endpoint, { method: 'GET', ...options });
  }

  async authPost(endpoint, data, options = {}) {
    return this.authenticatedRequest(endpoint, { 
      method: 'POST', 
      body: data, 
      ...options 
    });
  }
}

export const apiService = new ApiService();