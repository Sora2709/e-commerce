const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002/api'

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`
    
    console.log(`API ${options.method || 'GET'} Request to:`, url)
    console.log('Request data:', options.body)

    const config = {
      headers: {
        // Don't set default Content-Type - let fetch handle it
        ...options.headers,
      },
      ...options,
    }

    // Only stringify if it's a regular object and not FormData
    if (config.body && typeof config.body === 'object' && !(config.body instanceof FormData)) {
      config.headers['Content-Type'] = 'application/json'
      config.body = JSON.stringify(config.body)
    }

    try {
      const response = await fetch(url, config)
      
      console.log('Response status:', response.status)
      
      // Check if response is JSON
      const contentType = response.headers.get('content-type')
      let data
      
      if (contentType && contentType.includes('application/json')) {
        data = await response.json()
      } else {
        const text = await response.text()
        console.log('Non-JSON response:', text)
        
        // For non-JSON responses that are successful, return the text
        if (response.ok) {
          return text
        }
        throw new Error(`Unexpected response type: ${text}`)
      }

      if (!response.ok) {
        console.log('Error response data:', data)
        throw new Error(data.message || `HTTP error! status: ${response.status}`)
      }

      return data
    } catch (error) {
      console.error('API request failed:', error)
      throw new Error(error.message || 'Network error. Please check your connection.')
    }
  }

  async authenticatedRequest(endpoint, options = {}, token) {
    if (!token) {
      throw new Error('Authentication token is required')
    }

    console.log('Using token for authenticated request:', token ? 'Token present' : 'Token missing')

    const headers = {
      'Authorization': `Bearer ${token}`,
      ...options.headers,
    }

    // Only add Content-Type if it's not FormData
    if (!options.body || !(options.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json'
    }

    return this.request(endpoint, { 
      ...options, 
      headers 
    })
  }

  // Special method for file uploads
  async uploadFile(endpoint, formData, token) {
    return this.authenticatedRequest(
      endpoint,
      {
        method: 'POST',
        body: formData,
        // Don't set Content-Type - let the browser set it with boundary
      },
      token
    )
  }
}

export const apiService = new ApiService()