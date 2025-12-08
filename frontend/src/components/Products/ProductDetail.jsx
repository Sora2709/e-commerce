import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { productService } from '../../services/productService'
import toast from 'react-hot-toast'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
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
    <div className="min-h-screen bg-white py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="text-gray-600 hover:text-gray-900 transition-colors mb-6 flex items-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back
        </button>

        {/* Product Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Images */}
          <div>
            {/* Image Thumbnails - Horizontal */}
            <div className="flex space-x-4 mb-4">
              {product.images && product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 border rounded overflow-hidden transition-all ${
                    selectedImage === index 
                      ? 'border-gray-900 ring-2 ring-gray-900' 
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
            
            {/* Main Image */}
            <div className="bg-gray-50 p-8 rounded-lg">
              <img
                src={product.images?.[selectedImage] || '/api/placeholder/800/800'}
                alt={product.name}
                className="w-full h-auto object-contain max-h-[500px] mx-auto"
              />
            </div>
          </div>
          
          {/* Right Column - Product Info */}
          <div>
            {/* Category */}
            {product.category && (
              <div className="mb-2">
                <span className="text-sm text-gray-500 uppercase">
                  {product.category}
                </span>
              </div>
            )}
            
            {/* Product Name */}
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>
            
            {/* Price Section */}
            <div className="mb-6">
              <div className="flex items-baseline gap-4 mb-2">
                <span className="text-3xl font-bold text-gray-900">
                  ${currentPrice.toFixed(0)}
                </span>
                {hasActiveDiscount && originalPrice > 0 && (
                  <span className="text-xl text-gray-400 line-through">
                    ${originalPrice.toFixed(0)}
                  </span>
                )}
              </div>
            </div>
            
            {/* Description */}
            <div className="mb-8">
              <p className="text-gray-600 leading-relaxed mb-6">
                {product.description || "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout."}
              </p>
            </div>
            
            {/* Quantity */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Quantity
              </label>
              
              {/* Quantity Selector */}
              <div className="flex items-center mb-6">
                <button
                  onClick={handleQuantityDecrement}
                  disabled={product.stock === 0 || quantity <= 1}
                  className={`w-12 h-12 border border-gray-300 rounded-l flex items-center justify-center transition-colors ${
                    product.stock === 0 || quantity <= 1
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
                
                <div className="w-16 h-12 border-y border-gray-300 flex items-center justify-center">
                  <span className="text-lg font-medium text-gray-900">
                    {quantity}
                  </span>
                </div>
                
                <button
                  onClick={handleQuantityIncrement}
                  disabled={product.stock === 0 || quantity >= Math.min(product.stock, 99)}
                  className={`w-12 h-12 border border-gray-300 rounded-r flex items-center justify-center transition-colors ${
                    product.stock === 0 || quantity >= Math.min(product.stock, 99)
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
              
              {/* Stock Info */}
              {product.stock > 0 && (
                <div className="mb-6 text-sm text-gray-600">
                  Stock: {product.stock} available
                </div>
              )}
              
              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`w-full py-4 px-6 text-lg font-medium rounded transition-colors ${
                  product.stock > 0
                    ? 'bg-black text-white hover:bg-gray-800'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail