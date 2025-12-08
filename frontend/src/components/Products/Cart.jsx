import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [cartItemsWithDiscount, setCartItemsWithDiscount] = useState([])

  // Calculate discount information for each cart item
  useEffect(() => {
    const itemsWithDiscount = cart.items.map(item => {
      // Check if item already has discountedPrice (from product detail page)
      let discountedPrice = item.discountedPrice;
      let discountPercentage = 0;
      let hasDiscount = false;

      // Calculate from product data if available
      if (item.price && (item.discount?.active || item.isDiscountActive)) {
        const now = new Date();
        let isDiscountActive = false;
        
        // Check if discount is active
        if (item.discount) {
          const startDate = item.discount.startDate ? new Date(item.discount.startDate) : null;
          const endDate = item.discount.endDate ? new Date(item.discount.endDate) : null;

          if (startDate && endDate) {
            isDiscountActive = now >= startDate && now <= endDate;
          } else {
            isDiscountActive = true;
          }
        } else if (item.isDiscountActive) {
          isDiscountActive = item.isDiscountActive;
        }

        // Calculate discount
        if (isDiscountActive) {
          if (item.discountPercentage) {
            // Use predefined discount percentage
            discountPercentage = item.discountPercentage;
            discountedPrice = item.price * (1 - discountPercentage / 100);
            hasDiscount = true;
          } else if (item.discount) {
            // Calculate from discount object
            if (item.discount.type === 'percentage') {
              discountPercentage = item.discount.value;
              discountedPrice = item.price * (1 - item.discount.value / 100);
            } else {
              discountedPrice = Math.max(0, item.price - item.discount.value);
              discountPercentage = Math.round((item.discount.value / item.price) * 100);
            }
            hasDiscount = true;
          } else if (item.currentPrice) {
            // Use currentPrice if available
            discountedPrice = item.currentPrice;
            discountPercentage = Math.round(((item.price - item.currentPrice) / item.price) * 100);
            hasDiscount = true;
          }
        }
      }

      return {
        ...item,
        discountedPrice: discountedPrice || item.price,
        discountPercentage,
        hasDiscount,
        originalPrice: item.price
      };
    });

    setCartItemsWithDiscount(itemsWithDiscount);
  }, [cart.items]);

  // Calculate item total with discount
  const calculateItemTotal = (item) => {
    const unitPrice = item.discountedPrice || item.price;
    return unitPrice * item.quantity;
  };

  // Calculate original item total (without discount)
  const calculateOriginalItemTotal = (item) => {
    return item.originalPrice * item.quantity;
  };

  // Calculate total discount for cart
  const calculateTotalDiscount = () => {
    return cartItemsWithDiscount.reduce((total, item) => {
      if (item.hasDiscount) {
        const originalTotal = item.originalPrice * item.quantity;
        const discountedTotal = (item.discountedPrice || item.price) * item.quantity;
        return total + (originalTotal - discountedTotal);
      }
      return total;
    }, 0);
  };

  const handleCheckout = () => {
    if (!user) {
      navigate('/login', { state: { from: '/checkout' } })
      return
    }
    navigate('/checkout')
  }

  const getImageUrl = (item) => {
    if (!item) return '/api/placeholder/100/100';
    
    if (item.image) return item.image;
    if (item.images && item.images.length > 0) return item.images[0];
    return '/api/placeholder/100/100';
  };

  const handleUpdateQuantity = (itemId, newQuantity) => {
    if (newQuantity > 0) {
      updateQuantity(itemId, newQuantity)
    }
  }

  const formatPrice = (price) => {
    return price.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  if (cart.items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-gradient-to-b from-gray-50 to-white flex items-center justify-center px-4">
        <div className="text-center max-w-md mx-auto">
          <div className="w-24 h-24 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Your Cart is Empty</h2>
          <p className="text-gray-600 mb-8 max-w-sm mx-auto">
            Looks like you haven't added any products to your cart yet.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl"
            >
              Start Shopping
            </Link>
            <Link
              to="/products?featured=true"
              className="px-6 py-3 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-all"
            >
              View Featured Products
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const totalDiscount = calculateTotalDiscount();
  const subtotal = cartItemsWithDiscount.reduce((sum, item) => calculateItemTotal(item), 0);
  const originalSubtotal = cartItemsWithDiscount.reduce((sum, item) => calculateOriginalItemTotal(item), 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 py-8 lg:py-12 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
          <p className="text-gray-600">
            You have <span className="font-semibold text-blue-600">{cart.items.length}</span> item{cart.items.length !== 1 ? 's' : ''} in your cart
          </p>
          {totalDiscount > 0 && (
            <div className="mt-2 inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-medium">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              You're saving ${formatPrice(totalDiscount)} with discounts!
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items - Left Column */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="p-6 bg-gradient-to-r from-gray-50 to-blue-50 border-b">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Cart Items</h2>
                  <button
                    onClick={clearCart}
                    className="flex items-center space-x-2 text-red-600 hover:text-red-700 font-medium text-sm"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    <span>Clear Cart</span>
                  </button>
                </div>
              </div>

              {/* Cart Items List */}
              <div className="divide-y divide-gray-100">
                {cartItemsWithDiscount.map((item) => (
                  <div key={item._id} className="p-6 hover:bg-gray-50/50 transition-colors">
                    <div className="flex flex-col sm:flex-row gap-6">
                      {/* Product Image */}
                      <div className="relative">
                        <div className="w-24 h-24 sm:w-28 sm:h-28 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                          <img
                            src={getImageUrl(item)}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.src = '/api/placeholder/112/112';
                            }}
                          />
                        </div>
                        {item.hasDiscount && (
                          <div className="absolute -top-2 -left-2 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                            -{item.discountPercentage}%
                          </div>
                        )}
                      </div>

                      {/* Product Details */}
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div className="flex-1">
                            <Link 
                              to={`/product/${item._id}`}
                              className="group"
                            >
                              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
                                {item.name}
                              </h3>
                            </Link>
                            
                            <div className="flex items-center space-x-4 mb-3">
                              <div className="flex items-center">
                                <span className="text-lg font-bold text-gray-900">
                                  ${formatPrice(calculateItemTotal(item))}
                                </span>
                                {item.hasDiscount && (
                                  <span className="ml-2 text-sm text-gray-500 line-through">
                                    ${formatPrice(calculateOriginalItemTotal(item))}
                                  </span>
                                )}
                              </div>
                              
                              {item.countInStock && (
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  item.countInStock > 10 
                                    ? 'bg-green-100 text-green-800'
                                    : item.countInStock > 0
                                    ? 'bg-yellow-100 text-yellow-800'
                                    : 'bg-red-100 text-red-800'
                                }`}>
                                  {item.countInStock > 10 
                                    ? 'In Stock' 
                                    : item.countInStock > 0
                                    ? `${item.countInStock} left`
                                    : 'Out of Stock'}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center space-x-2 text-sm mb-2">
                              <span className="text-gray-600">Unit price:</span>
                              {item.hasDiscount ? (
                                <>
                                  <span className="text-green-600 font-medium">
                                    ${formatPrice(item.discountedPrice)}
                                  </span>
                                  <span className="text-gray-500 line-through">
                                    ${formatPrice(item.originalPrice)}
                                  </span>
                                  <span className="text-red-600 font-medium">
                                    Save ${formatPrice(item.originalPrice - item.discountedPrice)}
                                  </span>
                                </>
                              ) : (
                                <span className="font-medium">
                                  ${formatPrice(item.price)}
                                </span>
                              )}
                            </div>

                            <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                              {item.description || 'No description available'}
                            </p>
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex flex-col items-end space-y-4">
                            <div className="flex items-center space-x-3">
                              <button
                                onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                                className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                </svg>
                              </button>
                              
                              <div className="w-12 text-center">
                                <input
                                  type="number"
                                  min="1"
                                  max={item.countInStock || 999}
                                  value={item.quantity}
                                  onChange={(e) => handleUpdateQuantity(item._id, parseInt(e.target.value) || 1)}
                                  className="w-full text-center border-0 bg-transparent text-lg font-medium focus:outline-none focus:ring-0"
                                />
                              </div>
                              
                              <button
                                onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                                disabled={item.quantity >= (item.countInStock || 999)}
                                className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                              </button>
                            </div>

                            <div className="flex items-center space-x-4">
                              <button
                                onClick={() => removeFromCart(item._id)}
                                className="text-red-600 hover:text-red-800 font-medium text-sm flex items-center space-x-1 transition-colors"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                                <span>Remove</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Promo Code Section */}
            <div className="mt-6 bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Have a Promo Code?</h3>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Enter promo code"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all">
                  Apply
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary - Right Column */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              {/* Order Summary Card */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
                <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
                  <h3 className="text-xl font-bold text-gray-900">Order Summary</h3>
                </div>

                <div className="p-6">
                  {/* Price Breakdown */}
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Original Subtotal</span>
                      <span className="font-medium">${formatPrice(originalSubtotal)}</span>
                    </div>
                    
                    {totalDiscount > 0 && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-green-600">Total Discount</span>
                          <span className="font-medium text-green-600">-${formatPrice(totalDiscount)}</span>
                        </div>
                        
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Items with discount:</span>
                          <span className="font-medium">
                            {cartItemsWithDiscount.filter(item => item.hasDiscount).length} of {cartItemsWithDiscount.length}
                          </span>
                        </div>
                      </>
                    )}
                    
                    <div className="flex justify-between pt-2 border-t">
                      <span className="text-gray-600">Subtotal ({cart.items.length} items)</span>
                      <span className="font-medium">${formatPrice(subtotal)}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shipping</span>
                      <span className="font-medium text-green-600">Free</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax</span>
                      <span className="font-medium">Calculated at checkout</span>
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span className="text-blue-600">${formatPrice(subtotal)}</span>
                      </div>
                      {totalDiscount > 0 && (
                        <p className="text-sm text-green-600 mt-1">
                          You saved ${formatPrice(totalDiscount)} with discounts!
                        </p>
                      )}
                      <p className="text-sm text-gray-500 mt-1">Including all applicable taxes</p>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={handleCheckout}
                    disabled={isLoading}
                    className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                        <span>Proceed to Checkout</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                  </button>

                  {/* Continue Shopping */}
                  <Link
                    to="/products"
                    className="w-full mt-4 py-3 px-6 border-2 border-blue-600 text-blue-600 font-medium rounded-xl hover:bg-blue-50 transition-all text-center block"
                  >
                    Continue Shopping
                  </Link>

                  {/* Security Badge */}
                  <div className="mt-6 pt-6 border-t">
                    <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      <span>Secure SSL Encryption</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer Support */}
              <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl shadow-lg p-6 border">
                <h4 className="font-semibold text-gray-900 mb-4">Need Help?</h4>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span>24/7 Customer Support</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    <span>30-Day Return Policy</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                    <span>Free Worldwide Shipping</span>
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

export default Cart