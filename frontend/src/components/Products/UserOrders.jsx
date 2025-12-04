import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { orderService } from '../../services/orderService'

const UserOrders = () => {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const ordersData = await orderService.getOrders(user.token)
      setOrders(ordersData)
    } catch (error) {
      console.error('Error fetching orders:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredOrders = orders.filter(order => {
    if (filter === 'all') return true
    if (filter === 'paid') return order.isPaid
    if (filter === 'pending') return !order.isPaid
    if (filter === 'delivered') return order.isDelivered
    return true
  })

  const getStatusBadge = (order) => {
    if (order.isDelivered) {
      return {
        text: 'Delivered',
        color: 'bg-green-50 text-green-700 border border-green-200',
        dot: 'bg-green-500'
      }
    }
    if (order.isPaid && order.isShipped) {
      return {
        text: 'Shipped',
        color: 'bg-blue-50 text-blue-700 border border-blue-200',
        dot: 'bg-blue-500'
      }
    }
    if (order.isPaid) {
      return {
        text: 'Processing',
        color: 'bg-amber-50 text-amber-700 border border-amber-200',
        dot: 'bg-amber-500'
      }
    }
    return {
      text: 'Payment Pending',
      color: 'bg-red-50 text-red-700 border border-red-200',
      dot: 'bg-red-500'
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-gray-200 rounded w-48"></div>
            <div className="grid gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-gray-100 rounded-xl h-48"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2 tracking-tight">My orders</h1>
          <p className="text-gray-600">Track and manage all your orders</p>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All orders', count: orders.length },
              { id: 'paid', label: 'Processing', count: orders.filter(o => o.isPaid && !o.isDelivered).length },
              { id: 'pending', label: 'Pending payment', count: orders.filter(o => !o.isPaid).length },
              { id: 'delivered', label: 'Delivered', count: orders.filter(o => o.isDelivered).length }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`inline-flex items-center px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  filter === tab.id
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {tab.label}
                <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
                  filter === tab.id
                    ? 'bg-gray-700 text-gray-100'
                    : 'bg-gray-200 text-gray-700'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            
            <h2 className="text-xl font-semibold text-gray-900 mb-3">No orders found</h2>
            <p className="text-gray-600 mb-8 max-w-sm mx-auto">
              {filter === 'all' 
                ? "You haven't placed any orders yet"
                : `You don't have any ${filter.replace('-', ' ')} orders`}
            </p>
            
            <Link
              to="/products"
              className="inline-flex items-center px-6 py-3 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Start shopping
            </Link>
          </div>
        ) : (
          <>
            {/* Orders Grid */}
            <div className="space-y-6">
              {filteredOrders.map((order) => {
                const status = getStatusBadge(order)
                return (
                  <div key={order._id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-gray-300 transition-colors">
                    {/* Order Header */}
                    <div className="p-6 border-b border-gray-100">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center space-x-4 mb-2">
                            <h3 className="font-medium text-gray-900">
                              Order #{order._id.slice(-8).toUpperCase()}
                            </h3>
                            <span className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium ${status.color}`}>
                              <span className={`w-2 h-2 rounded-full ${status.dot} mr-2`}></span>
                              {status.text}
                            </span>
                          </div>
                          <div className="text-sm text-gray-600">
                            Placed {formatDate(order.createdAt)}
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <div className="text-sm text-gray-600">Total amount</div>
                            <div className="text-lg font-semibold text-gray-900">
                              ${order.totalPrice.toFixed(2)}
                            </div>
                          </div>
                          <Link
                            to={`/order/${order._id}`}
                            className="text-sm text-gray-700 hover:text-gray-900 font-medium"
                          >
                            View details →
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="p-6">
                      <div className="space-y-4">
                        {order.orderItems.slice(0, 3).map((item) => (
                          <div key={item._id} className="flex items-center">
                            <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden mr-4">
                              <img
                                src={item.image || '/api/placeholder/48/48'}
                                alt={item.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.target.src = '/api/placeholder/48/48'
                                }}
                              />
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-gray-900 mb-1">{item.name}</div>
                              <div className="text-sm text-gray-500">
                                Quantity: {item.quantity} • ${item.price.toFixed(2)} each
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-medium text-gray-900">
                                ${(item.price * item.quantity).toFixed(2)}
                              </div>
                            </div>
                          </div>
                        ))}
                        
                        {order.orderItems.length > 3 && (
                          <div className="pt-4 border-t border-gray-100">
                            <div className="text-sm text-gray-600">
                              +{order.orderItems.length - 3} more item{order.orderItems.length - 3 !== 1 ? 's' : ''}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Order Footer */}
                      <div className="mt-6 pt-6 border-t border-gray-100">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center text-sm text-gray-600">
                              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              {order.shippingAddress.city}, {order.shippingAddress.country}
                            </div>
                            {order.isPaid && order.paidAt && (
                              <div className="flex items-center text-sm text-gray-600">
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Paid {formatDate(order.paidAt)}
                              </div>
                            )}
                          </div>
                          
                          {!order.isPaid && (
                            <button className="px-4 py-2 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors text-sm">
                              Complete payment
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Order Stats */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Order summary</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-600 mb-1">Total orders</div>
                      <div className="text-2xl font-semibold text-gray-900">{orders.length}</div>
                    </div>
                    <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-600 mb-1">Total spent</div>
                      <div className="text-2xl font-semibold text-gray-900">
                        ${orders.reduce((sum, order) => sum + order.totalPrice, 0).toFixed(2)}
                      </div>
                    </div>
                    <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-600 mb-1">Processing</div>
                      <div className="text-2xl font-semibold text-gray-900">
                        {orders.filter(o => o.isPaid && !o.isDelivered).length}
                      </div>
                    </div>
                    <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-600 mb-1">Delivered</div>
                      <div className="text-2xl font-semibold text-gray-900">
                        {orders.filter(o => o.isDelivered).length}
                      </div>
                    </div>
                    <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default UserOrders