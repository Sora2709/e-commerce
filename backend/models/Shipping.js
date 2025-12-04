import mongoose from 'mongoose';

const shippingSchema = new mongoose.Schema({
  method: {
    type: String,
    required: true,
    enum: ['standard', 'express', 'overnight']
  },
  name: {
    type: String,
    required: true
  },
  description: String,
  cost: {
    type: Number,
    required: true,
    min: 0
  },
  freeThreshold: {
    type: Number,
    default: 0
  },
  deliveryDaysMin: {
    type: Number,
    required: true
  },
  deliveryDaysMax: {
    type: Number,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  availableCountries: [{
    country: String,
    cost: Number,
    deliveryDaysMin: Number,
    deliveryDaysMax: Number
  }],
  restrictions: [String],
  weightLimit: Number,
  dimensionLimit: String,
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

const Shipping = mongoose.model('Shipping', shippingSchema);
export default Shipping;