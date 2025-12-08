import React, { useState, useEffect } from 'react'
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
  const [isAddingToCart, setIsAddingToCart] = useState(false)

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

  // Price calculation remains the same
  const calculatePriceInfo = () => {
    if (!product) return null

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

    const now = new Date()
    let isDiscountActive = false
    let discountAmount = 0
    let discountPercentage = 0

    if (product.discount?.active) {
      const startDate = product.discount.startDate ? new Date(product.discount.startDate) : null
      const endDate = product.discount.endDate ? new Date(product.discount.endDate) : null

      if (startDate && endDate) {
        isDiscountActive = now >= startDate && now <= endDate
      } else {
        isDiscountActive = true
      }
    }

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

  const formatPrice = (price) => {
    return price.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    })
  }

  const priceInfo = calculatePriceInfo()
  
  const {
    currentPrice = 0,
    originalPrice = 0,
    discountPercentage = 0,
    isDiscountActive = false,
    hasActiveDiscount = false
  } = priceInfo || {}

  const subtotal = currentPrice * quantity
  const totalDiscount = hasActiveDiscount 
    ? (originalPrice - currentPrice) * quantity 
    : 0
  const totalWithoutDiscount = originalPrice * quantity

  // Quantity handlers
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

  const handleAddToCart = async () => {
    if (!product) return
    
    setIsAddingToCart(true)
    
    const productWithDiscount = {
      ...product,
      currentPrice,
      isDiscountActive,
      discountPercentage
    }
    
    for (let i = 0; i < quantity; i++) {
      addToCart(productWithDiscount)
    }
    
    await new Promise(resolve => setTimeout(resolve, 500)) // Simulate API call
    toast.success(`Added ${quantity} ${quantity === 1 ? 'item' : 'items'} to cart!`)
    setIsAddingToCart(false)
  }

  const handleBuyNow = async () => {
    await handleAddToCart()
    navigate('/cart')
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Image skeleton */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="h-96 bg-gray-200 rounded-lg mb-4"></div>
                  <div className="flex space-x-2">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-16 h-16 bg-gray-200 rounded-lg"></div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Details skeleton */}
              <div>
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="h-8 bg-gray-200 rounded mb-4"></div>
                  <div className="space-y-4">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-12 bg-gray-200 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="w-24 h-24 mx-auto mb-6 text-red-400">
              <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
            <p className="text-gray-600 mb-6">The product you're looking for doesn't exist or has been removed.</p>
            <button
              onClick={() => navigate('/products')}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all font-medium shadow-md hover:shadow-lg w-full"
            >
              Browse Products
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Enhanced Header with Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <button
              onClick={() => navigate('/')}
              className="hover:text-blue-600 transition-colors"
            >
              Home
            </button>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <button
              onClick={() => navigate('/products')}
              className="hover:text-blue-600 transition-colors"
            >
              Products
            </button>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-900 font-medium truncate max-w-xs">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Product Main Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
            {/* Left Column - Product Images */}
            <div>
              {/* Main Image */}
              <div className="bg-white rounded-2xl shadow-lg p-4 mb-6">
                <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden relative group">
                  <img
                    src={product.images?.[selectedImage] || '/api/placeholder/800/800'}
                    alt={product.name}
                    className="w-full h-full object-contain p-8 transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      e.target.src = '/api/placeholder/800/800'
                    }}
                  />
                  {hasActiveDiscount && (
                    <div className="absolute top-4 left-4">
                      <div className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                        -{discountPercentage}% OFF
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Thumbnail Images */}
              {product.images && product.images.length > 1 && (
                <div className="bg-white rounded-2xl shadow-lg p-4">
                  <h3 className="text-sm font-medium text-gray-700 mb-4">More Views</h3>
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                    {product.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`aspect-square rounded-lg overflow-hidden border-2 transition-all duration-200 transform hover:scale-105 ${
                          selectedImage === index 
                            ? 'border-blue-500 ring-2 ring-blue-200 shadow-md' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <img
                          src={image}
                          alt={`${product.name} view ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Product Details */}
            <div>
              <div className="bg-white rounded-2xl shadow-lg p-8">
                {/* Product Header */}
                <div className="mb-6 pb-6 border-b">
                  <div className="flex items-start justify-between mb-4">
                    <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
                    <button className="text-gray-400 hover:text-red-500 transition-colors">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                  </div>
                  
                  {/* Rating */}
                  {product.averageRating > 0 && (
                    <div className="flex items-center space-x-2 mb-4">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-5 h-5 ${
                              i < Math.floor(product.averageRating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">
                        {product.averageRating.toFixed(1)} ({product.reviewCount || 0} reviews)
                      </span>
                    </div>
                  )}

                  {/* Price Display */}
                  <div className="flex items-center flex-wrap gap-3">
                    <span className="text-4xl font-bold text-gray-900">
                      ${formatPrice(currentPrice)}
                    </span>
                    
                    {hasActiveDiscount && (
                      <>
                        <span className="text-2xl text-gray-400 line-through">
                          ${formatPrice(originalPrice)}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-red-50 to-pink-50 text-red-600 font-bold text-sm border border-red-200">
                          Save ${formatPrice(originalPrice - currentPrice)}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Product Description */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                  <p className="text-gray-600 leading-relaxed">{product.description}</p>
                </div>

                {/* Stock Status */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Availability</h3>
                    <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
                      product.stock > 0
                        ? product.stock <= 5
                          ? 'bg-yellow-50 text-yellow-800 border border-yellow-200'
                          : 'bg-green-50 text-green-800 border border-green-200'
                        : 'bg-red-50 text-red-800 border border-red-200'
                    }`}>
                      {product.stock > 0 
                        ? product.stock <= 5
                          ? `Low Stock: ${product.stock} left`
                          : 'In Stock'
                        : 'Out of Stock'}
                    </div>
                  </div>
                  
                  {product.stock > 0 && (
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all duration-500"
                        style={{ 
                          width: `${Math.min(100, (product.stock / 10) * 100)}%` 
                        }}
                      ></div>
                    </div>
                  )}
                </div>

                {/* Quantity Selector */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Quantity</h3>
                  <div className="flex items-center space-x-4">
                    {/* Quantity Control */}
                    <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden">
                      <button
                        onClick={handleQuantityDecrement}
                        disabled={product.stock === 0 || quantity <= 1}
                        className="w-12 h-12 flex items-center justify-center bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                      </button>
                      
                      <div className="w-20">
                        <input
                          type="text"
                          value={quantity}
                          onChange={handleQuantityInputChange}
                          onBlur={handleQuantityBlur}
                          disabled={product.stock === 0}
                          className="w-full h-12 text-center text-lg font-medium focus:outline-none disabled:bg-white"
                        />
                      </div>
                      
                      <button
                        onClick={handleQuantityIncrement}
                        disabled={product.stock === 0 || quantity >= Math.min(product.stock, 99)}
                        className="w-12 h-12 flex items-center justify-center bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>

                    {/* Stock Info */}
                    <div className="flex-1">
                      {product.stock > 0 && product.stock <= 5 && (
                        <div className="flex items-center text-sm text-amber-700 bg-amber-50 px-4 py-2 rounded-lg border border-amber-200">
                          <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          <span>Only {product.stock} left in stock - order soon!</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  <button
                    onClick={handleAddToCart}
                    disabled={product.stock === 0 || isAddingToCart}
                    className={`py-4 px-6 rounded-xl font-semibold transition-all flex items-center justify-center space-x-3 ${
                      product.stock > 0
                        ? 'bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border-2 border-blue-200 hover:from-blue-100 hover:to-blue-200 hover:border-blue-300 hover:shadow-md active:scale-95'
                        : 'bg-gray-100 text-gray-500 border-2 border-gray-300 cursor-not-allowed'
                    }`}
                  >
                    {isAddingToCart ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                        <span>Adding...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={handleBuyNow}
                    disabled={product.stock === 0}
                    className={`py-4 px-6 rounded-xl font-semibold transition-all flex items-center justify-center space-x-3 ${
                      product.stock > 0
                        ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-blue-800 active:scale-95'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 21h6" />
                    </svg>
                    <span>Buy Now</span>
                  </button>
                </div>

                {/* Product Info Grid */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-gray-500 mb-1">Category</div>
                    <div className="font-medium text-gray-900">{product.category}</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-gray-500 mb-1">SKU</div>
                    <div className="font-medium text-gray-900">{product.sku || 'N/A'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:hidden mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
              
              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal ({quantity} items)</span>
                  <span className="font-medium">${formatPrice(subtotal)}</span>
                </div>
                
                {hasActiveDiscount && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-${formatPrice(totalDiscount)}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                
                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-blue-600">${formatPrice(subtotal)}</span>
                  </div>
                </div>
              </div>
              
              {/* Buy Now Button for Mobile */}
              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className={`w-full py-4 rounded-xl font-semibold transition-all ${
                  product.stock > 0
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:shadow-lg'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail