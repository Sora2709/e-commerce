import React, { useState, useEffect } from 'react'
import { productService } from '../../services/productService'
import toast from 'react-hot-toast'

const ProductModal = ({ editingProduct, onClose, onSave, user }) => {
  const [loading, setLoading] = useState(false)
  const [uploadingImages, setUploadingImages] = useState(false)
  const [activeSection, setActiveSection] = useState('basic')
  const [isMobile, setIsMobile] = useState(false)
  
  // Check screen size on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])
  
  // Form state - NO active field in discount
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    images: [],
    featured: false,
    discount: {
      type: 'percentage',
      value: '',
      startDate: '',
      endDate: ''
    },
    specifications: [],
    brand: '',
    weight: '',
    dimensions: ''
  })

  // Calculate if discount should be active (SAME LOGIC AS MONGOOSE)
  const calculateIsDiscountActive = () => {
    const discountValue = parseFloat(productForm.discount.value) || 0
    
    // Check if discount has value > 0
    if (!discountValue || discountValue <= 0) return false
    
    // Check if within date range
    if (productForm.discount.startDate || productForm.discount.endDate) {
      const now = new Date()
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
      
      if (productForm.discount.startDate) {
        const start = new Date(productForm.discount.startDate)
        const startDate = new Date(start.getFullYear(), start.getMonth(), start.getDate())
        if (today < startDate) return false
      }
      
      if (productForm.discount.endDate) {
        const end = new Date(productForm.discount.endDate)
        const endDate = new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1)
        if (today >= endDate) return false
      }
    }
    
    return true
  }

  // Calculate current price for preview (SAME LOGIC AS MONGOOSE)
  const calculateCurrentPrice = () => {
    const price = parseFloat(productForm.price) || 0
    const discountValue = parseFloat(productForm.discount.value) || 0
    
    if (!calculateIsDiscountActive() || !discountValue) return price

    if (productForm.discount.type === 'percentage') {
      return price * (1 - discountValue / 100)
    } else {
      return Math.max(0, price - discountValue)
    }
  }

  // Calculate discount percentage for preview (SAME LOGIC AS MONGOOSE)
  const calculateDiscountPercentage = () => {
    const price = parseFloat(productForm.price) || 0
    const discountValue = parseFloat(productForm.discount.value) || 0
    
    if (!calculateIsDiscountActive() || !discountValue || price <= 0) return 0
    
    if (productForm.discount.type === 'percentage') {
      return discountValue
    } else {
      return Math.round((discountValue / price) * 100)
    }
  }

  useEffect(() => {
    if (editingProduct) {
      // Use data from server including virtual fields
      setProductForm({
        name: editingProduct.name || '',
        description: editingProduct.description || '',
        price: editingProduct.price ? editingProduct.price.toString() : '',
        category: editingProduct.category || '',
        stock: editingProduct.stock ? editingProduct.stock.toString() : '',
        images: editingProduct.images && editingProduct.images.length > 0 
          ? editingProduct.images.map(img => (typeof img === 'string' ? { url: img } : img))
          : [],
        featured: editingProduct.featured || false,
        discount: {
          type: editingProduct.discount?.type || 'percentage',
          value: editingProduct.discount?.value ? editingProduct.discount.value.toString() : '',
          startDate: editingProduct.discount?.startDate || '',
          endDate: editingProduct.discount?.endDate || ''
        },
        specifications: editingProduct.specifications || [],
        brand: editingProduct.brand || '',
        weight: editingProduct.weight || '',
        dimensions: editingProduct.dimensions || ''
      })
    }
  }, [editingProduct])

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    
    if (type === 'checkbox') {
      setProductForm(prev => ({
        ...prev,
        [name]: checked
      }))
      return
    }
    
    if (name === 'price' || name === 'stock' || name === 'weight') {
      if (name === 'price' && value !== '' && !/^\d*\.?\d*$/.test(value)) return
      if ((name === 'stock' || name === 'weight') && value !== '' && !/^\d*\.?\d*$/.test(value)) return
    }
    
    setProductForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleDiscountChange = (field, value) => {
    setProductForm(prev => ({
      ...prev,
      discount: {
        ...prev.discount,
        [field]: value
      }
    }))
  }

  const handleSpecificationsChange = (e) => {
    const value = e.target.value
    const specificationsArray = value.split('\n').filter(spec => spec.trim())
    setProductForm(prev => ({
      ...prev,
      specifications: specificationsArray
    }))
  }

  const addSpecification = () => {
    setProductForm(prev => ({
      ...prev,
      specifications: [...prev.specifications, '']
    }))
  }

  const removeSpecification = (index) => {
    setProductForm(prev => ({
      ...prev,
      specifications: prev.specifications.filter((_, i) => i !== index)
    }))
  }

  const updateSpecification = (index, value) => {
    setProductForm(prev => ({
      ...prev,
      specifications: prev.specifications.map((spec, i) => 
        i === index ? value : spec
      )
    }))
  }

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files)
    if (files.length === 0) return

    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
    const maxSize = 5 * 1024 * 1024

    for (const file of files) {
      if (!validTypes.includes(file.type)) {
        toast.error('Please upload only JPG, PNG, or WebP images')
        return
      }
      if (file.size > maxSize) {
        toast.error('Image size should be less than 5MB')
        return
      }
    }

    try {
      setUploadingImages(true)
      const uploadPromises = files.map(file => 
        productService.uploadProductImage(file, user.token)
      )
      
      const uploadedImages = await Promise.all(uploadPromises)
      
      setProductForm(prev => ({
        ...prev,
        images: [...prev.images, ...uploadedImages]
      }))
      
      toast.success(`Successfully uploaded ${files.length} image(s)`)
    } catch (error) {
      console.error('Image upload error:', error)
      toast.error('Failed to upload images')
    } finally {
      setUploadingImages(false)
      e.target.value = ''
    }
  }

  const removeImage = (imageIndex) => {
    if (productForm.images.length === 1) {
      toast.error('At least one image is required')
      return
    }

    setProductForm(prev => ({
      ...prev,
      images: prev.images.filter((_, index) => index !== imageIndex)
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      
      const { name, description, price, category, stock, images, featured, discount, specifications, brand, weight, dimensions } = productForm
      
      // Validation
      const requiredFields = ['name', 'description', 'price', 'category', 'stock']
      const missingFields = requiredFields.filter(field => !productForm[field]?.toString().trim())
      
      if (missingFields.length > 0) {
        toast.error(`Please fill in all required fields: ${missingFields.join(', ')}`)
        return
      }

      if (images.length === 0) {
        toast.error('Please upload at least one product image')
        return
      }
      
      const parsedPrice = parseFloat(price)
      const parsedStock = parseInt(stock)
      
      if (isNaN(parsedPrice) || parsedPrice <= 0) {
        toast.error('Please enter a valid price')
        return
      }
      
      if (isNaN(parsedStock) || parsedStock < 0) {
        toast.error('Please enter a valid stock quantity')
        return
      }

      // Discount validation
      const discountValue = parseFloat(discount.value) || 0
      if (discountValue > 0) {
        if (discount.type === 'percentage' && discountValue > 100) {
          toast.error('Discount percentage cannot exceed 100%')
          return
        }

        if (discount.type === 'fixed' && discountValue >= parsedPrice) {
          toast.error('Fixed discount cannot exceed product price')
          return
        }
        
        // Date validation
        if (discount.startDate && discount.endDate) {
          const start = new Date(discount.startDate)
          const end = new Date(discount.endDate)
          if (start >= end) {
            toast.error('Discount start date must be before end date')
            return
          }
        }
      }

      // Prepare product data for MongoDB
      const productData = {
        name: name.trim(),
        description: description.trim(),
        price: parsedPrice,
        category: category.trim(),
        stock: parsedStock,
        images: images.map(img => img.url || img),
        featured: featured,
        // Save discount info (NO active field)
        discount: {
          type: discount.type,
          value: discountValue,
          startDate: discount.startDate || null,
          endDate: discount.endDate || null
        },
        specifications: specifications.filter(spec => spec.trim()),
        brand: brand.trim(),
        weight: weight ? parseFloat(weight) : null,
        dimensions: dimensions.trim()
      }

      // Add rating fields if editing
      if (editingProduct) {
        productData.averageRating = editingProduct.averageRating || 0
        productData.numReviews = editingProduct.numReviews || 0
      }

      if (editingProduct) {
        await productService.updateProduct(editingProduct._id, productData, user.token)
        toast.success('Product updated successfully')
      } else {
        await productService.createProduct(productData, user.token)
        toast.success('Product created successfully')
      }

      onClose()
      onSave()
    } catch (error) {
      console.error('Product submission error:', error)
      const errorMessage = error.response?.data?.message || error.message || 'Failed to save product'
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setProductForm({ 
      name: '', description: '', price: '', category: '', stock: '', images: [],
      featured: false,
      discount: { type: 'percentage', value: '', startDate: '', endDate: '' },
      specifications: [], brand: '', weight: '', dimensions: ''
    })
    setActiveSection('basic')
    onClose()
  }

  const sections = [
    { 
      id: 'basic', 
      label: 'Basic Info', 
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ) 
    },
    { 
      id: 'pricing', 
      label: 'Pricing', 
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      ) 
    },
    { 
      id: 'media', 
      label: 'Media', 
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ) 
    },
    { 
      id: 'advanced', 
      label: 'Advanced', 
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ) 
    }
  ]

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-all duration-300"
        onClick={handleClose}
      />
      
      {/* Modal Container */}
      <div className="flex min-h-screen items-center justify-center p-2 sm:p-4">
        <div className="relative bg-white w-full max-w-4xl rounded-lg sm:rounded-2xl shadow-xl sm:shadow-2xl overflow-hidden border border-gray-100 mx-2 sm:mx-4">
          {/* Header */}
          <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-6 border-b border-gray-100 bg-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gray-900 flex items-center justify-center shrink-0">
                  {editingProduct ? (
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  )}
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900 truncate">
                    {editingProduct ? 'Edit Product' : 'New Product'}
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-500 mt-0.5 truncate">
                    {editingProduct ? 'Update product details' : 'Add a new product to your catalog'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="p-1.5 sm:p-2 hover:bg-gray-50 rounded-lg transition-colors duration-200 shrink-0"
              >
                <svg className="w-5 h-5 sm:w-5 sm:h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Progress Steps - Mobile optimized */}
            <div className="mt-4 sm:mt-6 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
              <div className="flex items-center space-x-1 sm:space-x-2 min-w-max">
                {sections.map((section, index) => (
                  <React.Fragment key={section.id}>
                    <button
                      onClick={() => setActiveSection(section.id)}
                      className={`flex items-center space-x-1.5 sm:space-x-2 px-2.5 sm:px-3 py-1.5 sm:py-1.5 rounded-lg transition-all duration-200 ${
                        activeSection === section.id
                          ? 'bg-gray-900 text-white'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      <span className="text-gray-300">{section.icon}</span>
                      {!isMobile && (
                        <span className="text-xs sm:text-sm font-medium truncate">
                          {isMobile && section.id === 'advanced' ? 'Adv.' : section.label}
                        </span>
                      )}
                    </button>
                    {index < sections.length - 1 && !isMobile && (
                      <div className="w-4 sm:w-6 flex justify-center">
                        <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-6 max-h-[calc(100vh-180px)] sm:max-h-[calc(100vh-200px)] overflow-y-auto">
            <form onSubmit={handleSubmit}>
              {/* Basic Information */}
              {activeSection === 'basic' && (
                <div className="space-y-6 sm:space-y-8">
                  <div className="space-y-4 sm:space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Product Name</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                          </svg>
                        </div>
                        <input
                          type="text"
                          name="name"
                          required
                          value={productForm.name}
                          onChange={handleInputChange}
                          className="pl-10 w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm sm:text-base"
                          placeholder="Enter product name"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Description</label>
                      <div className="relative">
                        <div className="absolute top-3 left-3 pointer-events-none">
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                          </svg>
                        </div>
                        <textarea
                          name="description"
                          required
                          value={productForm.description}
                          onChange={handleInputChange}
                          rows="3"
                          className="pl-10 w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm sm:text-base"
                          placeholder="Describe your product in detail"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 sm:space-y-6">
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900">Category & Brand</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Category</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                            </svg>
                          </div>
                          <select
                            name="category"
                            required
                            value={productForm.category}
                            onChange={handleInputChange}
                            className="pl-10 w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm sm:text-base"
                          >
                            <option value="">Select Category</option>
                            <option value="electronics">Electronics</option>
                            <option value="clothing">Clothing</option>
                            <option value="books">Books</option>
                            <option value="home">Home & Garden</option>
                            <option value="sports">Sports</option>
                            <option value="beauty">Beauty</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Brand</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                            </svg>
                          </div>
                          <input
                            type="text"
                            name="brand"
                            value={productForm.brand}
                            onChange={handleInputChange}
                            className="pl-10 w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm sm:text-base"
                            placeholder="Brand name"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 sm:space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 sm:space-x-3">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        <h3 className="text-base sm:text-lg font-semibold text-gray-900">Specifications</h3>
                      </div>
                      <button
                        type="button"
                        onClick={addSpecification}
                        className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900 px-2.5 sm:px-3 py-1.5 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                      >
                        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        {!isMobile && <span>Add</span>}
                      </button>
                    </div>

                    <div className="space-y-2 sm:space-y-3">
                      {productForm.specifications.length === 0 ? (
                        <div className="relative">
                          <div className="absolute top-3 left-3 pointer-events-none">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <textarea
                            name="specifications"
                            value=""
                            onChange={handleSpecificationsChange}
                            rows="2"
                            className="pl-10 w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 font-mono text-xs sm:text-sm"
                            placeholder="Processor: Intel i7\nRAM: 16GB\nStorage: 512GB SSD"
                          />
                        </div>
                      ) : (
                        productForm.specifications.map((spec, index) => (
                          <div key={index} className="flex items-center space-x-2 sm:space-x-3 group">
                            <div className="flex-1 relative">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                                </svg>
                              </div>
                              <input
                                type="text"
                                value={spec}
                                onChange={(e) => updateSpecification(index, e.target.value)}
                                className="pl-10 w-full px-3 sm:px-4 py-2 sm:py-2.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-xs sm:text-sm"
                                placeholder="Enter specification"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => removeSpecification(index)}
                              className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 p-1.5 sm:p-2 text-gray-400 hover:text-red-500 transition-all duration-200 shrink-0"
                            >
                              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="text-xs sm:text-sm text-gray-500 space-y-1">
                      <div className="flex items-center">
                        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>Enter one specification per line</span>
                      </div>
                      <div className="flex items-center">
                        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-xs sm:text-sm">Examples: "Processor: Intel i7", "RAM: 16GB"</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Pricing & Stock */}
              {activeSection === 'pricing' && (
                <div className="space-y-6 sm:space-y-8">
                  <div className="space-y-4 sm:space-y-6">
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                      </svg>
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900">Price & Stock</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      <div className="space-y-1.5 sm:space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Price</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-gray-500">$</span>
                          </div>
                          <input
                            type="text"
                            name="price"
                            required
                            value={productForm.price}
                            onChange={handleInputChange}
                            className="pl-8 w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm sm:text-base"
                            placeholder="0.00"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5 sm:space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Stock Quantity</label>
                        <input
                          type="text"
                          name="stock"
                          required
                          value={productForm.stock}
                          onChange={handleInputChange}
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm sm:text-base"
                          placeholder="0"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 sm:space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 sm:space-x-3">
                        <div className="p-1.5 sm:p-2 bg-amber-50 rounded-lg">
                          <svg className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                          </svg>
                        </div>
                        <div className="space-y-0.5 sm:space-y-1">
                          <h3 className="text-base sm:text-lg font-semibold text-gray-900">Discount Settings</h3>
                          <p className="text-xs sm:text-sm text-gray-500">
                            {calculateIsDiscountActive() ? '✓ Discount is active' : 'Discount is inactive'}
                          </p>
                        </div>
                      </div>
                      <div className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium ${
                        calculateIsDiscountActive() 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {calculateIsDiscountActive() ? 'ACTIVE' : 'INACTIVE'}
                      </div>
                    </div>

                    <div className="space-y-4 sm:space-y-6 pl-2 sm:pl-2 border-l-2 border-gray-100">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        <div className="space-y-1.5 sm:space-y-2">
                          <label className="block text-sm font-medium text-gray-700">Discount Type</label>
                          <select
                            value={productForm.discount.type}
                            onChange={(e) => handleDiscountChange('type', e.target.value)}
                            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm sm:text-base"
                          >
                            <option value="percentage">Percentage (%)</option>
                            <option value="fixed">Fixed Amount ($)</option>
                          </select>
                        </div>
                        <div className="space-y-1.5 sm:space-y-2">
                          <label className="block text-sm font-medium text-gray-700">Discount Value</label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <span className="text-gray-500">
                                {productForm.discount.type === 'percentage' ? '%' : '$'}
                              </span>
                            </div>
                            <input
                              type="number"
                              value={productForm.discount.value}
                              onChange={(e) => handleDiscountChange('value', e.target.value)}
                              className="pl-10 w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm sm:text-base"
                              placeholder={productForm.discount.type === 'percentage' ? '10' : '5.00'}
                              min="0"
                              step={productForm.discount.type === 'percentage' ? '1' : '0.01'}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        <div className="space-y-1.5 sm:space-y-2">
                          <label className="block text-sm font-medium text-gray-700">Start Date</label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                            </div>
                            <input
                              type="date"
                              value={productForm.discount.startDate}
                              onChange={(e) => handleDiscountChange('startDate', e.target.value)}
                              className="pl-10 w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm sm:text-base"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5 sm:space-y-2">
                          <label className="block text-sm font-medium text-gray-700">End Date</label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                            </div>
                            <input
                              type="date"
                              value={productForm.discount.endDate}
                              onChange={(e) => handleDiscountChange('endDate', e.target.value)}
                              className="pl-10 w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm sm:text-base"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Discount Preview */}
                      {productForm.price && productForm.discount.value && (
                        <div className="bg-gradient-to-br from-gray-50 to-white rounded-lg sm:rounded-xl p-4 sm:p-6 border border-gray-200">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 sm:mb-4 gap-2">
                            <div className="flex items-center space-x-1.5 sm:space-x-2">
                              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <h4 className="font-semibold text-gray-900 text-sm sm:text-base">Price Preview</h4>
                            </div>
                            <div className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium ${
                              calculateIsDiscountActive() 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {calculateIsDiscountActive() ? 'Active' : 'Inactive'}
                            </div>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4">
                            <div className="text-center p-3 sm:p-4 bg-white rounded-lg border border-gray-200">
                              <p className="text-xs sm:text-sm text-gray-600 mb-1">Original</p>
                              <p className="text-lg sm:text-xl font-semibold text-gray-900">
                                ${parseFloat(productForm.price).toFixed(2)}
                              </p>
                            </div>
                            <div className="text-center p-3 sm:p-4 bg-white rounded-lg border border-gray-200">
                              <p className="text-xs sm:text-sm text-gray-600 mb-1">Discount</p>
                              <p className="text-lg sm:text-xl font-semibold text-gray-900">
                                {productForm.discount.type === 'percentage' 
                                  ? `${productForm.discount.value}%` 
                                  : `-$${parseFloat(productForm.discount.value).toFixed(2)}`
                                }
                              </p>
                            </div>
                            <div className="text-center p-3 sm:p-4 bg-gray-900 rounded-lg sm:rounded-xl">
                              <p className="text-xs sm:text-sm text-gray-300 mb-1">Final Price</p>
                              <p className="text-xl sm:text-2xl font-semibold text-white">
                                ${calculateCurrentPrice().toFixed(2)}
                              </p>
                            </div>
                          </div>
                          <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs sm:text-sm gap-1 sm:gap-0">
                            <p className="text-emerald-700 flex items-center space-x-1">
                              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                              </svg>
                              <span>You save: ${(parseFloat(productForm.price) - calculateCurrentPrice()).toFixed(2)}</span>
                            </p>
                            <p className="text-blue-600 flex items-center space-x-1">
                              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span>Discount: {calculateDiscountPercentage()}%</span>
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Media */}
              {activeSection === 'media' && (
                <div className="space-y-6 sm:space-y-8">
                  <div className="space-y-4 sm:space-y-6">
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900">Product Images</h3>
                    </div>
                    
                    {/* Upload Area */}
                    <div className="border-2 border-dashed border-gray-200 rounded-lg sm:rounded-xl p-6 sm:p-8 md:p-12 text-center hover:border-gray-900/30">
                      <input
                        type="file"
                        multiple
                        accept="image/jpeg,image/jpg,image/png,image/webp"
                        onChange={handleImageUpload}
                        disabled={uploadingImages || productForm.images.length >= 8}
                        className="hidden"
                        id="image-upload"
                      />
                      <label htmlFor="image-upload" className="cursor-pointer block">
                        <div className="mb-3 sm:mb-4">
                          {uploadingImages ? (
                            <svg className="animate-spin w-8 h-8 sm:w-12 sm:h-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                          ) : (
                            <svg className="w-8 h-8 sm:w-12 sm:h-12 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          )}
                        </div>
                        <div className="space-y-1 sm:space-y-2">
                          <p className="font-medium text-gray-900 text-sm sm:text-base">
                            {uploadingImages ? 'Uploading...' : 'Drop images or click to browse'}
                          </p>
                          <p className="text-xs sm:text-sm text-gray-500">
                            PNG, JPG, WebP up to 5MB each
                          </p>
                        </div>
                      </label>
                    </div>

                    {/* Image Grid */}
                    {productForm.images.length > 0 && (
                      <div className="space-y-3 sm:space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1.5 sm:space-x-2">
                            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                            </svg>
                            <h4 className="font-medium text-gray-900 text-sm sm:text-base">Uploaded Images</h4>
                          </div>
                          <span className="text-xs sm:text-sm text-gray-500">
                            {productForm.images.length} of 8
                          </span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
                          {productForm.images.map((image, index) => (
                            <div key={index} className="relative group">
                              <div className="aspect-square overflow-hidden rounded-lg border-2 border-gray-100 group-hover:border-gray-300">
                                <img
                                  src={image.url || image}
                                  alt={`Preview ${index + 1}`}
                                  className="w-full h-full object-cover group-hover:scale-105"
                                />
                              </div>
                              {index === 0 && (
                                <div className="absolute top-1.5 left-1.5 bg-gray-900 text-white text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded flex items-center space-x-0.5 sm:space-x-1">
                                  <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                  </svg>
                                  <span>Primary</span>
                                </div>
                              )}
                              <button
                                type="button"
                                onClick={() => removeImage(index)}
                                className="absolute top-1.5 right-1.5 w-6 h-6 sm:w-7 sm:h-7 bg-white rounded-full opacity-100 sm:opacity-0 sm:group-hover:opacity-100 shadow-sm hover:shadow flex items-center justify-center"
                              >
                                <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Advanced */}
              {activeSection === 'advanced' && (
                <div className="space-y-6 sm:space-y-8">
                  <div className="space-y-4 sm:space-y-6">
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900">Product Details</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      <div className="space-y-1.5 sm:space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Weight (kg)</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                            </svg>
                          </div>
                          <input
                            type="text"
                            name="weight"
                            value={productForm.weight}
                            onChange={handleInputChange}
                            className="pl-10 w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm sm:text-base"
                            placeholder="0.5"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5 sm:space-y-2">
                        <label className="block text-sm font-medium text-gray-700">Dimensions</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                          </div>
                          <input
                            type="text"
                            name="dimensions"
                            value={productForm.dimensions}
                            onChange={handleInputChange}
                            className="pl-10 w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-sm sm:text-base"
                            placeholder="L × W × H (cm)"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-start space-x-2 sm:space-x-3 p-3 sm:p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                      <input
                        type="checkbox"
                        name="featured"
                        checked={productForm.featured}
                        onChange={handleInputChange}
                        className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900 border-gray-300 rounded focus:ring-gray-900 mt-0.5"
                      />
                      <div className="space-y-0.5 sm:space-y-1">
                        <label className="text-sm font-medium text-gray-900 cursor-pointer">
                          Feature this product
                        </label>
                        <p className="text-xs sm:text-sm text-gray-500">
                          Show on homepage and featured sections
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-white border-t border-gray-100 px-4 sm:px-6 md:px-8 py-4 sm:py-6">
            <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 sm:gap-0">
              <button
                type="button"
                onClick={handleClose}
                className="flex items-center space-x-2 px-4 sm:px-6 py-2.5 sm:py-3 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors duration-200 w-full sm:w-auto justify-center"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>Cancel</span>
              </button>
              <div className="flex items-center justify-between w-full sm:w-auto space-x-3">
                <div className="text-xs sm:text-sm text-gray-500 flex items-center space-x-1.5 sm:space-x-2">
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>
                    Step {sections.findIndex(s => s.id === activeSection) + 1} of {sections.length}
                  </span>
                </div>
                <button
                  type="submit"
                  onClick={handleSubmit}
                  disabled={loading || uploadingImages || productForm.images.length === 0}
                  className="flex items-center space-x-2 px-6 sm:px-8 py-2.5 sm:py-3 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 w-full sm:w-auto justify-center"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      {editingProduct ? (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      )}
                      <span>{editingProduct ? 'Update Product' : 'Create Product'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductModal