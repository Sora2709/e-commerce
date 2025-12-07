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
    chevronLeft: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
    ),
    star: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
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
    download: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
    bookmark: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
      </svg>
    ),
    pages: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    format: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    language: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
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
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center px-4">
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            {icons.chevronLeft}
            <span>Back to Books</span>
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Book Cover and Basic Info */}
            <div className="space-y-8">
              {/* Main Book Display */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                {/* Book Cover Container */}
                <div className="relative mb-8">
                  <div className="relative w-full max-w-sm mx-auto">
                    {/* Book Cover Image */}
                    <div className="relative aspect-[3/4] w-full max-w-sm mx-auto bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl shadow-2xl overflow-hidden">
                      <img
                        src={product.images?.[0] || '/api/placeholder/400/600'}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = '/api/placeholder/400/600'
                        }}
                      />
                      
                      {/* Badge - Top Right */}
                      {isDiscountActive() && (
                        <div className="absolute top-4 right-4">
                          <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-lg font-bold shadow-lg transform rotate-3">
                            {discountPercentage}% OFF
                          </div>
                        </div>
                      )}
                      
                      {/* Type Badge - Top Left */}
                      <div className="absolute top-4 left-4">
                        <div className="bg-white/90 backdrop-blur-sm text-blue-600 px-4 py-2 rounded-lg font-bold shadow-lg">
                          {product.category || 'E-Book'}
                        </div>
                      </div>
                      
                      {/* Decorative Corner */}
                      <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-full"></div>
                    </div>
                    
                    {/* Decorative Elements */}
                    <div className="absolute -left-6 top-1/4 w-12 h-12 bg-gradient-to-br from-yellow-400/20 to-orange-500/20 rounded-full"></div>
                    <div className="absolute -right-8 bottom-1/4 w-16 h-16 bg-gradient-to-br from-green-400/20 to-teal-500/20 rounded-full"></div>
                  </div>
                </div>

                {/* Quick Info Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl">
                    <div className="text-sm text-gray-500 mb-1">Format</div>
                    <div className="font-semibold text-gray-800">PDF/ePub</div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl">
                    <div className="text-sm text-gray-500 mb-1">Pages</div>
                    <div className="font-semibold text-gray-800">320</div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl">
                    <div className="text-sm text-gray-500 mb-1">Language</div>
                    <div className="font-semibold text-gray-800">English</div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl">
                    <div className="text-sm text-gray-500 mb-1">File Size</div>
                    <div className="font-semibold text-gray-800">12.5 MB</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    className={`flex-1 py-4 px-6 rounded-xl font-semibold transition-all flex items-center justify-center space-x-3 ${
                      product.stock > 0
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {icons.cart}
                    <span>Add to Cart</span>
                  </button>
                  
                  <button
                    onClick={handleBuyNow}
                    disabled={product.stock === 0}
                    className={`flex-1 py-4 px-6 rounded-xl font-semibold transition-all flex items-center justify-center space-x-3 border-2 ${
                      product.stock > 0
                        ? 'border-blue-600 text-blue-600 hover:bg-blue-50'
                        : 'border-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {icons.creditCard}
                    <span>Buy Now</span>
                  </button>
                </div>
              </div>

              {/* Features */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">What You'll Get</h3>
                <div className="space-y-4">
                  {[
                    'Complete PDF and ePub versions',
                    'All source code examples',
                    'Color palette files',
                    'Lifetime updates',
                    '30-day money back guarantee'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <div className="text-green-500 mr-3">
                        {icons.check}
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Book Details */}
            <div className="space-y-8">
              {/* Book Title and Author */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="mb-6">
                  <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-3">
                    Color Mastery in Web Design
                  </h1>
                  <h2 className="text-xl text-gray-600 font-medium">
                    A Guide to Creating Visually Stunning Websites
                  </h2>
                </div>
                
                {/* Author Info */}
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-200 to-indigo-200 flex items-center justify-center mr-4">
                    <span className="text-blue-600 font-bold">JD</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Jane Designer</div>
                    <div className="text-gray-500">Senior UI/UX Designer</div>
                  </div>
                </div>

                {/* Price and Rating */}
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <div className="flex items-center space-x-3">
                      <span className="text-4xl font-bold text-gray-900">
                        ${currentPrice.toFixed(2)}
                      </span>
                      {hasActiveDiscount && (
                        <span className="text-2xl text-gray-400 line-through">
                          ${product.price.toFixed(2)}
                        </span>
                      )}
                    </div>
                    {hasActiveDiscount && (
                      <div className="mt-2 text-sm text-green-600 font-medium">
                        Save ${(product.price - currentPrice).toFixed(2)} ({discountPercentage}% off)
                      </div>
                    )}
                  </div>
                  
                  {/* Rating */}
                  <div className="text-right">
                    <div className="flex items-center mb-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <div key={star} className="text-yellow-400">
                          {icons.star}
                        </div>
                      ))}
                    </div>
                    <div className="text-gray-600">
                      <span className="font-semibold">4.8</span> (1,243 reviews)
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-8">
                  <p className="text-gray-700 leading-relaxed">
                    Master the art of color in web design with this comprehensive guide. 
                    From basic color theory to advanced implementation techniques, this book 
                    covers everything you need to create visually stunning websites that 
                    engage users and drive conversions.
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                    <div className="text-2xl font-bold text-gray-900">320</div>
                    <div className="text-sm text-gray-600">Pages</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                    <div className="text-2xl font-bold text-gray-900">45</div>
                    <div className="text-sm text-gray-600">Chapters</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                    <div className="text-2xl font-bold text-gray-900">12+</div>
                    <div className="text-sm text-gray-600">Hours Reading</div>
                  </div>
                </div>
              </div>

              {/* Chapters Preview */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">What's Inside</h3>
                <div className="space-y-4">
                  {[
                    { title: 'Introduction to Color Theory', duration: '45 min' },
                    { title: 'Psychology of Color in Web Design', duration: '60 min' },
                    { title: 'Creating Effective Color Palettes', duration: '75 min' },
                    { title: 'Accessibility and Color Contrast', duration: '50 min' },
                    { title: 'Advanced Color Techniques', duration: '90 min' }
                  ].map((chapter, index) => (
                    <div key={index} className="flex items-center justify-between p-4 hover:bg-blue-50 rounded-xl transition-colors">
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center mr-4">
                          <span className="text-blue-600 font-medium">{index + 1}</span>
                        </div>
                        <span className="font-medium text-gray-800">{chapter.title}</span>
                      </div>
                      <span className="text-gray-500 text-sm">{chapter.duration}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Download Options */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Available Formats</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button className="p-4 border-2 border-blue-200 rounded-xl hover:border-blue-400 transition-colors group">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-gray-900">PDF Version</div>
                        <div className="text-sm text-gray-500">Best for desktop reading</div>
                      </div>
                      <div className="text-blue-600 group-hover:scale-110 transition-transform">
                        {icons.download}
                      </div>
                    </div>
                  </button>
                  
                  <button className="p-4 border-2 border-blue-200 rounded-xl hover:border-blue-400 transition-colors group">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-gray-900">ePub Version</div>
                        <div className="text-sm text-gray-500">For mobile & tablets</div>
                      </div>
                      <div className="text-blue-600 group-hover:scale-110 transition-transform">
                        {icons.download}
                      </div>
                    </div>
                  </button>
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