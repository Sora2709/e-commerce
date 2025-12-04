import express from 'express'
import { auth, admin } from '../middleware/auth.js'
import Order from '../models/Order.js'
import Product from '../models/Product.js'

const router = express.Router()

// Create new order
router.post('/', auth, async (req, res) => {
  try {
    const {
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
      customerInfo,
    } = req.body

    if (orderItems && orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items' })
    }

    // Check product stock before creating order
    for (const item of orderItems) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: `Product ${item.name} not found` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ 
          message: `Insufficient stock for ${item.name}. Only ${product.stock} available.` 
        });
      }
    }

    const order = new Order({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
      isPaid: paymentMethod === 'cash' ? true : false,
      paidAt: paymentMethod === 'cash' ? Date.now() : null,
      customerInfo,
      // Set initial order status
      orderStatus: paymentMethod === 'cash' ? 'confirmed' : 'pending'
    })

    const createdOrder = await order.save()

    // Update product stock
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(
        item.product,
        { $inc: { stock: -item.quantity } }
      );
    }

    res.status(201).json(createdOrder)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Create POS order (admin only)
router.post('/pos', auth, admin, async (req, res) => {
  try {
    const {
      orderItems,
      shippingAddress,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
      customerInfo,
    } = req.body

    if (orderItems && orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items' })
    }

    // Check product stock before creating order
    for (const item of orderItems) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: `Product ${item.name} not found` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ 
          message: `Insufficient stock for ${item.name}. Only ${product.stock} available.` 
        });
      }
    }

    const order = new Order({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod: 'cash',
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
      isPaid: true,
      paidAt: Date.now(),
      customerInfo,
      orderStatus: 'confirmed' // POS orders are automatically confirmed
    })

    const createdOrder = await order.save()

    // Update product stock
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(
        item.product,
        { $inc: { stock: -item.quantity } }
      );
    }

    res.status(201).json(createdOrder)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Get logged in user orders
router.get('/myorders', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 })
    
    // Convert to include virtual fields
    const ordersWithVirtuals = orders.map(order => 
      order.toObject({ virtuals: true })
    )
    
    res.json(ordersWithVirtuals)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get all orders (admin only)
