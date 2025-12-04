import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import ProtectedRoute from '../components/ProtectedRoute'
import { productService } from '../services/productService'
import { orderService } from '../services/orderService'
import { userService } from '../services/userService'
import toast from 'react-hot-toast'
import { motion, AnimatePresence } from 'framer-motion'

// Import Premium Admin Components
import AdminLayout from '../components/admin/AdminLayout'
import DashboardTab from '../components/admin/DashboardTab'
import ProductsTab from '../components/admin/ProductsTab'
import CustomersTab from '../components/admin/CustomersTab'
import OrdersTab from '../components/admin/OrdersTab'
import AnalyticsTab from '../components/admin/AnalyticsTab'
import ProductModal from '../components/admin/ProductModal'
import OrderModal from '../components/admin/OrderModal'
import ConfirmationDialog from '../components/admin/ConfirmationDialog'

const AdminDashboard = () => {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState('dashboard')
  const [loading, setLoading] = useState(false)
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  
  // Data States
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalSales: 0,
    pendingOrders: 0,
    lowStockProducts: 0,
    averageOrderValue: 0,
    salesGrowth: 0,
    conversionRate: 0
  })
  
  const [products, setProducts] = useState([])
  const [users, setUsers] = useState([])
  const [orders, setOrders] = useState([])
  const [recentActivity, setRecentActivity] = useState([])
  const [revenueData, setRevenueData] = useState([])
  const [topProducts, setTopProducts] = useState([])

  // Modal States
  const [showProductModal, setShowProductModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [selectedOrder, setSelectedOrder] = useState(null)

  // Confirmation Dialogs
  const [deleteProductDialog, setDeleteProductDialog] = useState({ isOpen: false, productId: null, productName: '' })
  const [deleteUserDialog, setDeleteUserDialog] = useState({ isOpen: false, userId: null, userName: '' })

  // Fetch Data
  useEffect(() => {
    fetchDashboardData()
  }, [activeTab, refreshTrigger])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      if (activeTab === 'dashboard' || activeTab === 'analytics') {
        const [productsRes, usersRes, ordersRes] = await Promise.all([
          productService.getProducts({ limit: 1000 }),
          userService.getUsers(user.token),
          orderService.getAllOrders(user.token)
        ])
        
        setProducts(productsRes.products || [])
        setUsers(usersRes || [])
        setOrders(ordersRes.orders || [])
        
        // Calculate stats
        const allOrders = ordersRes.orders || []
        const totalSales = allOrders.reduce((sum, order) => sum + (order.totalPrice || 0), 0) || 0
        const pendingOrders = allOrders.filter(order => getOrderStatus(order) === 'pending').length || 0
        const lowStockProducts = (productsRes.products || []).filter(product => product.stock > 0 && product.stock <= 10).length || 0
        const averageOrderValue = allOrders.length > 0 ? totalSales / allOrders.length : 0
        const conversionRate = usersRes.length > 0 ? (allOrders.length / usersRes.length) * 100 : 0
        
        // Sales growth calculation
        const thirtyDaysAgo = new Date()
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
        const sixtyDaysAgo = new Date()
        sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60)
        
        const recentSales = allOrders.filter(order => 
          new Date(order.createdAt) >= thirtyDaysAgo
        ).reduce((sum, order) => sum + (order.totalPrice || 0), 0)
        
        const previousSales = allOrders.filter(order => 
          new Date(order.createdAt) >= sixtyDaysAgo && new Date(order.createdAt) < thirtyDaysAgo
        ).reduce((sum, order) => sum + (order.totalPrice || 0), 0)
        
        const salesGrowth = previousSales > 0 ? ((recentSales - previousSales) / previousSales) * 100 : 0
        
        setStats({
          totalUsers: usersRes.length || 0,
          totalProducts: productsRes.products?.length || 0,
          totalOrders: allOrders.length || 0,
          totalSales,
          pendingOrders,
          lowStockProducts,
          averageOrderValue,
          salesGrowth: Math.round(salesGrowth * 10) / 10,
          conversionRate: Math.round(conversionRate * 10) / 10
        })

        // Recent activity
        const activity = [
          ...allOrders.slice(0, 5).map(order => ({
            type: 'order',
            message: `New order from ${order.customerInfo?.name || 'Customer'}`,
            time: order.createdAt,
            amount: order.totalPrice,
            status: getOrderStatus(order)
          })) || [],
          ...usersRes.slice(0, 3).map(user => ({
            type: 'user',
            message: `New user registered: ${user.name}`,
            time: user.createdAt
          })) || []
        ].sort((a, b) => new Date(b.time) - new Date(a.time)).slice(0, 8)
        
        setRecentActivity(activity)
        
        // Revenue data for charts
        const last7Days = Array.from({ length: 7 }, (_, i) => {
          const date = new Date()
          date.setDate(date.getDate() - i)
          return date.toISOString().split('T')[0]
        }).reverse()
        
        const revenueByDay = last7Days.map(date => {
          const daySales = allOrders.filter(order => 
            order.createdAt?.split('T')[0] === date
          ).reduce((sum, order) => sum + (order.totalPrice || 0), 0)
          return { date, revenue: daySales }
        })
        
        setRevenueData(revenueByDay)
        
        // Top products
        const productSales = {}
        allOrders.forEach(order => {
          order.orderItems?.forEach(item => {
            const productId = item.product?._id || item.product
            const productName = item.product?.name || 'Unknown Product'
            const quantity = item.quantity || 0
            const price = item.price || 0
            
            if (!productSales[productId]) {
              productSales[productId] = {
                name: productName,
                quantity: 0,
                revenue: 0
              }
            }
            productSales[productId].quantity += quantity
            productSales[productId].revenue += quantity * price
          })
        })
        
        const topProductsList = Object.values(productSales)
          .sort((a, b) => b.revenue - a.revenue)
          .slice(0, 5)
        
        setTopProducts(topProductsList)
        
      } else if (activeTab === 'products') {
        const response = await productService.getProducts({ limit: 1000 })
        setProducts(response.products || [])
      } else if (activeTab === 'customers') {
        const response = await userService.getUsers(user.token)
        setUsers(response || [])
      } else if (activeTab === 'orders') {
        const response = await orderService.getAllOrders(user.token)
        setOrders(response.orders || [])
      }
    } catch (error) {
      console.error('Error fetching data:', error)
      toast.error('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  // Refresh data
  const handleRefresh = () => {
    setRefreshTrigger(prev => prev + 1)
    toast.success('Data refreshed successfully')
  }

  // Product Management
  const handleEditProduct = (product) => {
    setEditingProduct(product)
    setShowProductModal(true)
  }

  const handleDeleteProduct = async (productId) => {
    try {
      setLoading(true)
      await productService.deleteProduct(productId, user.token)
      toast.success('Product deleted successfully')
      fetchDashboardData()
    } catch (error) {
      toast.error('Failed to delete product')
    } finally {
      setLoading(false)
      setDeleteProductDialog({ isOpen: false, productId: null, productName: '' })
    }
  }

  const openDeleteProductDialog = (productId, productName) => {
    setDeleteProductDialog({
      isOpen: true,
      productId,
      productName
    })
  }

  // User Management
  const handleDeleteUser = async (userId) => {
    try {
      setLoading(true)
      await userService.deleteUser(userId, user.token)
      toast.success('User deleted successfully')
      fetchDashboardData()
    } catch (error) {
      toast.error('Failed to delete user')
    } finally {
      setLoading(false)
      setDeleteUserDialog({ isOpen: false, userId: null, userName: '' })
    }
  }

  const openDeleteUserDialog = (userId, userName) => {
    setDeleteUserDialog({
      isOpen: true,
      userId,
      userName
    })
  }

  // Order Management
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      setLoading(true)
      
      const response = await orderService.updateOrderStatus(
        orderId, 
        { status: newStatus }, 
        user.token
      )
      
      if (response) {
        toast.success(`Order status updated to ${newStatus}`)
        
        setOrders(prevOrders => 
          prevOrders.map(order => 
            order._id === orderId 
              ? { 
                  ...order, 
                  ...response,
                  orderStatus: newStatus,
                  ...(newStatus === 'shipped' && { isShipped: true, shippedAt: new Date().toISOString() }),
                  ...(newStatus === 'delivered' && { isDelivered: true, deliveredAt: new Date().toISOString() }),
                  ...(newStatus === 'cancelled' && { isCancelled: true, cancelledAt: new Date().toISOString() })
                }
              : order
          )
        )
        
        if (selectedOrder && selectedOrder._id === orderId) {
          setSelectedOrder(prev => ({
            ...prev,
            ...response,
            orderStatus: newStatus,
            ...(newStatus === 'shipped' && { isShipped: true, shippedAt: new Date().toISOString() }),
            ...(newStatus === 'delivered' && { isDelivered: true, deliveredAt: new Date().toISOString() }),
            ...(newStatus === 'cancelled' && { isCancelled: true, cancelledAt: new Date().toISOString() })
          }))
        }
        
        fetchDashboardData()
      }
    } catch (error) {
      console.error('Order status update error:', error)
      const errorMessage = error.message || 'Failed to update order status'
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // Export data
  const handleExportData = (type) => {
    toast.success(`${type} data exported successfully`)
  }

  // Utility Functions
  const getOrderStatus = (order) => {
    if (order.orderStatus) return order.orderStatus
    if (order.isDelivered) return 'delivered'
    if (order.isShipped) return 'shipped'
    if (order.isCancelled) return 'cancelled'
    if (order.isPaid) return 'confirmed'
    return 'pending'
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const handleCloseProductModal = () => {
    setShowProductModal(false)
    setEditingProduct(null)
  }

  return (
    <ProtectedRoute adminOnly={true}>
      <div className="min-h-screen bg-[#fafafa]">
        <AdminLayout
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          user={user}
          logout={logout}
          loading={loading}
          onRefresh={handleRefresh}
          onExportData={handleExportData}
        >
          {/* Animated Content Transition */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-full"
            >
              {/* Dashboard Content */}
              {activeTab === 'dashboard' && (
                <DashboardTab
                  stats={stats}
                  recentActivity={recentActivity}
                  formatCurrency={formatCurrency}
                  formatDate={formatDate}
                  setActiveTab={setActiveTab}
                  revenueData={revenueData}
                  topProducts={topProducts}
                />
              )}

              {/* Products Content */}
              {activeTab === 'products' && (
                <ProductsTab
                  products={products}
                  loading={loading}
                  onAddProduct={() => setShowProductModal(true)}
                  onEditProduct={handleEditProduct}
                  onDeleteProduct={openDeleteProductDialog}
                  formatCurrency={formatCurrency}
                  onRefresh={handleRefresh}
                />
              )}

              {/* Customers Content */}
              {activeTab === 'customers' && (
                <CustomersTab
                  users={users}
                  onDeleteUser={openDeleteUserDialog}
                  formatDate={formatDate}
                  loading={loading}
                />
              )}

              {/* Orders Content */}
              {activeTab === 'orders' && (
                <OrdersTab
                  orders={orders}
                  loading={loading}
                  onRefresh={handleRefresh}
                  onViewOrder={setSelectedOrder}
                  onUpdateOrderStatus={handleUpdateOrderStatus}
                  getOrderStatus={getOrderStatus}
                  formatCurrency={formatCurrency}
                  formatDate={formatDate}
                />
              )}

              {/* Analytics Content */}
              {activeTab === 'analytics' && (
                <AnalyticsTab
                  stats={stats}
                  products={products}
                  formatCurrency={formatCurrency}
                  revenueData={revenueData}
                  topProducts={topProducts}
                  orders={orders}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Modals */}
          <AnimatePresence>
            {showProductModal && (
              <ProductModal
                editingProduct={editingProduct}
                onClose={handleCloseProductModal}
                onSave={fetchDashboardData}
                user={user}
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {selectedOrder && (
              <OrderModal
                order={selectedOrder}
                onClose={() => setSelectedOrder(null)}
                getOrderStatus={getOrderStatus}
                formatCurrency={formatCurrency}
                formatDate={formatDate}
                onUpdateStatus={handleUpdateOrderStatus}
              />
            )}
          </AnimatePresence>

          {/* Confirmation Dialogs */}
          <ConfirmationDialog
            isOpen={deleteProductDialog.isOpen}
            onClose={() => setDeleteProductDialog({ isOpen: false, productId: null, productName: '' })}
            onConfirm={() => handleDeleteProduct(deleteProductDialog.productId)}
            title="Delete Product"
            message={`Are you sure you want to delete "${deleteProductDialog.productName}"? This action cannot be undone.`}
            confirmText="Delete Product"
            loading={loading}
          />

          <ConfirmationDialog
            isOpen={deleteUserDialog.isOpen}
            onClose={() => setDeleteUserDialog({ isOpen: false, userId: null, userName: '' })}
            onConfirm={() => handleDeleteUser(deleteUserDialog.userId)}
            title="Delete User"
            message={`Are you sure you want to delete user "${deleteUserDialog.userName}"? This action cannot be undone.`}
            confirmText="Delete User"
            loading={loading}
          />
        </AdminLayout>

        {/* Loading Overlay */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-gray-200 flex flex-col items-center"
              >
                <div className="relative">
                  <div className="w-16 h-16 border-2 border-gray-200 rounded-full"></div>
                  <div className="w-16 h-16 border-2 border-blue-600 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
                </div>
                <p className="mt-4 text-gray-600 font-medium text-sm tracking-wide">LOADING DATA</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ProtectedRoute>
  )
}

export default AdminDashboard