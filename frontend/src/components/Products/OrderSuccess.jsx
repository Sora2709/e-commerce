import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

const OrderSuccess = () => {
  const { clearCart } = useCart()
  const location = useLocation()
  const { orderId, paymentPending, orderDetails } = location.state || {}
  
  const [orderData, setOrderData] = useState(null)
  const [hasConfetti, setHasConfetti] = useState(false)

  // Parse order details from location state or fallback
  useEffect(() => {
    if (orderDetails) {
      setOrderData(orderDetails)
    } else {
      setOrderData({
        id: orderId || `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        date: new Date().toISOString(),
        total: 149.99,
        items: 3,
        estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        shippingAddress: '123 Main St, San Francisco, CA 94107'
      })
    }
  }, [orderId, orderDetails])

  // Clear cart on successful order
  useEffect(() => {
    if (!paymentPending) {
      clearCart()
      setHasConfetti(true)
      // Remove confetti after animation
      setTimeout(() => setHasConfetti(false), 4000)
    }
  }, [paymentPending, clearCart])

  // Loading state
  if (!orderData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-12 h-12 border-3 border-gray-900 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-sm font-medium">Loading order details...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Confetti effect */}
      {!paymentPending && hasConfetti && (
        <div className="fixed inset-0 pointer-events-none z-10">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Header */}
        <div className="text-center mb-16">
          {!paymentPending ? (
            <>
              <div className="w-24 h-24 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-green-100">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <h1 className="text-4xl font-semibold text-gray-900 mb-4 tracking-tight">Order confirmed</h1>
              <p className="text-gray-600 text-lg max-w-md mx-auto">
                Thank you for your purchase. We're preparing your order for shipment.
              </p>
            </>
          ) : (
            <>
              <div className="w-24 h-24 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-amber-100">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <h1 className="text-4xl font-semibold text-gray-900 mb-4 tracking-tight">Payment required</h1>
              <p className="text-gray-600 text-lg max-w-md mx-auto">
                Complete your payment to confirm your order
              </p>
            </>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Order Status Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${paymentPending ? 'bg-amber-500' : 'bg-green-500'}`} />
                  <div>
                    <div className="font-semibold text-gray-900">
                      {paymentPending ? 'Awaiting payment' : 'Payment confirmed'}
                    </div>
                    <div className="text-sm text-gray-500">
                      Order #{orderData.id}
                    </div>
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  {new Date(orderData.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </div>
              </div>

              {/* Progress Steps */}
              <div className="mb-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm font-medium text-gray-900">Order progress</div>
                  <div className="text-sm text-gray-500">Processing</div>
                </div>
                <div className="relative pt-1">
                  <div className="flex mb-2 items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-gray-600 bg-gray-100">
                        Step 1 of 4
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-semibold inline-block text-gray-600">
                        25%
                      </span>
                    </div>
                  </div>
                  <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-gray-100">
                    <div
                      style={{ width: paymentPending ? '25%' : '50%' }}
                      className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${
                        paymentPending ? 'bg-amber-500' : 'bg-green-500'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Order Details Grid */}
              <div className="grid md:grid-cols-2 gap-8">
                {/* Order Information */}
                <div>
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Order details</h3>
                      <p className="text-sm text-gray-500">Information about your purchase</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Order ID</div>
                      <div className="font-mono text-sm font-medium text-gray-900 bg-gray-50 py-2 px-3 rounded-lg">
                        {orderData.id}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Items</div>
                      <div className="font-medium text-gray-900">
                        {orderData.items || 1} item{orderData.items !== 1 ? 's' : ''}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Delivery Information */}
                <div>
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Delivery</h3>
                      <p className="text-sm text-gray-500">Shipping information</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Estimated delivery</div>
                      <div className="font-medium text-gray-900">
                        {new Date(orderData.estimatedDelivery).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-gray-500 mb-1">Shipping</div>
                        <div className="font-medium text-green-600">Free</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-500 mb-1">Status</div>
                        <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          Processing
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="mt-8 pt-8 border-t border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-4">Shipping address</h3>
                <div className="text-gray-600 bg-gray-50 rounded-xl p-4">
                  {orderData.shippingAddress}
                </div>
              </div>
            </div>

            {/* Payment Alert (if pending) */}
            {paymentPending && (
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100 rounded-2xl p-6">
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0 mr-4">
                    <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-amber-800 mb-2">Payment required</h3>
                    <p className="text-amber-700 text-sm">
                      Please complete your payment using the provided QR code. Your order will be confirmed once payment is verified. This process typically takes 2-3 minutes.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Order Summary */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Order summary</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium text-gray-900">${orderData.total.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
                
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium text-gray-900">${(orderData.total * 0.08).toFixed(2)}</span>
                </div>
                
                <div className="border-t border-gray-100 pt-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900">Total</span>
                    <div className="text-right">
                      <div className="text-2xl font-semibold text-gray-900">
                        ${(orderData.total * 1.08).toFixed(2)}
                      </div>
                      <div className="text-sm text-gray-500">USD</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <div className="space-y-4">
                {!paymentPending ? (
                  <Link
                    to="/my-orders"
                    className="block w-full py-3.5 px-4 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 transition-colors text-center shadow-sm hover:shadow"
                  >
                    View order history
                  </Link>
                ) : (
                  <button className="block w-full py-3.5 px-4 bg-amber-600 text-white font-medium rounded-xl hover:bg-amber-700 transition-colors text-center shadow-sm hover:shadow">
                    Complete payment
                  </button>
                )}
                
                <Link
                  to="/products"
                  className="block w-full py-3.5 px-4 border-2 border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors text-center"
                >
                  Continue shopping
                </Link>
                
                <button
                  onClick={() => window.print()}
                  className="w-full py-3 px-4 text-gray-600 font-medium rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  <span>Print receipt</span>
                </button>
              </div>

              {/* Support Info */}
              <div className="mt-8 pt-8 border-t border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-4">Need help?</h4>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                    <span>24/7 customer support</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </div>
                    <span>30-day return policy</span>
                  </div>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center mt-4 text-sm text-gray-700 hover:text-gray-900 font-medium"
                >
                  Contact support
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Email Confirmation */}
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                  <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="font-medium text-gray-900">Email confirmation sent</div>
              </div>
              <p className="text-sm text-gray-600">
                {paymentPending 
                  ? 'Payment confirmation email will be sent once your payment is verified.'
                  : 'An order confirmation has been sent to your email address.'}
              </p>
            </div>
          </div>
        </div>

        {/* Confirmation Footer */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            If you have any questions about your order, please contact our support team.
          </p>
          <div className="mt-4 flex justify-center space-x-6">
            <Link to="/support" className="text-sm text-gray-600 hover:text-gray-900">
              Support
            </Link>
            <Link to="/faq" className="text-sm text-gray-600 hover:text-gray-900">
              FAQ
            </Link>
            <Link to="/returns" className="text-sm text-gray-600 hover:text-gray-900">
              Returns
            </Link>
          </div>
        </div>
      </div>

      {/* Add custom confetti animation */}
      <style jsx>{`
        @keyframes confetti {
          0% {
            transform: translateY(-100px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-confetti {
          animation: confetti linear forwards;
        }
      `}</style>
    </div>
  )
}

export default OrderSuccess