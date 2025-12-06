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

  const calculateCurrentPrice = () => {
    if (!product?.discount?.active) return product?.price || 0

    const now = new Date()
    const startDate = product.discount.startDate ? new Date(product.discount.startDate) : null
    const endDate = product.discount.endDate ? new Date(product.discount.endDate) : null

    if (startDate && endDate) {
      const isActive = now >= startDate && now <= endDate
      if (!isActive) return product.price
    }

    if (product.discount.type === 'percentage') {
      return product.price * (1 - product.discount.value / 100)
    } else {
      return Math.max(0, product.price - product.discount.value)
    }
  }

  const currentPrice = calculateCurrentPrice()
  const hasActiveDiscount = currentPrice < product?.price
  const discountPercentage = hasActiveDiscount 
    ? Math.round((1 - currentPrice / product.price) * 100)
    : 0

  const isDiscountActive = () => {
    if (!product?.discount?.active) return false

    const now = new Date()
    const startDate = product.discount.startDate ? new Date(product.discount.startDate) : null
    const endDate = product.discount.endDate ? new Date(product.discount.endDate) : null

    if (startDate && endDate) {
      return now >= startDate && now <= endDate
    }

    return true
  }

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

  const handleAddToCart = () => {
    if (!product) return
    
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    toast.success(`Added ${quantity} ${quantity === 1 ? 'item' : 'items'} to cart!`)
  }

  const handleBuyNow = () => {
    handleAddToCart()
    navigate('/cart')
  }

  // Professional Checkout-style Icons
  const icons = {
    chevronLeft: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
    ),
    checkCircle: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
    ),
    truck: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
      </svg>
    ),
    shield: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    arrowRight: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
      </svg>
    ),
    tag: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A.997.997 0 012 10V5a3 3 0 013-3h5c.256 0 .512.098.707.293l7 7zM5 6a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
      </svg>
    ),
    star: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ),
    cart: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    creditCard: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
    lock: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    clock: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
      </svg>
    ),
    plus: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
      </svg>
    ),
    minus: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
      </svg>
    ),
    warning: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
      </svg>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center bg-white p-8 rounded-2xl shadow-lg max-w-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
          <button
            onClick={() => navigate('/products')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2 mx-auto"
          >
            {icons.chevronLeft}
            <span>Back to Products</span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            {icons.chevronLeft}
            <span>Back to Shopping</span>
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="flex items-center">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-semibold">
                  1
                </div>
                <div className="w-24 h-1 bg-blue-600 mx-2"></div>
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-semibold">
                  2
                </div>
                <div className="w-24 h-1 bg-gray-200 mx-2"></div>
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 text-gray-400 font-semibold">
                  3
                </div>
              </div>
            </div>
            <div className="flex justify-center text-sm">
              <div className="text-center w-32">
                <div className="font-medium text-blue-600">Product Details</div>
              </div>
              <div className="text-center w-32">
                <div className="font-medium text-gray-500">Shipping & Payment</div>
              </div>
              <div className="text-center w-32">
                <div className="font-medium text-gray-500">Confirmation</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Product Info */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
                <div className="p-6 border-b">
                  <h1 className="text-2xl font-bold text-gray-900">Product Details</h1>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Product Images */}
                    <div>
                      <div className="bg-gray-50 rounded-xl p-4 mb-4 relative">
                        <img
                          src={product.images?.[selectedImage] || '/api/placeholder/600/600'}
                          alt={product.name}
                          className="w-full h-80 object-contain rounded-lg"
                          onError={(e) => {
                            e.target.src = '/api/placeholder/600/600'
                          }}
                        />
                        {isDiscountActive() && (
                          <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                            -{discountPercentage}% OFF
                          </div>
                        )}
                        {product.featured && (
                          <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                            Featured
                          </div>
                        )}
                      </div>
                      
                      {product.images && product.images.length > 1 && (
                        <div className="flex space-x-2 overflow-x-auto">
                          {product.images.map((image, index) => (
                            <button
                              key={index}
                              onClick={() => setSelectedImage(index)}
                              className={`flex-shrink-0 w-16 h-16 border-2 rounded-lg overflow-hidden transition-all ${
                                selectedImage === index 
                                  ? 'border-blue-500 ring-2 ring-blue-200' 
                                  : 'border-gray-200 hover:border-gray-300'
                              }`}
                            >
                              <img
                                src={image}
                                alt={`${product.name} ${index + 1}`}
                                className="w-full h-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Product Details */}
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h2>
                      <p className="text-gray-600 mb-4">{product.description}</p>
                      
                      {/* Price Display */}
                      <div className="mb-6">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-3xl font-bold text-gray-900">
                            ${currentPrice.toFixed(2)}
                          </span>
                          {hasActiveDiscount && (
                            <span className="text-xl text-gray-400 line-through">
                              ${product.price.toFixed(2)}
                            </span>
                          )}
                        </div>
                        
                        {hasActiveDiscount && (
                          <div className="flex items-center space-x-2 text-sm">
                            <span className="px-2 py-1 bg-red-100 text-red-700 rounded">
                              Save {discountPercentage}%
                            </span>
                            <span className="text-gray-500 flex items-center">
                              {icons.clock}
                              <span className="ml-1">Limited time offer</span>
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Stock Status */}
                      <div className="mb-6">
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                          product.stock > 0
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                          <span className="ml-2">•</span>
                          <span className="ml-2">{product.stock} available</span>
                        </div>
                      </div>

                      {/* Clean Professional Quantity Selector */}
                      <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                          Quantity
                        </label>
                        <div className="space-y-4">
                          {/* Modern Quantity Input with +/- buttons */}
                          <div className="flex items-center">
                            {/* Decrement Button */}
                            <button
                              onClick={handleQuantityDecrement}
                              disabled={product.stock === 0 || quantity <= 1}
                              className={`inline-flex items-center justify-center w-12 h-12 rounded-l-lg border border-r-0 transition-all ${
                                product.stock === 0 || quantity <= 1
                                  ? 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed'
                                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 active:bg-gray-100'
                              }`}
                              aria-label="Decrease quantity"
                            >
                              {icons.minus}
                            </button>
                            
                            {/* Quantity Input */}
                            <div className="relative">
                              <input
                                type="text"
                                value={quantity}
                                onChange={handleQuantityInputChange}
                                onBlur={handleQuantityBlur}
                                disabled={product.stock === 0}
                                className="w-24 h-12 text-center border-y border-gray-300 text-gray-900 font-medium text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:text-gray-500"
                                aria-label="Quantity"
                              />
                              {/* Max quantity indicator - PROPER FONT SIZE */}
                              {product.stock > 0 && (
                                <div className="absolute -bottom-6 left-0 right-0 text-xs text-gray-500 text-center">
                                  Maximum: {Math.min(product.stock, 99)}
                                </div>
                              )}
                            </div>
                            
                            {/* Increment Button */}
                            <button
                              onClick={handleQuantityIncrement}
                              disabled={product.stock === 0 || quantity >= Math.min(product.stock, 99)}
                              className={`inline-flex items-center justify-center w-12 h-12 rounded-r-lg border border-l-0 transition-all ${
                                product.stock === 0 || quantity >= Math.min(product.stock, 99)
                                  ? 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed'
                                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 active:bg-gray-100'
                              }`}
                              aria-label="Increase quantity"
                            >
                              {icons.plus}
                            </button>
                          </div>

                          {/* Stock availability message - Clean Design */}
                          {product.stock > 0 && product.stock <= 10 && (
                            <div className="flex items-center text-sm text-amber-700 bg-amber-50 p-3 rounded-lg border border-amber-200">
                              {icons.warning}
                              <span className="ml-2">Only {product.stock} left in stock</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Product Specifications/Additional Info - MOVED CATEGORY TO BOTTOM */}
                      <div className="mt-8 pt-6 border-t border-gray-100">
                        <h3 className="text-sm font-medium text-gray-700 mb-4">Product Information</h3>
                        <div className="space-y-3">
                          {/* Category moved here - at the bottom */}
                          <div className="flex items-center text-gray-600">
                            {icons.tag}
                            <span className="ml-2 text-sm">
                              <span className="font-medium text-gray-700">Category:</span> {product.category}
                            </span>
                          </div>
                          
                          {product.averageRating > 0 && (
                            <div className="flex items-center text-gray-600">
                              {icons.star}
                              <span className="ml-2 text-sm">
                                <span className="font-medium text-gray-700">Rating:</span> {product.averageRating.toFixed(1)}/5.0
                              </span>
                            </div>
                          )}
                          
                          {product.brand && (
                            <div className="flex items-center text-gray-600">
                              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                              </svg>
                              <span className="ml-2 text-sm">
                                <span className="font-medium text-gray-700">Brand:</span> {product.brand}
                              </span>
                            </div>
                          )}
                          
                          {product.weight && (
                            <div className="flex items-center text-gray-600">
                              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                              </svg>
                              <span className="ml-2 text-sm">
                                <span className="font-medium text-gray-700">Weight:</span> {product.weight} kg
                              </span>
                            </div>
                          )}
                          
                          {product.dimensions && (
                            <div className="flex items-center text-gray-600">
                              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              <span className="ml-2 text-sm">
                                <span className="font-medium text-gray-700">Dimensions:</span> {product.dimensions}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security & Shipping Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex items-center mb-4">
                    <div className="text-green-600 mr-3">
                      {icons.shield}
                    </div>
                    <h3 className="text-lg font-semibold">Secure Purchase</h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Your payment information is encrypted and secure. We never share your details with third parties.
                  </p>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex items-center mb-4">
                    <div className="text-blue-600 mr-3">
                      {icons.truck}
                    </div>
                    <h3 className="text-lg font-semibold">Fast Shipping</h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Free standard shipping on orders over $50. Express delivery available for an additional fee.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                {/* Order Summary Card */}
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
                  <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
                    <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>
                  </div>
                  
                  <div className="p-6">
                    {/* Product Summary */}
                    <div className="flex items-start mb-6">
                      <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden mr-4">
                        <img
                          src={product.images?.[0] || '/api/placeholder/80/80'}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{product.name}</h3>
                        <p className="text-sm text-gray-500">Qty: {quantity}</p>
                        <p className="text-lg font-semibold text-gray-900">
                          ${(currentPrice * quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>

                    {/* Price Breakdown */}
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="font-medium">${(currentPrice * quantity).toFixed(2)}</span>
                      </div>
                      {hasActiveDiscount && (
                        <div className="flex justify-between text-sm">
                          <span className="text-green-600">Discount</span>
                          <span className="font-medium text-green-600">
                            -${((product.price - currentPrice) * quantity).toFixed(2)}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Shipping</span>
                        <span className="font-medium text-green-600">Free</span>
                      </div>
                      <div className="border-t pt-3 mt-3">
                        <div className="flex justify-between text-lg font-bold">
                          <span>Total</span>
                          <span className="text-blue-600">
                            ${(currentPrice * quantity).toFixed(2)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">Including all taxes</p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-4">
                      <button
                        onClick={handleBuyNow}
                        disabled={product.stock === 0}
                        className={`w-full py-4 px-6 rounded-xl font-semibold transition-all flex items-center justify-center space-x-2 ${
                          product.stock > 0
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        {icons.creditCard}
                        <span>Proceed to Checkout</span>
                        {icons.arrowRight}
                      </button>
                      
                      <button
                        onClick={handleAddToCart}
                        disabled={product.stock === 0}
                        className={`w-full py-4 px-6 rounded-xl font-semibold transition-colors flex items-center justify-center space-x-2 border-2 ${
                          product.stock > 0
                            ? 'border-blue-600 text-blue-600 hover:bg-blue-50'
                            : 'border-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        {icons.cart}
                        <span>Add to Cart</span>
                      </button>
                    </div>

                    {/* Security Badge */}
                    <div className="mt-6 pt-6 border-t">
                      <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                        {icons.lock}
                        <span>Secure SSL Encryption</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Customer Support */}
                <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl shadow-lg p-6 border">
                  <h3 className="font-semibold text-gray-900 mb-3">Need Help?</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                      <span>24/7 Customer Support</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      <span>30-Day Return Policy</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                      <span>Free Shipping Worldwide</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail