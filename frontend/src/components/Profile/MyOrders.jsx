import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { orderService } from '../../services/orderService'
import toast from 'react-hot-toast'

const MyOrders = ({ user }) => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [expandedOrder, setExpandedOrder] = useState(null)
  const [hoveredStat, setHoveredStat] = useState(null)

  useEffect(() => {
    if (user?.token) {
      fetchUserOrders()
    }
  }, [user?.token])

  const fetchUserOrders = async () => {
    try {
      setLoading(true)
      const response = await orderService.getOrders(user.token)
      setOrders(response || [])
    } catch (error) {
      console.error('Error fetching orders:', error)
      toast.error('Failed to load orders')
    } finally {
      setLoading(false)
    }
  }

  const getOrderStatus = (order) => {
    if (order.isDelivered) {
      return {
        text: 'Delivered',
        color: 'emerald',
        icon: () => (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )
      }
    }
    if (order.isShipped) {
      return {
        text: 'Shipped',
        color: 'blue',
        icon: () => (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
          </svg>
        )
      }
    }
    if (order.isCancelled) {
      return {
        text: 'Cancelled',
        color: 'rose',
        icon: () => (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        )
      }
    }
    if (order.isPaid) {
      return {
        text: 'Processing',
        color: 'amber',
        icon: () => (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      }
    }
    return {
      text: 'Payment Pending',
      color: 'orange',
      icon: () => (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
      )
    }
  }

  const toggleOrderDetails = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId)
  }

  const colorClasses = {
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-200' },
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
    rose: { bg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-200' },
    amber: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200' }
  }

  const ChevronDown = ({ isOpen }) => (
    <svg 
      className={`w-4 h-4 text-gray-400 transition-all duration-200 ${isOpen ? 'rotate-180' : ''}`}
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  )

  const ArrowRight = () => (
    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  )

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-1">Recent Orders</h2>
          <p className="text-sm text-gray-500">Track and manage your purchases</p>
        </div>
        {orders.length > 0 && (
          <Link
            to="/my-orders"
            className="group text-sm text-gray-700 hover:text-gray-900 font-medium flex items-center transition-colors"
          >
            View All
            <ArrowRight />
          </Link>
        )}
      </div>
      
      {loading ? (
        <div className="flex justify-center items-center h-48">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-gray-300 border-t-blue-600"></div>
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 group hover:scale-105 transition-transform">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No orders yet</h3>
          <p className="text-gray-500 mb-6">You haven't placed any orders yet.</p>
          <Link
            to="/products"
            className="group inline-flex items-center px-5 py-2.5 bg-gray-900 text-white font-medium rounded-xl hover:shadow-lg transition-all duration-300"
            onMouseEnter={(e) => {
              e.currentTarget.classList.remove('bg-gray-900');
              e.currentTarget.classList.add('bg-gradient-to-r', 'from-gray-900', 'to-gray-800');
            }}
            onMouseLeave={(e) => {
              e.currentTarget.classList.add('bg-gray-900');
              e.currentTarget.classList.remove('bg-gradient-to-r', 'from-gray-900', 'to-gray-800');
            }}
          >
            <svg className="w-4 h-4 mr-2 transition-transform group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.slice(0, 5).map((order) => {
            const status = getOrderStatus(order)
            const colors = colorClasses[status.color]
            const Icon = status.icon
            
            return (
              <div 
                key={order._id} 
                className={`border ${colors.border} rounded-xl hover:border-gray-300 transition-all duration-200 group ${expandedOrder === order._id ? 'shadow-sm' : ''}`}
              >
                {/* Order Header */}
                <div 
                  className="p-4 cursor-pointer hover:bg-gray-50 rounded-xl transition-colors"
                  onClick={() => toggleOrderDetails(order._id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold text-gray-900 group-hover:text-gray-800 transition-colors">
                            Order #{order._id.slice(-8).toUpperCase()}
                          </h3>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${colors.border} ${colors.bg} ${colors.text}`}>
                            <Icon />
                            <span className="ml-1">{status.text}</span>
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">
                          {new Date(order.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 group-hover:text-gray-800 transition-colors">
                          ${order.totalPrice?.toFixed(2)}
                        </p>
                        <p className="text-xs text-gray-500">
                          {order.orderItems?.length || 0} item{order.orderItems?.length !== 1 ? 's' : ''}
                        </p>
                      </div>
                      <ChevronDown isOpen={expandedOrder === order._id} />
                    </div>
                  </div>
                </div>

                {/* Order Details (Collapsible) */}
                {expandedOrder === order._id && (
                  <div className="px-4 pb-4 border-t border-gray-200 pt-4 animate-in fade-in">
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-900 mb-3">Items</h4>
                      <div className="space-y-3">
                        {order.orderItems?.map((item, index) => (
                          <div key={index} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                              <img
                                src={item.image || '/api/placeholder/40/40'}
                                alt={item.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.target.src = '/api/placeholder/40/40'
                                }}
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900 truncate">
                                {item.name}
                              </p>
                              <div className="flex items-center justify-between mt-1">
                                <p className="text-xs text-gray-500">
                                  Qty: {item.quantity} × ${item.price.toFixed(2)}
                                </p>
                                <p className="text-sm font-semibold text-gray-900">
                                  ${(item.price * item.quantity).toFixed(2)}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-gray-500 mb-1">Payment</p>
                        <p className={`font-medium ${order.isPaid ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {order.isPaid ? 'Paid' : 'Pending'}
                        </p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-gray-500 mb-1">Delivery Address</p>
                        <p className="font-medium text-gray-900 truncate">
                          {order.shippingAddress?.city || 'N/A'}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex justify-between items-center">
                        <Link
                          to={`/order/${order._id}`}
                          className="group text-sm text-gray-700 hover:text-gray-900 font-medium flex items-center transition-colors"
                        >
                          View Full Details
                          <ArrowRight />
                        </Link>
                        
                        {!order.isPaid && (
                          <button 
                            className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:shadow-lg transition-all duration-300"
                            onMouseEnter={(e) => {
                              e.currentTarget.classList.remove('bg-gray-900');
                              e.currentTarget.classList.add('bg-gradient-to-r', 'from-gray-900', 'to-gray-800');
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.classList.add('bg-gray-900');
                              e.currentTarget.classList.remove('bg-gradient-to-r', 'from-gray-900', 'to-gray-800');
                            }}
                          >
                            Pay Now
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* Order Statistics */}
      {orders.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { 
                label: 'Total Orders', 
                value: orders.length, 
                color: 'blue',
                icon: (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                )
              },
              { 
                label: 'Total Spent', 
                value: `$${orders.reduce((sum, order) => sum + order.totalPrice, 0).toFixed(2)}`, 
                color: 'emerald',
                icon: (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              },
              { 
                label: 'Processing', 
                value: orders.filter(o => !o.isDelivered && o.isPaid).length, 
                color: 'amber',
                icon: (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              },
              { 
                label: 'Delivered', 
                value: orders.filter(o => o.isDelivered).length, 
                color: 'purple',
                icon: (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )
              }
            ].map((stat, index) => {
              const colorClasses = {
                blue: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
                emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
                amber: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
                purple: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' }
              }
              const colors = colorClasses[stat.color]
              
              return (
                <div 
                  key={index}
                  className={`${colors.bg} rounded-xl p-4 border ${colors.border} transition-all duration-200 ${hoveredStat === index ? 'shadow-sm -translate-y-0.5' : ''}`}
                  onMouseEnter={() => setHoveredStat(index)}
                  onMouseLeave={() => setHoveredStat(null)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-medium ${colors.text}`}>{stat.label}</span>
                    <div className={`w-8 h-8 ${colors.bg.replace('50', '100')} rounded-lg flex items-center justify-center ${hoveredStat === index ? 'scale-110' : ''} transition-transform`}>
                      {stat.icon}
                    </div>
                  </div>
                  <p className={`text-lg font-bold ${colors.text.replace('700', '900')}`}>
                    {stat.value}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default MyOrders