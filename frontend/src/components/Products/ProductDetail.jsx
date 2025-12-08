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
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    try {
      setLoading(true)
      const productData = await productService.getProduct(id)
      setProduct(productData)
      // Set default size and color if available
      if (productData.sizes && productData.sizes.length > 0) {
        setSelectedSize(productData.sizes[0])
      }
      if (productData.colors && productData.colors.length > 0) {
        setSelectedColor(productData.colors[0])
      }
    } catch (error) {
      console.error('Error fetching product:', error)
      toast.error('រកមិនឃើញផលិតផល')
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
    return price.toLocaleString('km-KH', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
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

  // Calculate totals
  const subtotal = currentPrice * quantity
  const totalDiscount = hasActiveDiscount 
    ? (originalPrice - currentPrice) * quantity 
    : 0
  const totalWithoutDiscount = originalPrice * quantity

  // Calculate stock for selected size and color
  const getStockForSelection = () => {
    if (!product) return 0
    
    // If product has stockBySizeAndColor
    if (product.stockBySizeAndColor) {
      return product.stockBySizeAndColor[selectedSize]?.[selectedColor] || 0
    }
    
    // If product has stockBySize
    if (product.stockBySize && selectedSize) {
      return product.stockBySize[selectedSize] || 0
    }
    
    // Fallback to total stock
    return product.totalStock || product.stock || 0
  }

  const currentStock = getStockForSelection()

  const handleQuantityChange = (newQuantity) => {
    if (!product) return
    
    const maxQuantity = Math.min(currentStock, 99)
    const validatedQuantity = Math.max(1, Math.min(newQuantity, maxQuantity))
    setQuantity(validatedQuantity)
  }

  const handleQuantityIncrement = () => {
    if (currentStock === 0) return
    const maxQuantity = Math.min(currentStock, 99)
    if (quantity < maxQuantity) {
      setQuantity(prev => Math.min(prev + 1, maxQuantity))
    }
  }

  const handleQuantityDecrement = () => {
    if (currentStock === 0) return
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
    const maxQuantity = Math.min(currentStock, 99)
    
    if (numValue > maxQuantity) {
      toast.error(`បរិមាណអតិបរមា: ${maxQuantity}`)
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
    
    if (!selectedSize && product.sizes && product.sizes.length > 0) {
      toast.error('សូមជ្រើសរើសទំហំ')
      return
    }
    
    // Pass the product with current price and selections to cart
    const productWithSelection = {
      ...product,
      currentPrice,
      isDiscountActive,
      discountPercentage,
      selectedSize,
      selectedColor,
      quantity // Store the quantity in product object for cart display
    }
    
    // Add the product to cart with the specified quantity
    addToCart({
      ...productWithSelection,
      quantityInCart: quantity
    })
    
    toast.success(`បានបន្ថែម ${quantity} ទំនិញទៅកន្ត្រក!`)
  }

  const handleBuyNow = () => {
    handleAddToCart()
    navigate('/cart')
  }

  // Get size badge color
  const getSizeBadge = (size) => {
    const sizeColors = {
      'XS': 'bg-blue-100 text-blue-700 border-blue-200',
      'S': 'bg-green-100 text-green-700 border-green-200',
      'M': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'L': 'bg-orange-100 text-orange-700 border-orange-200',
      'XL': 'bg-red-100 text-red-700 border-red-200',
      'XXL': 'bg-purple-100 text-purple-700 border-purple-200'
    }
    return sizeColors[size] || 'bg-gray-100 text-gray-700 border-gray-200'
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
          <h2 className="text-2xl font-bold text-gray-800 mb-4">រកមិនឃើញផលិតផល</h2>
          <button
            onClick={() => navigate('/products')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2 mx-auto"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>ត្រឡប់ទៅទំនិញ</span>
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
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>ត្រឡប់ទៅទំនិញ</span>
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
                <div className="font-medium text-blue-600">ព័ត៌មានទំនិញ</div>
              </div>
              <div className="text-center w-32">
                <div className="font-medium text-gray-500">ដឹកជញ្ជូន & ទូទាត់</div>
              </div>
              <div className="text-center w-32">
                <div className="font-medium text-gray-500">បញ្ជាក់</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Product Info */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
                <div className="p-6 border-b">
                  <h1 className="text-2xl font-bold text-gray-900">ព័ត៌មានលម្អិតទំនិញ</h1>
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
                        {hasActiveDiscount && (
                          <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                            -{discountPercentage}% បញ្ចុះតម្លៃ
                          </div>
                        )}
                        {product.featured && (
                          <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                            ពេញនិយម
                          </div>
                        )}
                      </div>
                      
                      {product.images && product.images.length > 1 && (
                        <div className="flex space-x-2 overflow-x-auto mt-4">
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
                      
                      {/* Brand */}
                      {product.brand && (
                        <div className="mb-4">
                          <span className="text-gray-700 font-medium">ម៉ាក: </span>
                          <span className="text-blue-600">{product.brand}</span>
                        </div>
                      )}
                      
                      {/* Price Display */}
                      <div className="mb-6">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-3xl font-bold text-gray-900">
                            ${formatPrice(currentPrice)}
                          </span>
                          {hasActiveDiscount && (
                            <>
                              <span className="text-xl text-gray-400 line-through">
                                ${formatPrice(originalPrice)}
                              </span>
                              <span className="px-3 py-1 rounded-full text-sm font-semibold bg-red-600 text-white">
                                {discountPercentage}% បញ្ចុះតម្លៃ
                              </span>
                            </>
                          )}
                        </div>
                        
                        {hasActiveDiscount && (
                          <div className="flex items-center space-x-2 text-sm">
                            <span className="text-green-600 font-medium">
                              ប្រាក់ខ្ចីសន្សំ: ${formatPrice(originalPrice - currentPrice)}
                            </span>
                            <span className="text-gray-500 flex items-center">
                              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                              </svg>
                              <span>ការផ្តល់ជូនមានពេលកំណត់</span>
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Size Selection */}
                      {product.sizes && product.sizes.length > 0 && (
                        <div className="mb-6">
                          <label className="block text-sm font-medium text-gray-700 mb-3">
                            ទំហំ
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {product.sizes.map(size => (
                              <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                className={`px-4 py-2.5 rounded-lg border transition-all ${
                                  selectedSize === size
                                    ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium ring-2 ring-blue-200'
                                    : 'border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50'
                                } ${getSizeBadge(size)}`}
                              >
                                {size}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Color Selection */}
                      {product.colors && product.colors.length > 0 && (
                        <div className="mb-6">
                          <label className="block text-sm font-medium text-gray-700 mb-3">
                            ពណ៌
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {product.colors.map(color => (
                              <button
                                key={color}
                                onClick={() => setSelectedColor(color)}
                                className={`px-4 py-2.5 rounded-lg border transition-all ${
                                  selectedColor === color
                                    ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium ring-2 ring-blue-200'
                                    : 'border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50'
                                }`}
                              >
                                <div className="flex items-center space-x-2">
                                  <div 
                                    className="w-6 h-6 rounded-full border"
                                    style={{ backgroundColor: color.toLowerCase() }}
                                  />
                                  <span>{color}</span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Stock Status */}
                      <div className="mb-6">
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                          currentStock > 0
                            ? currentStock <= 5
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {currentStock > 0 
                            ? currentStock <= 5
                              ? `ស្តុកតិច (${currentStock})`
                              : 'មានស្តុក'
                            : 'អស់ស្តុក'}
                        </div>
                      </div>

                      {/* Clean Professional Quantity Selector */}
                      <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                          បរិមាណ
                        </label>
                        <div className="space-y-4">
                          {/* Modern Quantity Input with +/- buttons */}
                          <div className="flex items-center">
                            {/* Decrement Button */}
                            <button
                              onClick={handleQuantityDecrement}
                              disabled={currentStock === 0 || quantity <= 1}
                              className={`inline-flex items-center justify-center w-12 h-12 rounded-l-lg border border-r-0 transition-all ${
                                currentStock === 0 || quantity <= 1
                                  ? 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed'
                                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 active:bg-gray-100'
                              }`}
                              aria-label="ថយក្រោយ"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
                              </svg>
                            </button>
                            
                            {/* Quantity Input */}
                            <div className="relative">
                              <input
                                type="text"
                                value={quantity}
                                onChange={handleQuantityInputChange}
                                onBlur={handleQuantityBlur}
                                disabled={currentStock === 0}
                                className="w-24 h-12 text-center border-y border-gray-300 text-gray-900 font-medium text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:text-gray-500"
                                aria-label="បរិមាណ"
                              />
                            </div>
                            
                            {/* Increment Button */}
                            <button
                              onClick={handleQuantityIncrement}
                              disabled={currentStock === 0 || quantity >= Math.min(currentStock, 99)}
                              className={`inline-flex items-center justify-center w-12 h-12 rounded-r-lg border border-l-0 transition-all ${
                                currentStock === 0 || quantity >= Math.min(currentStock, 99)
                                  ? 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed'
                                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 active:bg-gray-100'
                              }`}
                              aria-label="បន្ថែម"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                              </svg>
                            </button>
                          </div>

                          {/* Stock availability message */}
                          {currentStock > 0 && currentStock <= 5 && (
                            <div className="flex items-center text-sm text-amber-700 bg-amber-50 p-3 rounded-lg border border-amber-200">
                              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                              </svg>
                              <span>នៅសល់តែ {currentStock} ប៉ុណ្ណោះ</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Category Display */}
                      <div className="mt-6">
                        <span className="text-gray-700">ប្រភេទ: {product.category}</span>
                      </div>

                      {/* Material Display */}
                      {product.material && (
                        <div className="mt-2">
                          <span className="text-gray-700">សម្ភារៈ: {product.material}</span>
                        </div>
                      )}

                      {/* Rating (if available) */}
                      {product.averageRating > 0 && (
                        <div className="mt-6 flex items-center">
                          <div className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-700 rounded-lg">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            <span className="ml-2 font-medium">
                              ពិន្ទុ: {product.averageRating.toFixed(1)}/5.0
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Description Details */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="p-6 border-b">
                  <h3 className="text-lg font-bold text-gray-900">ព័ត៌មានលម្អិត</h3>
                </div>
                <div className="p-6">
                  {/* Care Instructions */}
                  {product.careInstructions && (
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-2">ការថែទាំ:</h4>
                      <p className="text-gray-600">{product.careInstructions}</p>
                    </div>
                  )}

                  {/* Features */}
                  {product.features && product.features.length > 0 && (
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-2">លក្ខណៈពិសេស:</h4>
                      <ul className="space-y-2">
                        {product.features.map((feature, index) => (
                          <li key={index} className="flex items-start">
                            <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span className="text-gray-600">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Size Guide */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-2">ការណែនាំអំពីទំហំ:</h4>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-gray-600 text-sm">
                        សូមពិនិត្យខ្នាតខ្លួនរបស់អ្នកជាមុនមុនពេលទិញ។ ប្រសិនបើមានសំណួរអំពីទំហំ សូមទំនាក់ទំនងយើងខ្ញុំ។
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                {/* Order Summary Card */}
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
                  <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
                    <h2 className="text-xl font-bold text-gray-900">សរុបការកុម្មង់</h2>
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
                        <div className="space-y-1 mt-1">
                          {selectedSize && (
                            <p className="text-sm text-gray-500">ទំហំ: {selectedSize}</p>
                          )}
                          {selectedColor && (
                            <p className="text-sm text-gray-500">ពណ៌: {selectedColor}</p>
                          )}
                          <p className="text-sm text-gray-500">បរិមាណ: {quantity}</p>
                        </div>
                        <div className="mt-2">
                          <span className="text-lg font-semibold text-gray-900">
                            ${formatPrice(currentPrice)} ក្នុងមួយ
                          </span>
                          {hasActiveDiscount && (
                            <div className="text-sm text-gray-500 line-through">
                              ${formatPrice(originalPrice)} ក្នុងមួយ
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Price Breakdown - WITH DISCOUNT CALCULATION */}
                    <div className="space-y-3 mb-6">
                      {/* Original Price */}
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">តម្លៃឯកតា</span>
                        <span className={`font-medium ${hasActiveDiscount ? 'text-gray-400 line-through' : ''}`}>
                          ${formatPrice(originalPrice)}
                        </span>
                      </div>

                      {/* Discount Applied */}
                      {hasActiveDiscount && (
                        <>
                          <div className="flex justify-between text-sm">
                            <span className="text-green-600">បញ្ចុះតម្លៃក្នុងមួយ</span>
                            <span className="font-medium text-green-600">
                              -${formatPrice(originalPrice - currentPrice)}
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-green-600">បញ្ចុះតម្លៃសរុប</span>
                            <span className="font-medium text-green-600">
                              -${formatPrice(totalDiscount)}
                            </span>
                          </div>
                        </>
                      )}

                      {/* Subtotal */}
                      <div className="flex justify-between text-sm pt-2 border-t">
                        <span className="text-gray-600">សរុបរង ({quantity} ទំនិញ)</span>
                        <span className="font-medium">
                          ${formatPrice(subtotal)}
                        </span>
                      </div>

                      {/* Shipping */}
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">ដឹកជញ្ជូន</span>
                        <span className="font-medium text-green-600">ឥតគិតថ្លៃ</span>
                      </div>

                      {/* Total */}
                      <div className="border-t pt-3 mt-3">
                        <div className="flex justify-between text-lg font-bold">
                          <span>សរុប</span>
                          <span className="text-blue-600">
                            ${formatPrice(subtotal)}
                          </span>
                        </div>
                        {hasActiveDiscount && (
                          <div className="text-sm text-gray-500 mt-1 flex justify-between">
                            <span>អ្នកសន្សំបាន:</span>
                            <span className="text-green-600 font-medium">
                              ${formatPrice(totalDiscount)}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-4">
                      <button
                        onClick={handleBuyNow}
                        disabled={currentStock === 0}
                        className={`w-full py-4 px-6 rounded-xl font-semibold transition-all flex items-center justify-center space-x-2 ${
                          currentStock > 0
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                        </svg>
                        <span>ទៅការទូទាត់</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </button>
                      
                      <button
                        onClick={handleAddToCart}
                        disabled={currentStock === 0}
                        className={`w-full py-4 px-6 rounded-xl font-semibold transition-colors flex items-center justify-center space-x-2 border-2 ${
                          currentStock > 0
                            ? 'border-blue-600 text-blue-600 hover:bg-blue-50'
                            : 'border-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                        <span>បន្ថែមទៅកន្ត្រក</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Shipping Info */}
                <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-6 border border-emerald-200">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-emerald-100 rounded-lg">
                      <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">ធានាជូនអ្នក</h4>
                      <p className="text-sm text-gray-600">ដឹកជញ្ជូនឥតគិតថ្លៃ</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      ប្តូរយកថ្មីបានក្នុងរយៈពេល ៣០ថ្ងៃ
                    </li>
                    <li className="flex items-center">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      គុណភាពធានា ១០០%
                    </li>
                    <li className="flex items-center">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      ទំនាក់ទំនងយើងខ្ញុំគ្រប់ម៉ោង
                    </li>
                  </ul>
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