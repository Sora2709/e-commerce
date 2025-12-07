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

  // Simple Icons
  const icons = {
    star: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ),
    check: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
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
    arrowRight: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
      </svg>
    ),
    cart: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
          <button
            onClick={() => navigate('/products')}
            className="text-pink-600 hover:text-pink-800 font-medium transition-colors"
          >
            Back to Products
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      {/* Simple Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={() => navigate('/products')}
            className="text-gray-600 hover:text-gray-900 transition-colors flex items-center"
          >
            ← Back to Shop
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Product Image */}
            <div>
              <div className="bg-white rounded-3xl p-8 shadow-lg">
                <img
                  src={product.images?.[selectedImage] || '/api/placeholder/600/600'}
                  alt={product.name}
                  className="w-full h-96 object-contain"
                  onError={(e) => {
                    e.target.src = '/api/placeholder/600/600'
                  }}
                />
              </div>
              
              {product.images && product.images.length > 1 && (
                <div className="flex space-x-4 mt-6">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-16 h-16 rounded-xl overflow-hidden transition-all transform hover:scale-105 ${
                        selectedImage === index 
                          ? 'ring-4 ring-pink-300' 
                          : 'ring-2 ring-gray-200 hover:ring-gray-300'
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

            {/* Right Column - Product Info */}
            <div>
              {/* Category/Flavor Tag */}
              <div className="mb-4">
                <span className="inline-block px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-semibold">
                  {product.category || product.flavor || 'Premium'}
                </span>
              </div>

              {/* Product Name */}
              <h1 className="text-5xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              {/* Catchphrase */}
              <div className="mb-6">
                <p className="text-2xl font-semibold text-pink-600 italic">
                  {product.tagline || "Berry sweet, berry fresh!"}
                </p>
              </div>

              {/* Description */}
              <div className="mb-8">
                <p className="text-lg text-gray-700 leading-relaxed">
                  {product.description || "Strawberry ice cream made from real fruit pulp, blended into a creamy delight."}
                </p>
              </div>

              {/* Price Section */}
              <div className="mb-8 bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-baseline mb-2">
                  <span className="text-4xl font-bold text-gray-900 mr-4">
                    ${currentPrice.toFixed(2)}
                  </span>
                  {hasActiveDiscount && (
                    <span className="text-2xl text-gray-400 line-through">
                      ${product.price.toFixed(2)}
                    </span>
                  )}
                </div>
                
                {hasActiveDiscount && (
                  <div className="inline-block px-4 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold">
                    Save ${(product.price - currentPrice).toFixed(2)}
                  </div>
                )}
              </div>

              {/* Quantity Selector */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Quantity
                </label>
                <div className="flex items-center bg-white rounded-xl shadow-sm p-1">
                  <button
                    onClick={handleQuantityDecrement}
                    disabled={product.stock === 0 || quantity <= 1}
                    className={`w-12 h-12 flex items-center justify-center rounded-l-lg transition-colors ${
                      product.stock === 0 || quantity <= 1
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {icons.minus}
                  </button>
                  
                  <div className="relative">
                    <input
                      type="text"
                      value={quantity}
                      onChange={handleQuantityInputChange}
                      onBlur={handleQuantityBlur}
                      disabled={product.stock === 0}
                      className="w-16 h-12 text-center border-0 text-gray-900 text-xl font-bold focus:outline-none bg-white"
                    />
                  </div>
                  
                  <button
                    onClick={handleQuantityIncrement}
                    disabled={product.stock === 0 || quantity >= Math.min(product.stock, 99)}
                    className={`w-12 h-12 flex items-center justify-center rounded-r-lg transition-colors ${
                      product.stock === 0 || quantity >= Math.min(product.stock, 99)
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {icons.plus}
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <div className="mb-8">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`w-full py-4 text-lg font-semibold rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 ${
                    product.stock > 0
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:from-pink-600 hover:to-rose-600 shadow-lg hover:shadow-xl transform hover:-translate-y-1'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {icons.cart}
                  <span>Add to cart</span>
                  {icons.arrowRight}
                </button>
              </div>

              {/* "Why You'll Love it" Section */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-2">
                  Why You'll Love it
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start p-4 bg-white rounded-xl shadow-sm">
                    <div className="text-green-500 mr-3 mt-1">
                      {icons.check}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Made with Real Fruit</div>
                      <div className="text-sm text-gray-600">Fresh strawberry pulp in every scoop</div>
                    </div>
                  </div>
                  <div className="flex items-start p-4 bg-white rounded-xl shadow-sm">
                    <div className="text-green-500 mr-3 mt-1">
                      {icons.check}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Creamy Texture</div>
                      <div className="text-sm text-gray-600">Perfectly smooth and rich consistency</div>
                    </div>
                  </div>
                  <div className="flex items-start p-4 bg-white rounded-xl shadow-sm">
                    <div className="text-green-500 mr-3 mt-1">
                      {icons.check}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">No Artificial Colors</div>
                      <div className="text-sm text-gray-600">Natural color from real strawberries</div>
                    </div>
                  </div>
                  <div className="flex items-start p-4 bg-white rounded-xl shadow-sm">
                    <div className="text-green-500 mr-3 mt-1">
                      {icons.check}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Perfectly Sweet</div>
                      <div className="text-sm text-gray-600">Just the right amount of sweetness</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Details */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Product Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-600">Flavor</span>
                    <span className="font-semibold text-gray-900">{product.name}</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-600">Net Weight</span>
                    <span className="font-semibold text-gray-900">500ml</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-600">Storage</span>
                    <span className="font-semibold text-gray-900">Keep Frozen (-18°C)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Ingredients</span>
                    <span className="font-semibold text-gray-900">Milk, Cream, Sugar, Strawberries</span>
                  </div>
                </div>
              </div>

              {/* Rating Section */}
              {product.averageRating > 0 && (
                <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl">
                  <div className="flex items-center">
                    <div className="text-yellow-400 flex mr-3">
                      {[...Array(5)].map((_, i) => (
                        <div key={i}>{icons.star}</div>
                      ))}
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">{product.averageRating?.toFixed(1)}</div>
                      <div className="text-gray-600">Based on {product.numReviews || 453} reviews</div>
                    </div>
                  </div>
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