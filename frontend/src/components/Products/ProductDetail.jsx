import React, { useState, useEffect, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { productService } from '../../services/productService'
import toast from 'react-hot-toast'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { user } = useAuth()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    try {
      setLoading(true)
      const productData = await productService.getProduct(id)
      setProduct(productData)
    } catch (error) {
      console.error('Error fetching product:', error)
      toast.error('Product not found')
      navigate('/products')
    } finally {
      setLoading(false)
    }
  }

  // ========== CALCULATE PRICE INFORMATION ==========
  const calculatePriceInfo = () => {
    if (!product) return null

    // Use server-side virtual fields if available
    if (product.currentPrice !== undefined && product.isDiscountActive !== undefined) {
      const discountAmount = product.price - product.currentPrice
      const discountPercentage = product.isDiscountActive && product.discountPercentage 
        ? product.discountPercentage 
        : Math.round((discountAmount / product.price) * 100)
      
      return {
        currentPrice: product.currentPrice,
        originalPrice: product.price,
        discountAmount,
        discountPercentage,
        isDiscountActive: product.isDiscountActive,
        hasActiveDiscount: product.isDiscountActive
      }
    }

    // Fallback to client-side calculation
    const now = new Date()
    let isDiscountActive = false
    let discountAmount = 0
    let discountPercentage = 0

    // Check if discount is active
    if (product.discount?.active) {
      const startDate = product.discount.startDate ? new Date(product.discount.startDate) : null
      const endDate = product.discount.endDate ? new Date(product.discount.endDate) : null

      if (startDate && endDate) {
        isDiscountActive = now >= startDate && now <= endDate
      } else {
        isDiscountActive = true
      }
    }

    // Calculate discount amount
    if (isDiscountActive && product.discount) {
      if (product.discount.type === 'percentage') {
        discountAmount = product.price * (product.discount.value / 100)
        discountPercentage = product.discount.value
      } else {
        discountAmount = product.discount.value
        discountPercentage = Math.round((discountAmount / product.price) * 100)
      }
    }

    const currentPrice = isDiscountActive 
      ? Math.max(0, product.price - discountAmount)
      : product.price

    return {
      currentPrice,
      originalPrice: product.price,
      discountAmount,
      discountPercentage,
      isDiscountActive,
      hasActiveDiscount: isDiscountActive && discountAmount > 0
    }
  }

  // ========== FORMAT PRICE WITH COMMAS ==========
  const formatPrice = (price) => {
    return price.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })
  }

  const priceInfo = calculatePriceInfo()
  
  // Extract values with safe defaults
  const {
    currentPrice = 0,
    originalPrice = 0,
    discountPercentage = 0,
    isDiscountActive = false,
    hasActiveDiscount = false
  } = priceInfo || {}

  // Calculate subtotal
  const subtotal = currentPrice * quantity
  const totalDiscount = hasActiveDiscount 
    ? (originalPrice - currentPrice) * quantity 
    : 0

  // ========== HANDLERS ==========
  const handleQuantityChange = (newQuantity) => {
    if (!product) return
    
    const maxQuantity = Math.min(product.stock, 99)
    const validatedQuantity = Math.max(1, Math.min(newQuantity, maxQuantity))
    setQuantity(validatedQuantity)
  }

  const handleQuantityIncrement = () => {
    if (product?.stock === 0) return
    const maxQuantity = Math.min(product.stock, 99)
    if (quantity < maxQuantity) {
      setQuantity(prev => Math.min(prev + 1, maxQuantity))
    } else {
      toast.error(`Maximum available quantity is ${maxQuantity}`)
    }
  }

  const handleQuantityDecrement = () => {
    if (product?.stock === 0) return
    if (quantity > 1) {
      setQuantity(prev => Math.max(1, prev - 1))
    }
  }

  const handleQuantityInputChange = (e) => {
    if (!product) return
    
    const value = e.target.value.replace(/[^0-9]/g, '')
    if (value === '') {
      setQuantity(1)
      return
    }
    
    const numValue = parseInt(value, 10)
    const maxQuantity = Math.min(product.stock, 99)
    
    if (numValue > maxQuantity) {
      toast.error(`Maximum available quantity is ${maxQuantity}`)
      setQuantity(maxQuantity)
    } else if (numValue < 1) {
      setQuantity(1)
    } else {
      setQuantity(numValue)
    }
  }

  const handleQuantityBlur = (e) => {
    if (!product) return
    
    const value = e.target.value
    if (value === '' || parseInt(value, 10) < 1) {
      setQuantity(1)
    }
  }

  const handleAddToCart = () => {
    if (!product) return
    
    // Pass the product with current price to cart
    const productWithDiscount = {
      ...product,
      currentPrice,
      isDiscountActive,
      discountPercentage
    }
    
    for (let i = 0; i < quantity; i++) {
      addToCart(productWithDiscount)
    }
    toast.success(`Added ${quantity} ${quantity === 1 ? 'item' : 'items'} to cart!`)
  }

  const handleBuyNow = () => {
    handleAddToCart()
    navigate('/cart')
  }

  // Memoized stock status
  const stockStatus = useMemo(() => {
    if (!product) return { text: '', className: '', icon: '' }
    
    if (product.stock === 0) {
      return {
        text: 'Out of Stock',
        className: 'bg-red-50 text-red-700 border-red-200',
        icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
      }
    } else if (product.stock <= 5) {
      return {
        text: `Low Stock (${product.stock} left)`,
        className: 'bg-amber-50 text-amber-700 border-amber-200',
        icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z'
      }
    } else {
      return {
        text: 'In Stock',
        className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        icon: 'M5 13l4 4L19 7'
      }
    }
  }, [product])

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="flex justify-center items-center h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center bg-gray-50 p-8 rounded-2xl shadow-lg max-w-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
          <button
            onClick={() => navigate('/products')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2 mx-auto"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Products</span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-4 lg:py-6">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 transition-colors group"
        >
          <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Products
        </button>
      </div>

      <div className="container mx-auto px-4 py-2">
        <div className="max-w-7xl mx-auto">
          {/* Product Main Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left Column - Images */}
            <div>
              {/* Main Image */}
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 mb-4 shadow-sm">
                <div className="relative aspect-square overflow-hidden rounded-xl bg-white">
                  <img
                    src={product.images?.[selectedImage] || '/api/placeholder/800/800'}
                    alt={product.name}
                    className="w-full h-full object-contain transition-transform duration-500 hover:scale-105"
                    onError={(e) => {
                      e.target.src = '/api/placeholder/800/800'
                    }}
                  />
                  
                  {/* Discount Badge */}
                  {hasActiveDiscount && (
                    <div className="absolute top-4 left-4">
                      <span className="px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg transform hover:scale-105 transition-transform">
                        -{discountPercentage}% OFF
                      </span>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Thumbnails */}
              {product.images && product.images.length > 1 && (
                <div className="flex space-x-3 overflow-x-auto py-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 w-20 h-20 border-2 rounded-xl overflow-hidden transition-all duration-200 ${
                        selectedImage === index 
                          ? 'border-blue-500 ring-2 ring-blue-100 shadow-md scale-105' 
                          : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-200"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column - Product Info */}
            <div>
              {/* Category & Rating */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                {product.category && (
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border border-blue-200">
                    {product.category}
                  </span>
                )}
                
                {product.averageRating > 0 && (
                  <div className="flex items-center gap-2 bg-gradient-to-r from-amber-50 to-amber-100 px-3 py-1.5 rounded-full border border-amber-200">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.averageRating)
                              ? 'text-amber-500'
                              : 'text-amber-300'
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm font-medium text-amber-800">
                      {product.averageRating.toFixed(1)}
                    </span>
                    <span className="text-xs text-amber-700">
                      ({product.numReviews || 0} reviews)
                    </span>
                  </div>
                )}
              </div>

              {/* Product Name */}
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                {product.name}
              </h1>

              {/* Product Description */}
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                {product.description || "This premium product offers exceptional quality and value for your needs."}
              </p>

              {/* Price Section */}
              <div className="mb-6">
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-4xl font-bold text-gray-900">
                    ${formatPrice(currentPrice)}
                  </span>
                  {hasActiveDiscount && (
                    <div className="flex flex-col">
                      <span className="text-xl text-gray-400 line-through">
                        ${formatPrice(originalPrice)}
                      </span>
                      <span className="text-sm text-red-600 font-semibold">
                        Save ${formatPrice(originalPrice - currentPrice)}
                      </span>
                    </div>
                  )}
                </div>
                
                {/* Stock Status */}
                <div className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border ${stockStatus.className} shadow-sm`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stockStatus.icon} />
                  </svg>
                  <span className="font-medium">{stockStatus.text}</span>
                </div>
              </div>

              {/* ========== BEAUTIFUL QUANTITY SELECTOR ========== */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-semibold text-gray-700">
                    Quantity
                  </label>
                  {product.stock > 0 && (
                    <span className="text-xs text-gray-500">
                      Available: {product.stock} units
                    </span>
                  )}
                </div>
                
                {/* Modern Quantity Selector */}
                <div className="flex items-center max-w-xs">
                  {/* Decrement Button */}
                  <button
                    onClick={handleQuantityDecrement}
                    disabled={product.stock === 0 || quantity <= 1}
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-l-2xl border transition-all duration-200 ${
                      product.stock === 0 || quantity <= 1
                        ? 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:text-gray-900 active:bg-gray-100 active:scale-95'
                    }`}
                    aria-label="Decrease quantity"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  </button>
                  
                  {/* Quantity Display */}
                  <div className="relative flex-1 h-12">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold text-gray-900">
                        {quantity}
                      </span>
                    </div>
                    
                    {/* Hidden input for keyboard input */}
                    <input
                      type="text"
                      value={quantity}
                      onChange={handleQuantityInputChange}
                      onBlur={handleQuantityBlur}
                      disabled={product.stock === 0}
                      className="w-full h-12 text-center border-y border-gray-300 text-transparent bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:text-gray-500"
                      aria-label="Quantity"
                    />
                  </div>
                  
                  {/* Increment Button */}
                  <button
                    onClick={handleQuantityIncrement}
                    disabled={product.stock === 0 || quantity >= Math.min(product.stock, 99)}
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-r-2xl border transition-all duration-200 ${
                      product.stock === 0 || quantity >= Math.min(product.stock, 99)
                        ? 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:text-gray-900 active:bg-gray-100 active:scale-95'
                    }`}
                    aria-label="Increase quantity"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
                
                {/* Quantity Progress Bar */}
                {product.stock > 0 && (
                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Quantity</span>
                      <span>{quantity} / {Math.min(product.stock, 99)}</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-300"
                        style={{ width: `${(quantity / Math.min(product.stock, 99)) * 100}%` }}
                      />
                    </div>
                    <div className="text-xs text-gray-500 mt-1 flex justify-between">
                      <span>Min: 1</span>
                      <span>Max: {Math.min(product.stock, 99)}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12 max-w-md">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`flex-1 py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-3 group ${
                    product.stock > 0
                      ? 'bg-gradient-to-r from-gray-900 to-gray-800 text-white hover:from-gray-800 hover:to-gray-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <svg className="w-5 h-5 transform group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <span className="group-hover:translate-x-1 transition-transform">Add to Cart</span>
                </button>
                
                <button
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                  className={`flex-1 py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-3 group ${
                    product.stock > 0
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <svg className="w-5 h-5 transform group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  <span className="group-hover:translate-x-1 transition-transform">Buy Now</span>
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 max-w-2xl">
                <div className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-blue-200 hover:bg-blue-50/50 transition-all duration-200 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 group-hover:text-blue-700">Free Shipping</div>
                    <div className="text-sm text-gray-500">On orders over $50</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-green-200 hover:bg-green-50/50 transition-all duration-200 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 group-hover:text-green-700">Secure Payment</div>
                    <div className="text-sm text-gray-500">100% secure</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-amber-200 hover:bg-amber-50/50 transition-all duration-200 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 group-hover:text-amber-700">24/7 Support</div>
                    <div className="text-sm text-gray-500">Always here to help</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-purple-200 hover:bg-purple-50/50 transition-all duration-200 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H6a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 group-hover:text-purple-700">30-Day Return</div>
                    <div className="text-sm text-gray-500">Easy returns policy</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details Tabs */}
          <div className="mt-12 lg:mt-16 border-t border-gray-200 pt-8">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8">
                {['description', 'specifications', 'reviews'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-4 px-1 font-medium text-sm border-b-2 transition-all duration-200 ${
                      activeTab === tab
                        ? 'border-blue-600 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </nav>
            </div>

            <div className="py-8">
              {activeTab === 'description' && (
                <div className="prose max-w-none">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Product Description</h3>
                  <p className="text-gray-600 mb-6">
                    {product.longDescription || product.description || 'This premium product is designed with the highest quality materials and craftsmanship. Each item undergoes rigorous quality control to ensure it meets our standards and your expectations.'}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900">Key Features</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-600">Premium quality materials</span>
                        </li>
                        <li className="flex items-start">
                          <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-600">Long-lasting durability</span>
                        </li>
                        <li className="flex items-start">
                          <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-600">Easy to use and maintain</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900">What's Included</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <svg className="w-5 h-5 text-blue-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-gray-600">Product unit</span>
                        </li>
                        <li className="flex items-start">
                          <svg className="w-5 h-5 text-blue-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-gray-600">User manual</span>
                        </li>
                        <li className="flex items-start">
                          <svg className="w-5 h-5 text-blue-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-gray-600">Warranty card</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 'specifications' && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Specifications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex justify-between py-3 border-b border-gray-200">
                        <span className="text-gray-600">Brand</span>
                        <span className="font-medium text-gray-900">{product.brand || 'Premium Brand'}</span>
                      </div>
                      <div className="flex justify-between py-3 border-b border-gray-200">
                        <span className="text-gray-600">Model</span>
                        <span className="font-medium text-gray-900">{product.model || 'Standard'}</span>
                      </div>
                      <div className="flex justify-between py-3 border-b border-gray-200">
                        <span className="text-gray-600">Weight</span>
                        <span className="font-medium text-gray-900">{product.weight || '1.5 kg'}</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between py-3 border-b border-gray-200">
                        <span className="text-gray-600">Dimensions</span>
                        <span className="font-medium text-gray-900">{product.dimensions || '10 x 5 x 3 cm'}</span>
                      </div>
                      <div className="flex justify-between py-3 border-b border-gray-200">
                        <span className="text-gray-600">Material</span>
                        <span className="font-medium text-gray-900">{product.material || 'Premium Materials'}</span>
                      </div>
                      <div className="flex justify-between py-3 border-b border-gray-200">
                        <span className="text-gray-600">Color</span>
                        <span className="font-medium text-gray-900">{product.color || 'As shown'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 'reviews' && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Customer Reviews</h3>
                  {product.numReviews > 0 ? (
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="text-4xl font-bold">{product.averageRating.toFixed(1)}</div>
                        <div>
                          <div className="flex items-center mb-1">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`w-5 h-5 ${
                                  i < Math.floor(product.averageRating)
                                    ? 'text-amber-500'
                                    : 'text-amber-300'
                                }`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                          <div className="text-sm text-gray-600">
                            Based on {product.numReviews} reviews
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <div className="text-gray-400 mb-4">No reviews yet</div>
                      <p className="text-gray-600">Be the first to review this product!</p>
                      <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        Write a Review
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail