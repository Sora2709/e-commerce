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

  const priceInfo = calculatePriceInfo()
  
  const {
    currentPrice = 0,
    originalPrice = 0,
    discountPercentage = 0,
    isDiscountActive = false,
    hasActiveDiscount = false
  } = priceInfo || {}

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

  const handleAddToCart = () => {
    if (!product) return
    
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

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Product Not Found</h2>
          <button
            onClick={() => navigate('/products')}
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Back to Products
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Simple Back Button */}
      <div className="container mx-auto px-4 py-6">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-600 hover:text-gray-900 transition-colors flex items-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back
        </button>
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Product Main Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Images */}
            <div>
              {/* Main Image */}
              <div className="mb-6">
                <div className="bg-white">
                  <img
                    src={product.images?.[selectedImage] || '/api/placeholder/800/800'}
                    alt={product.name}
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
              
              {/* Thumbnails */}
              {product.images && product.images.length > 1 && (
                <div className="flex space-x-3">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-16 h-16 border rounded overflow-hidden transition-all ${
                        selectedImage === index 
                          ? 'border-gray-900' 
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
              {/* Category - Small text at top */}
              {product.category && (
                <div className="mb-2">
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {product.category}
                  </span>
                </div>
              )}

              {/* Product Name - Main Title */}
              <h1 className="text-4xl font-bold text-gray-900 mb-3">
                {product.name}
              </h1>

              {/* Product Subtitle */}
              <h2 className="text-2xl text-gray-600 mb-6">
                Pocket Drawstring Hoodie
              </h2>

              {/* Price Section */}
              <div className="mb-6">
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="text-4xl font-bold text-gray-900">
                    ${currentPrice.toFixed(0)}
                  </span>
                  {hasActiveDiscount && originalPrice > 0 && (
                    <div className="flex flex-col">
                      <span className="text-xl text-gray-400 line-through">
                        ${originalPrice.toFixed(0)}
                      </span>
                      <span className="text-sm font-medium text-red-600">
                        Save {discountPercentage}%
                      </span>
                    </div>
                  )}
                </div>
                
                {/* Deal Badge */}
                <div className="inline-block mb-6">
                  <span className="px-3 py-1 bg-red-100 text-red-700 text-sm font-medium rounded">
                    Inclusive deal of the day
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <p className="text-gray-600 leading-relaxed">
                  {product.description || "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout."}
                </p>
              </div>

              {/* ========== OTV Section (from image) ========== */}
              <div className="mb-8">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-gray-900">O</span>
                    </div>
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center -ml-2">
                      <span className="text-sm font-bold text-gray-900">T</span>
                    </div>
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center -ml-2">
                      <span className="text-sm font-bold text-gray-900">V</span>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    2↙
                  </div>
                </div>
              </div>

              {/* ========== Simple Quantity Selector ========== */}
              <div className="mb-8">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantity
                  </label>
                  
                  {/* Compact Quantity Selector */}
                  <div className="flex items-center w-32">
                    <button
                      onClick={handleQuantityDecrement}
                      disabled={product.stock === 0 || quantity <= 1}
                      className={`w-10 h-10 border border-gray-300 rounded-l flex items-center justify-center transition-colors ${
                        product.stock === 0 || quantity <= 1
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    
                    <div className="flex-1 h-10 border-y border-gray-300">
                      <div className="flex items-center justify-center h-full">
                        <span className="text-base font-medium text-gray-900">
                          {quantity}
                        </span>
                      </div>
                    </div>
                    
                    <button
                      onClick={handleQuantityIncrement}
                      disabled={product.stock === 0 || quantity >= Math.min(product.stock, 99)}
                      className={`w-10 h-10 border border-gray-300 rounded-r flex items-center justify-center transition-colors ${
                        product.stock === 0 || quantity >= Math.min(product.stock, 99)
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                  
                  {/* Stock Info */}
                  {product.stock > 0 && (
                    <div className="mt-2 text-xs text-gray-500">
                      Available: {product.stock} units
                    </div>
                  )}
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`w-full py-4 px-6 text-lg font-medium transition-colors ${
                    product.stock > 0
                      ? 'bg-black text-white hover:bg-gray-800'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Add to Cart
                </button>
              </div>

              {/* Product Features - Simple List */}
              <div className="border-t border-gray-200 pt-6">
                <div className="space-y-4">
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-gray-400 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <div className="text-sm font-medium text-gray-900">Free Shipping</div>
                      <div className="text-sm text-gray-500">On orders over $50</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-gray-400 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <div>
                      <div className="text-sm font-medium text-gray-900">Secure Payment</div>
                      <div className="text-sm text-gray-500">100% secure payment</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details Section */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Product Details</h3>
            
            <div className="space-y-6">
              {/* Specifications */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Specifications</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Brand</span>
                      <span className="font-medium">{product.brand || 'Premium Brand'}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Material</span>
                      <span className="font-medium">{product.material || 'Cotton Blend'}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Color</span>
                      <span className="font-medium">{product.color || 'As shown'}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Size</span>
                      <span className="font-medium">{product.size || 'One Size'}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Care</span>
                      <span className="font-medium">Machine Wash</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600">Origin</span>
                      <span className="font-medium">Imported</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Full Description */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Description</h4>
                <div className="text-gray-600 space-y-3">
                  <p>
                    The {product.name} is a premium hoodie designed for comfort and style. 
                    Featuring a unique kangaroo pocket and drawstring hood, it offers both 
                    functionality and contemporary fashion.
                  </p>
                  <p>
                    Made from high-quality materials, this hoodie provides exceptional comfort 
                    while maintaining its shape wash after wash. Perfect for casual outings, 
                    outdoor activities, or relaxing at home.
                  </p>
                  <ul className="space-y-2 pl-5">
                    <li className="list-disc">Premium quality fabric for lasting durability</li>
                    <li className="list-disc">Kangaroo pocket for convenience and warmth</li>
                    <li className="list-disc">Adjustable drawstring hood for perfect fit</li>
                    <li className="list-disc">Ribbed cuffs and hem for better retention</li>
                  </ul>
                </div>
              </div>

              {/* Reviews Summary */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Customer Reviews</h4>
                {product.numReviews > 0 ? (
                  <div className="flex items-center gap-4">
                    <div className="text-3xl font-bold">{product.averageRating?.toFixed(1) || '5.0'}</div>
                    <div>
                      <div className="flex items-center mb-1">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-5 h-5 ${
                              i < Math.floor(product.averageRating || 5)
                                ? 'text-amber-400'
                                : 'text-gray-300'
                            }`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <div className="text-sm text-gray-600">
                        Based on {product.numReviews || 0} reviews
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-gray-600">
                    No reviews yet. Be the first to review this product!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail