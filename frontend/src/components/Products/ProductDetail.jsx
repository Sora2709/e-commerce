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

  // Simplified Icons
  const icons = {
    chevronLeft: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
    ),
    arrowRight: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Product Image */}
            <div>
              <div className="bg-white rounded-lg shadow-sm border overflow-hidden mb-6">
                <div className="relative">
                  <img
                    src={product.images?.[selectedImage] || '/api/placeholder/600/600'}
                    alt={product.name}
                    className="w-full h-auto object-contain rounded-lg"
                    onError={(e) => {
                      e.target.src = '/api/placeholder/600/600'
                    }}
                  />
                  {isDiscountActive() && (
                    <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded text-sm font-bold">
                      -{discountPercentage}% OFF
                    </div>
                  )}
                </div>
                
                {product.images && product.images.length > 1 && (
                  <div className="flex space-x-2 overflow-x-auto p-4 border-t">
                    {product.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`flex-shrink-0 w-16 h-16 border rounded overflow-hidden transition-all ${
                          selectedImage === index 
                            ? 'border-blue-500 ring-1 ring-blue-300' 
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
            </div>

            {/* Right Column - Product Details */}
            <div>
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                <p className="text-gray-600 mb-4">{product.description}</p>
                
                {/* Category - Simple Text */}
                <div className="mb-6">
                  <span className="text-gray-700">Category: {product.category}</span>
                </div>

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
                    {product.stock > 0 && (
                      <>
                        <span className="ml-2">•</span>
                        <span className="ml-2">{product.stock} available</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Quantity Selector */}
                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Quantity
                  </label>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <button
                        onClick={handleQuantityDecrement}
                        disabled={product.stock === 0 || quantity <= 1}
                        className={`inline-flex items-center justify-center w-12 h-12 border border-r-0 ${
                          product.stock === 0 || quantity <= 1
                            ? 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                        }`}
                        aria-label="Decrease quantity"
                      >
                        {icons.minus}
                      </button>
                      
                      <input
                        type="text"
                        value={quantity}
                        onChange={handleQuantityInputChange}
                        onBlur={handleQuantityBlur}
                        disabled={product.stock === 0}
                        className="w-24 h-12 text-center border-y border-gray-300 text-gray-900 font-medium text-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:text-gray-500"
                        aria-label="Quantity"
                      />
                      
                      <button
                        onClick={handleQuantityIncrement}
                        disabled={product.stock === 0 || quantity >= Math.min(product.stock, 99)}
                        className={`inline-flex items-center justify-center w-12 h-12 border border-l-0 ${
                          product.stock === 0 || quantity >= Math.min(product.stock, 99)
                            ? 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                        }`}
                        aria-label="Increase quantity"
                      >
                        {icons.plus}
                      </button>
                    </div>

                    {product.stock > 0 && product.stock <= 10 && (
                      <div className="flex items-center text-sm text-amber-700 bg-amber-50 p-3 rounded border border-amber-200">
                        {icons.warning}
                        <span className="ml-2">Only {product.stock} left in stock</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-4 mb-8">
                  <button
                    onClick={handleBuyNow}
                    disabled={product.stock === 0}
                    className={`w-full py-4 px-6 font-semibold transition-all flex items-center justify-center space-x-2 ${
                      product.stock > 0
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <span>BUY NOW</span>
                  </button>
                  
                  <button
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    className={`w-full py-4 px-6 font-semibold transition-colors border ${
                      product.stock > 0
                        ? 'border-blue-600 text-blue-600 hover:bg-blue-50'
                        : 'border-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    Add to Cart
                  </button>
                </div>

                {/* Other Products Section */}
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Other Products</h3>
                  <div className="space-y-3">
                    {/* Example Product 1 */}
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <div>
                        <div className="font-medium">PRODUCT NAME</div>
                        <div className="text-sm text-gray-500">$PRICE</div>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        View →
                      </button>
                    </div>
                    
                    {/* Example Product 2 */}
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <div>
                        <div className="font-medium">ANOTHER PRODUCT</div>
                        <div className="text-sm text-gray-500">$PRICE</div>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        View →
                      </button>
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