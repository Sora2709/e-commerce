import mongoose from 'mongoose';

const returnSchema = new mongoose.Schema({
  returnNumber: {
    type: String,
    required: true,
    unique: true
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    name: String,
    price: Number,
    quantity: Number,
    reason: {
      type: String,
      enum: ['defective', 'wrong_item', 'not_as_described', 'size_issue', 'color_issue', 'changed_mind', 'other']
    },
    condition: {
      type: String,
      enum: ['new', 'like_new', 'used', 'damaged']
    }
  }],
  type: {
    type: String,
    enum: ['return', 'exchange'],
    required: true
  },
  exchangeProduct: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  },
  status: {
    type: String,
    enum: ['requested', 'approved', 'label_sent', 'in_transit', 'received', 'inspected', 'processing', 'completed', 'cancelled', 'rejected'],
    default: 'requested'
  },
  reason: String,
  trackingNumber: String,
  carrier: String,
  refundAmount: Number,
  refundMethod: {
    type: String,
    enum: ['original', 'store_credit', 'gift_card']
  },
  refundStatus: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed']
  },
  refundTransactionId: String,
  notes: String,
  adminNotes: String,
  estimatedRefundDate: Date,
  refundDate: Date,
  history: [{
    status: String,
    note: String,
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Generate return number
returnSchema.pre('save', async function(next) {
  if (!this.isNew) return next();
  
  const count = await this.constructor.countDocuments();
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  
  this.returnNumber = `RET-${year}${month}-${String(count + 1).padStart(5, '0')}`;
  next();
});

const Return = mongoose.model('Return', returnSchema);
export default Return;