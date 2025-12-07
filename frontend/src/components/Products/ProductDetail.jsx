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

  // Icons
  const icons = {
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
    cart: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    star: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ),
    arrowRight: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
      </svg>
    ),
    check: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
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
            className="text-pink-600 hover:text-pink-800 transition-colors"
          >
            ← Back to Products
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      {/* Simple Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-700 hover:text-gray-900 transition-colors"
          >
            ← Back
          </button>
          <div className="text-2xl font-bold text-pink-600">JENS ICE</div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Product Image */}
            <div>
              <div className="relative">
                <div className="bg-white rounded-3xl shadow-xl p-8">
                  <img
                    src={product.images?.[selectedImage] || '/api/placeholder/600/600'}
                    alt={product.name}
                    className="w-full h-96 object-contain"
                    onError={(e) => {
                      e.target.src = '/api/placeholder/600/600'
                    }}
                  />
                </div>
                
                {/* Discount Badge */}
                {hasActiveDiscount && (
                  <div className="absolute top-6 left-6 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    SAVE {discountPercentage}%
                  </div>
                )}
              </div>
              
              {/* Image Thumbnails */}
              {product.images && product.images.length > 1 && (
                <div className="flex space-x-4 mt-6">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-16 h-16 border-2 rounded-xl overflow-hidden transition-all ${
                        selectedImage === index 
                          ? 'border-pink-500 ring-2 ring-pink-200' 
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

            {/* Right Column - Product Info */}
            <div>
              {/* Category/Food Type */}
              <div className="mb-4">
                <span className="text-pink-600 font-semibold">Ice Cream</span>
              </div>

              {/* Product Name */}
              <h1 className="text-4xl font-bold text-gray-900 mb-3">{product.name}</h1>
              
              {/* Tagline */}
              <p className="text-xl text-gray-600 mb-6">
                Berry sweet, berry fresh!
              </p>

              {/* Description */}
              <div className="mb-8">
                <p className="text-gray-700 leading-relaxed">
                  {product.description || "Strawberry ice cream made from real fruit pulp, blended into a creamy delight."}
                </p>
              </div>

              {/* Price Section */}
              <div className="mb-8">
                <div className="flex items-center gap-4 mb-2">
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
                  <div className="text-sm text-red-600 font-medium">
                    Limited time offer
                  </div>
                )}
              </div>

              {/* Quantity and Add to Cart */}
              <div className="mb-10">
                <div className="flex items-center gap-6">
                  {/* Quantity Selector */}
                  <div className="flex items-center border-2 border-pink-200 rounded-full p-1">
                    <button
                      onClick={handleQuantityDecrement}
                      disabled={product.stock === 0 || quantity <= 1}
                      className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${
                        product.stock === 0 || quantity <= 1
                          ? 'text-gray-300 cursor-not-allowed'
                          : 'text-pink-600 hover:bg-pink-50'
                      }`}
                    >
                      {icons.minus}
                    </button>
                    
                    <div className="w-12 text-center">
                      <span className="text-lg font-bold text-gray-900">{quantity}</span>
                    </div>
                    
                    <button
                      onClick={handleQuantityIncrement}
                      disabled={product.stock === 0 || quantity >= Math.min(product.stock, 99)}
                      className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${
                        product.stock === 0 || quantity >= Math.min(product.stock, 99)
                          ? 'text-gray-300 cursor-not-allowed'
                          : 'text-pink-600 hover:bg-pink-50'
                      }`}
                    >
                      {icons.plus}
                    </button>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    className={`flex-1 py-4 px-8 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-3 ${
                      product.stock > 0
                        ? 'bg-gradient-to-r from-pink-500 to-red-500 text-white hover:shadow-xl hover:scale-105'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {icons.cart}
                    <span>{product.stock > 0 ? 'Add to cart' : 'Out of Stock'}</span>
                    {icons.arrowRight}
                  </button>
                </div>
              </div>

              {/* Why You'll Love It Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Why You'll Love It</h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="text-green-500 mr-3 mt-1">
                      {icons.check}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Made from Real Fruit Pulp</div>
                      <p className="text-gray-600 text-sm">Fresh strawberries blended for authentic flavor</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="text-green-500 mr-3 mt-1">
                      {icons.check}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Creamy & Smooth Texture</div>
                      <p className="text-gray-600 text-sm">Perfectly churned for maximum creaminess</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="text-green-500 mr-3 mt-1">
                      {icons.check}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Naturally Sweetened</div>
                      <p className="text-gray-600 text-sm">Just the right amount of sweetness from natural sources</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Highlights */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4">
                    <div className="text-lg font-bold text-pink-600 mb-2">Premium Quality</div>
                    <div className="text-sm text-gray-600">Made with finest ingredients</div>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-lg font-bold text-pink-600 mb-2">Fresh Daily</div>
                    <div className="text-sm text-gray-600">Made fresh every morning</div>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-lg font-bold text-pink-600 mb-2">Free Delivery</div>
                    <div className="text-sm text-gray-600">On orders over $25</div>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-lg font-bold text-pink-600 mb-2">Scoop Ready</div>
                    <div className="text-sm text-gray-600">Perfect consistency</div>
                  </div>
                </div>
              </div>

              {/* Stock Status */}
              {product.stock > 0 && product.stock <= 10 && (
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                  <div className="flex items-center">
                    <span className="text-yellow-600 font-medium">
                      🚨 Hurry! Only {product.stock} left in stock
                    </span>
                  </div>
                </div>
              )}

              {/* Reviews Preview */}
              <div className="mt-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <div key={i}>
                        {icons.star}
                      </div>
                    ))}
                  </div>
                  <span className="text-gray-700 font-medium">4.8/5.0</span>
                  <span className="text-gray-500">(284 reviews)</span>
                </div>
                <button className="text-pink-600 hover:text-pink-800 font-medium transition-colors">
                  Read customer reviews →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-gradient-to-r from-pink-600 to-red-500 mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Ready for More Ice Cream?</h2>
            <p className="text-pink-100 mb-8 max-w-2xl mx-auto">
              Explore our full range of delicious flavors, from classic vanilla to exotic tropical blends.
            </p>
            <button
              onClick={() => navigate('/products')}
              className="bg-white text-pink-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-pink-50 transition-colors"
            >
              SHOP ALL FLAVORS
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail``