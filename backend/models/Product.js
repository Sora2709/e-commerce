import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Product description is required']
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: [0, 'Price cannot be negative']
  },
  images: [{
    type: String,
    required: true
  }],
  category: {
    type: String,
    required: [true, 'Product category is required']
  },
  stock: {
    type: Number,
    required: true,
    default: 0,
    min: [0, 'Stock cannot be negative']
  },
  featured: {
    type: Boolean,
    default: false
  },
  // ... other fields
}, {
  timestamps: true,
  toJSON: { 
    virtuals: true,
    transform: function(doc, ret) {
      // Remove sensitive/technical fields
      delete ret.__v
      delete ret.createdAt
      delete ret.updatedAt
      return ret
    }
  },
  toObject: { virtuals: true }
})

// Virtual for secure image URLs
productSchema.virtual('secureImages').get(function() {
  if (!this.images) return []
  
  return this.images.map(img => {
    if (!img) return img
    // Convert to HTTPS in production
    if (process.env.NODE_ENV === 'production') {
      return img.replace('http://e-commerce-backend-sehq.onrender.com', 
                        'https://e-commerce-backend-sehq.onrender.com')
    }
    return img
  })
})

// Virtual for discounted price
productSchema.virtual('discountedPrice').get(function() {
  if (this.discount && this.discount.active && this.discount.value > 0) {
    if (this.discount.type === 'percentage') {
      return this.price * (1 - this.discount.value / 100)
    } else if (this.discount.type === 'fixed') {
      return Math.max(0, this.price - this.discount.value)
    }
  }
  return this.price
})

// Virtual for stock status
productSchema.virtual('stockStatus').get(function() {
  if (this.stock === 0) return 'out_of_stock'
  if (this.stock <= 5) return 'low_stock'
  return 'in_stock'
})

// Middleware to ensure HTTPS URLs before saving
productSchema.pre('save', function(next) {
  if (process.env.NODE_ENV === 'production' && this.images) {
    this.images = this.images.map(img => 
      img.replace('http://e-commerce-backend-sehq.onrender.com',
                 'https://e-commerce-backend-sehq.onrender.com')
    )
  }
  next()
})

const Product = mongoose.model('Product', productSchema)

export default Product