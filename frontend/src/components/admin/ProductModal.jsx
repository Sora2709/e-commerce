import React, { useState, useEffect } from 'react'
import { productService } from '../../services/productService'
import toast from 'react-hot-toast'

const ProductModal = ({ editingProduct, onClose, onSave, user }) => {
  const [loading, setLoading] = useState(false)
  const [uploadingImages, setUploadingImages] = useState(false)
  const [activeSection, setActiveSection] = useState('basic')
  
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
    { id: 'basic', label: 'Basic Info', icon: '📝' },
    { id: 'pricing', label: 'Pricing', icon: '💰' },
    { id: 'media', label: 'Media', icon: '🖼️' },
    { id: 'advanced', label: 'Advanced', icon: '⚙️' }
  ]

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-all duration-300"
        onClick={handleClose}
      />
      
      {/* Modal Container */}
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="relative bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
          {/* Header */}
          <div className="px-8 py-6 border-b border-gray-100 bg-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center text-white">
                  {editingProduct ? '✏️' : '➕'}
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900">
                    {editingProduct ? 'Edit Product' : 'New Product'}
                  </h2>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {editingProduct ? 'Update product details' : 'Add a new product to your catalog'}
                  </p>
                </div>
              </div>
              <button onClick={handleClose} className="p-2 hover:bg-gray-50 rounded-lg">
                ✕
              </button>
            </div>

            {/* Progress Steps */}
            <div className="mt-6">
              <div className="flex items-center space-x-2">
                {sections.map((section, index) => (
                  <React.Fragment key={section.id}>
                    <button
                      onClick={() => setActiveSection(section.id)}
                      className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg transition-all ${
                        activeSection === section.id
                          ? 'bg-gray-900 text-white'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      <span>{section.icon}</span>
                      <span className="text-sm font-medium">{section.label}</span>
                    </button>
                    {index < sections.length - 1 && <div className="w-6 text-center text-gray-300">→</div>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="px-8 py-6 max-h-[calc(100vh-200px)] overflow-y-auto">
            <form onSubmit={handleSubmit}>
              {/* Basic Information */}
              {activeSection === 'basic' && (
                <div className="space-y-8">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Product Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={productForm.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                        placeholder="Enter product name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                      <textarea
                        name="description"
                        required
                        value={productForm.description}
                        onChange={handleInputChange}
                        rows="4"
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                        placeholder="Describe your product in detail"
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900">Category & Brand</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                        <select
                          name="category"
                          required
                          value={productForm.category}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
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

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
                        <input
                          type="text"
                          name="brand"
                          value={productForm.brand}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                          placeholder="Brand name"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900">Specifications</h3>
                      <button
                        type="button"
                        onClick={addSpecification}
                        className="text-sm text-gray-600 hover:text-gray-900 px-3 py-1.5 hover:bg-gray-50 rounded-lg"
                      >
                        + Add
                      </button>
                    </div>

                    <div className="space-y-3">
                      {productForm.specifications.length === 0 ? (
                        <textarea
                          name="specifications"
                          value=""
                          onChange={handleSpecificationsChange}
                          rows="3"
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                          placeholder="Processor: Intel i7\nRAM: 16GB\nStorage: 512GB SSD"
                        />
                      ) : (
                        productForm.specifications.map((spec, index) => (
                          <div key={index} className="flex items-center space-x-3">
                            <input
                              type="text"
                              value={spec}
                              onChange={(e) => updateSpecification(index, e.target.value)}
                              className="flex-1 px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                              placeholder="Enter specification"
                            />
                            <button
                              type="button"
                              onClick={() => removeSpecification(index)}
                              className="p-2 text-gray-400 hover:text-red-500"
                            >
                              ✕
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Pricing & Stock */}
              {activeSection === 'pricing' && (
                <div className="space-y-8">
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900">Price & Stock</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Price ($)</label>
                        <input
                          type="text"
                          name="price"
                          required
                          value={productForm.price}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                          placeholder="0.00"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Stock Quantity</label>
                        <input
                          type="text"
                          name="stock"
                          required
                          value={productForm.stock}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                          placeholder="0"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">Discount Settings</h3>
                        <p className="text-sm text-gray-500">
                          {calculateIsDiscountActive() ? '✓ Discount is active' : 'Discount is inactive'}
                        </p>
                      </div>
                      <div className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                        calculateIsDiscountActive() 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {calculateIsDiscountActive() ? 'ACTIVE' : 'INACTIVE'}
                      </div>
                    </div>

                    <div className="space-y-6 pl-2 border-l-2 border-gray-100">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Discount Type</label>
                          <select
                            value={productForm.discount.type}
                            onChange={(e) => handleDiscountChange('type', e.target.value)}
                            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                          >
                            <option value="percentage">Percentage (%)</option>
                            <option value="fixed">Fixed Amount ($)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Discount Value</label>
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
                              className="pl-10 w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                              placeholder={productForm.discount.type === 'percentage' ? '10' : '5.00'}
                              min="0"
                              step={productForm.discount.type === 'percentage' ? '1' : '0.01'}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                          <input
                            type="date"
                            value={productForm.discount.startDate}
                            onChange={(e) => handleDiscountChange('startDate', e.target.value)}
                            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                          <input
                            type="date"
                            value={productForm.discount.endDate}
                            onChange={(e) => handleDiscountChange('endDate', e.target.value)}
                            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                          />
                        </div>
                      </div>

                      {/* Discount Preview */}
                      {productForm.price && productForm.discount.value && (
                        <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-200">
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="font-semibold text-gray-900">Price Preview</h4>
                            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                              calculateIsDiscountActive() 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {calculateIsDiscountActive() ? 'Active' : 'Inactive'}
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="text-center p-4 bg-white rounded-lg border border-gray-200">
                              <p className="text-sm text-gray-600 mb-1">Original</p>
                              <p className="text-xl font-semibold text-gray-900">
                                ${parseFloat(productForm.price).toFixed(2)}
                              </p>
                            </div>
                            <div className="text-center p-4 bg-white rounded-lg border border-gray-200">
                              <p className="text-sm text-gray-600 mb-1">Discount</p>
                              <p className="text-xl font-semibold text-gray-900">
                                {productForm.discount.type === 'percentage' 
                                  ? `${productForm.discount.value}%` 
                                  : `-$${parseFloat(productForm.discount.value).toFixed(2)}`
                                }
                              </p>
                            </div>
                            <div className="text-center p-4 bg-gray-900 rounded-lg">
                              <p className="text-sm text-gray-300 mb-1">Final Price</p>
                              <p className="text-2xl font-semibold text-white">
                                ${calculateCurrentPrice().toFixed(2)}
                              </p>
                            </div>
                          </div>
                          <div className="mt-4 flex items-center justify-between text-sm">
                            <p className="text-emerald-700">
                              You save: ${(parseFloat(productForm.price) - calculateCurrentPrice()).toFixed(2)}
                            </p>
                            <p className="text-blue-600">
                              Discount: {calculateDiscountPercentage()}%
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
                <div className="space-y-8">
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900">Product Images</h3>
                    
                    {/* Upload Area */}
                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-12 text-center hover:border-gray-900/30">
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
                        <div className="mb-4">
                          {uploadingImages ? (
                            <div className="animate-spin w-12 h-12 mx-auto border-4 border-gray-200 border-t-gray-900 rounded-full" />
                          ) : (
                            <div className="w-12 h-12 mx-auto text-gray-400">🖼️</div>
                          )}
                        </div>
                        <div className="space-y-2">
                          <p className="font-medium text-gray-900">
                            {uploadingImages ? 'Uploading...' : 'Drop images or click to browse'}
                          </p>
                          <p className="text-sm text-gray-500">
                            PNG, JPG, WebP up to 5MB each
                          </p>
                        </div>
                      </label>
                    </div>

                    {/* Image Grid */}
                    {productForm.images.length > 0 && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-gray-900">Uploaded Images</h4>
                          <span className="text-sm text-gray-500">
                            {productForm.images.length} of 8
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
                                <div className="absolute top-2 left-2 bg-gray-900 text-white text-xs px-2 py-1 rounded">
                                  Primary
                                </div>
                              )}
                              <button
                                type="button"
                                onClick={() => removeImage(index)}
                                className="absolute top-2 right-2 w-7 h-7 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow-sm"
                              >
                                ✕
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
                <div className="space-y-8">
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900">Product Details</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                        <input
                          type="text"
                          name="weight"
                          value={productForm.weight}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                          placeholder="0.5"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Dimensions</label>
                        <input
                          type="text"
                          name="dimensions"
                          value={productForm.dimensions}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                          placeholder="L × W × H (cm)"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                      <input
                        type="checkbox"
                        name="featured"
                        checked={productForm.featured}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-gray-900 border-gray-300 rounded focus:ring-gray-900 mt-0.5"
                      />
                      <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-900 cursor-pointer">
                          Feature this product
                        </label>
                        <p className="text-sm text-gray-500">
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
          <div className="sticky bottom-0 bg-white border-t border-gray-100 px-8 py-6">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={handleClose}
                className="flex items-center space-x-2 px-6 py-3 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg"
              >
                Cancel
              </button>
              <div className="flex items-center space-x-3">
                <div className="text-sm text-gray-500">
                  Step {sections.findIndex(s => s.id === activeSection) + 1} of {sections.length}
                </div>
                <button
                  type="submit"
                  onClick={handleSubmit}
                  disabled={loading || uploadingImages || productForm.images.length === 0}
                  className="flex items-center space-x-2 px-8 py-3 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      {editingProduct ? 'Update Product' : 'Create Product'}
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