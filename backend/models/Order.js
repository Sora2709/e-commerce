import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  orderItems: [{
    name: { type: String, required: true },
    quantity: { type: Number, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Product',
    },
  }],
  shippingAddress: {
    address: { type: String, required: true },
    city: { type: String, required: true },
    postalCode: { type: String, required: true },
    country: { type: String, required: true },
  },
  paymentMethod: {
    type: String,
    required: true,
    default: 'card'
  },
  paymentResult: {
    id: String,
    status: String,
    update_time: String,
    email_address: String,
  },
  itemsPrice: {
    type: Number,
    required: true,
    default: 0.0,
  },
  taxPrice: {
    type: Number,
    required: true,
    default: 0.0,
  },
  shippingPrice: {
    type: Number,
    required: true,
    default: 0.0,
  },
  totalPrice: {
    type: Number,
    required: true,
    default: 0.0,
  },
  isPaid: {
    type: Boolean,
    required: true,
    default: false,
  },
  paidAt: {
    type: Date,
  },
  isShipped: {
    type: Boolean,
    required: true,
    default: false,
  },
  shippedAt: {
    type: Date,
  },
  isDelivered: {
    type: Boolean,
    required: true,
    default: false,
  },
  deliveredAt: {
    type: Date,
  },
  isCancelled: {
    type: Boolean,
    required: true,
    default: false,
  },
  cancelledAt: {
    type: Date,
  },
  customerInfo: {
    name: String,
    email: String,
    phone: String
  },
  // ADD ORDER STATUS FIELD
  orderStatus: {
    type: String,
    required: true,
    enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  },
  trackingNumber: {
    type: String
  },
  adminNotes: {
    type: String
  }
}, {
  timestamps: true,
})

// Calculate totals before saving
orderSchema.pre('save', function(next) {
  this.itemsPrice = this.orderItems.reduce((acc, item) => acc + (item.price * item.quantity), 0)
  this.totalPrice = this.itemsPrice + this.taxPrice + this.shippingPrice
  next()
})

// Virtual for formatted status
orderSchema.virtual('statusText').get(function() {
  const statusMap = {
    pending: 'Pending',
    confirmed: 'Confirmed',
    processing: 'Processing',
    shipped: 'Shipped',
    delivered: 'Delivered',
    cancelled: 'Cancelled'
  }
  return statusMap[this.orderStatus] || this.orderStatus
})

// Virtual for formatted date
orderSchema.virtual('formattedDate').get(function() {
  return this.createdAt.toLocaleDateString('en-US')
})

// Method to update order status
orderSchema.methods.updateStatus = function(newStatus) {
  this.orderStatus = newStatus
  
  // Update corresponding boolean fields and timestamps
  switch (newStatus) {
    case 'shipped':
      this.isShipped = true
      this.shippedAt = new Date()
      break
    case 'delivered':
      this.isDelivered = true
      this.deliveredAt = new Date()
      break
    case 'cancelled':
      this.isCancelled = true
      this.cancelledAt = new Date()
      break
  }
  
  return this.save()
}

export default mongoose.model('Order', orderSchema)