router.get('/', auth, admin, async (req, res) => {
  try {
    const { page = 1, limit = 10, status, search } = req.query
    let query = {}

    // Status filter
    if (status && status !== 'all') {
      if (status === 'paid') {
        query.isPaid = true
      } else if (status === 'pending') {
        query.isPaid = false
      } else {
        query.orderStatus = status
      }
    }

    // Search filter
    if (search) {
      query.$or = [
        { _id: { $regex: search, $options: 'i' } },
        { 'customerInfo.name': { $regex: search, $options: 'i' } },
        { 'customerInfo.email': { $regex: search, $options: 'i' } }
      ]
    }

    const orders = await Order.find(query)
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

    const total = await Order.countDocuments(query)

    // Convert to include virtual fields
    const ordersWithVirtuals = orders.map(order => 
      order.toObject({ virtuals: true })
    )

    res.json({
      orders: ordersWithVirtuals,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      total,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get order by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email')

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    // Check if the order belongs to the user or if user is admin
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' })
    }

    // Convert to include virtual fields
    const orderWithVirtuals = order.toObject({ virtuals: true })
    
    res.json(orderWithVirtuals)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// ==================== ORDER STATUS MANAGEMENT ROUTES ====================

// Update order status (admin only) - COMPREHENSIVE STATUS UPDATE
router.put('/:id/status', auth, admin, async (req, res) => {
  try {
    const { status, trackingNumber, adminNotes } = req.body
    const order = await Order.findById(req.params.id)

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    // Validate status
    const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid order status' })
    }

    // Update order status and related fields
    order.orderStatus = status

    // Update corresponding boolean fields and timestamps
    switch (status) {
      case 'confirmed':
        order.isPaid = true
        order.paidAt = order.paidAt || Date.now()
        break
      case 'shipped':
        order.isShipped = true
        order.shippedAt = Date.now()
        break
      case 'delivered':
        order.isDelivered = true
        order.deliveredAt = Date.now()
        break
      case 'cancelled':
        order.isCancelled = true
        order.cancelledAt = Date.now()
        // Restore product stock if order is cancelled
        for (const item of order.orderItems) {
          await Product.findByIdAndUpdate(
            item.product,
            { $inc: { stock: item.quantity } }
          )
        }
        break
    }

    // Update tracking number and notes if provided
    if (trackingNumber) order.trackingNumber = trackingNumber
    if (adminNotes) order.adminNotes = adminNotes

    const updatedOrder = await order.save()
    const orderWithVirtuals = updatedOrder.toObject({ virtuals: true })

    res.json({
      message: `Order status updated to ${status}`,
      order: orderWithVirtuals
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Update order to paid
router.put('/:id/pay', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    order.isPaid = true
    order.paidAt = Date.now()
    order.orderStatus = 'confirmed' // Update status when paid
    order.paymentResult = {
      id: req.body.id,
      status: req.body.status,
      update_time: req.body.update_time,
      email_address: req.body.email_address,
    }

    const updatedOrder = await order.save()
    const orderWithVirtuals = updatedOrder.toObject({ virtuals: true })
    
    res.json(orderWithVirtuals)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Update order to shipped (admin only)
router.put('/:id/ship', auth, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    order.isShipped = true
    order.shippedAt = Date.now()
    order.orderStatus = 'shipped' // Update status when shipped

    const updatedOrder = await order.save()
    const orderWithVirtuals = updatedOrder.toObject({ virtuals: true })
    
    res.json(orderWithVirtuals)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Update order to delivered (admin only)
router.put('/:id/deliver', auth, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    order.isDelivered = true
    order.deliveredAt = Date.now()
    order.orderStatus = 'delivered' // Update status when delivered

    const updatedOrder = await order.save()
    const orderWithVirtuals = updatedOrder.toObject({ virtuals: true })
    
    res.json(orderWithVirtuals)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Cancel order (admin only)
router.put('/:id/cancel', auth, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    // Check if order can be cancelled (not already delivered or cancelled)
    if (order.isDelivered) {
      return res.status(400).json({ message: 'Order has already been delivered' })
    }

    if (order.isCancelled) {
      return res.status(400).json({ message: 'Order is already cancelled' })
    }

    order.isCancelled = true
    order.cancelledAt = Date.now()
    order.orderStatus = 'cancelled' // Update status when cancelled

    // Restore product stock when order is cancelled
    for (const item of order.orderItems) {
      await Product.findByIdAndUpdate(
        item.product,
        { $inc: { stock: item.quantity } }
      )
    }

    const updatedOrder = await order.save()
    const orderWithVirtuals = updatedOrder.toObject({ virtuals: true })
    
    res.json(orderWithVirtuals)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// ==================== ADMIN ORDER MANAGEMENT ROUTES ====================

// Get orders statistics (admin only)
router.get('/admin/stats', auth, admin, async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments()
    const pendingOrders = await Order.countDocuments({ orderStatus: 'pending' })
    const processingOrders = await Order.countDocuments({ orderStatus: 'processing' })
    const shippedOrders = await Order.countDocuments({ orderStatus: 'shipped' })
    const deliveredOrders = await Order.countDocuments({ orderStatus: 'delivered' })
    const cancelledOrders = await Order.countDocuments({ orderStatus: 'cancelled' })

    // Total revenue from delivered orders
    const revenueResult = await Order.aggregate([
      { $match: { orderStatus: 'delivered' } },
      { $group: { _id: null, totalRevenue: { $sum: '$totalPrice' } } }
    ])

    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].totalRevenue : 0

    res.json({
      totalOrders,
      pendingOrders,
      processingOrders,
      shippedOrders,
      deliveredOrders,
      cancelledOrders,
      totalRevenue: parseFloat(totalRevenue.toFixed(2))
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get admin orders with advanced filtering
router.get('/admin/orders', auth, admin, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      status, 
      search,
      startDate,
      endDate 
    } = req.query
    
    let query = {}

    // Status filter
    if (status && status !== 'all') {
      query.orderStatus = status
    }

    // Search filter
    if (search) {
      query.$or = [
        { _id: { $regex: search, $options: 'i' } },
        { 'customerInfo.name': { $regex: search, $options: 'i' } },
        { 'customerInfo.email': { $regex: search, $options: 'i' } },
        { 'customerInfo.phone': { $regex: search, $options: 'i' } }
      ]
    }

    // Date range filter
    if (startDate || endDate) {
      query.createdAt = {}
      if (startDate) query.createdAt.$gte = new Date(startDate)
      if (endDate) query.createdAt.$lte = new Date(endDate)
    }

    const orders = await Order.find(query)
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

    const total = await Order.countDocuments(query)

    const ordersWithVirtuals = orders.map(order => 
      order.toObject({ virtuals: true })
    )

    res.json({
      orders: ordersWithVirtuals,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      total,
      hasMore: (page - 1) * limit + orders.length < total
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Delete order (admin only)
router.delete('/:id', auth, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    await Order.findByIdAndDelete(req.params.id)
    res.json({ message: 'Order removed successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get sales statistics (admin only)
router.get('/stats/sales', auth, admin, async (req, res) => {
  try {
    const { period = 'month' } = req.query
    let groupBy, dateFormat

    switch (period) {
      case 'day':
        groupBy = { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }
        dateFormat = '%Y-%m-%d'
        break
      case 'week':
        groupBy = { $week: '$createdAt' }
        dateFormat = '%Y-%U'
        break
      case 'month':
      default:
        groupBy = { $dateToString: { format: '%Y-%m', date: '$createdAt' } }
        dateFormat = '%Y-%m'
        break
    }

    const salesStats = await Order.aggregate([
      { $match: { isPaid: true } },
      {
        $group: {
          _id: groupBy,
          totalSales: { $sum: '$totalPrice' },
          totalOrders: { $sum: 1 },
          averageOrder: { $avg: '$totalPrice' },
        },
      },
      { $sort: { _id: 1 } },
    ])

    res.json(salesStats)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get dashboard stats (admin only)
router.get('/stats/dashboard', auth, admin, async (req, res) => {
  try {
    const [
      totalOrders,
      totalRevenue,
      pendingOrders,
      completedOrders,
      recentOrders,
    ] = await Promise.all([
      Order.countDocuments(),
      Order.aggregate([
        { $match: { orderStatus: 'delivered' } },
        { $group: { _id: null, total: { $sum: '$totalPrice' } } },
      ]),
      Order.countDocuments({ orderStatus: 'pending' }),
      Order.countDocuments({ orderStatus: 'delivered' }),
      Order.find().sort({ createdAt: -1 }).limit(5).populate('user', 'name'),
    ])

    res.json({
      totalOrders,
      totalRevenue: totalRevenue[0]?.total || 0,
      pendingOrders,
      completedOrders,
      recentOrders,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router