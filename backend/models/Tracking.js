import mongoose from 'mongoose';

const trackingSchema = new mongoose.Schema({
  trackingNumber: {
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
    ref: 'User'
  },
  carrier: {
    type: String,
    required: true,
    enum: ['usps', 'fedex', 'ups', 'dhl', 'other']
  },
  service: String,
  status: {
    type: String,
    enum: ['pending', 'label_created', 'shipped', 'in_transit', 'out_for_delivery', 'delivered', 'exception', 'returned'],
    default: 'pending'
  },
  estimatedDelivery: Date,
  actualDelivery: Date,
  weight: String,
  dimensions: String,
  fromAddress: {
    name: String,
    street: String,
    city: String,
    state: String,
    country: String,
    zipCode: String
  },
  toAddress: {
    name: String,
    street: String,
    city: String,
    state: String,
    country: String,
    zipCode: String
  },
  events: [{
    timestamp: Date,
    status: String,
    location: String,
    description: String,
    code: String
  }],
  lastUpdated: Date,
  externalId: String,
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Update lastUpdated when events change
trackingSchema.pre('save', function(next) {
  if (this.isModified('events')) {
    this.lastUpdated = new Date();
  }
  next();
});

const Tracking = mongoose.model('Tracking', trackingSchema);
export default Tracking;