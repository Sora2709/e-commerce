import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [100, 'Product name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: [0, 'Price cannot be negative']
  },
  category: {
    type: String,
    required: [true, 'Product category is required'],
    enum: {
      values: [
        'electronics',
        'clothing',
        'books',
        'home',
        'sports',
        'beauty',
        'toys',
        'automotive'
      ],
      message: 'Invalid product category'
    }
  },
  images: [{
    type: String,
    default: 'https://via.placeholder.com/300x300?text=No+Image'
  }],
  stock: {
    type: Number,
    required: [true, 'Product stock is required'],
    min: [0, 'Stock cannot be negative'],
    default: 0
  },
  // Add discount field
  discount: {
    active: {
      type: Boolean,
      default: false
    },
    type: {
      type: String,
      enum: ['percentage', 'fixed'],
      default: 'percentage'
    },
    value: {
      type: Number,
      default: 0,
      min: 0
    },
    startDate: Date,
    endDate: Date
  },
  ratings: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    review: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  featured: {
    type: Boolean,
    default: false
  },
  brand: String,
  dimensions: {
    length: Number,
    width: Number,
    height: Number,
    weight: Number
  },
  warranty: {
    type: String,
    default: 'No warranty'
  }
}, {
  timestamps: true
})

// Index for better search performance
productSchema.index({ name: 'text', description: 'text' })
productSchema.index({ category: 1 })
productSchema.index({ featured: 1 })
productSchema.index({ createdAt: -1 })

// Virtual for average rating
productSchema.virtual('averageRating').get(function() {
  if (this.ratings.length === 0) return 0
  const sum = this.ratings.reduce((acc, item) => acc + item.rating, 0)
  return (sum / this.ratings.length).toFixed(1)
})

// Virtual for discounted price
productSchema.virtual('discountedPrice').get(function() {
  if (!this.discount.active || !this.discount.value) {
    return this.price
  }

  if (this.discount.type === 'percentage') {
    return this.price * (1 - this.discount.value / 100)
  } else {
    return Math.max(0, this.price - this.discount.value)
  }
})

// Virtual for discount active status (considering dates)
productSchema.virtual('isDiscountActive').get(function() {
  if (!this.discount.active) return false
  
  const now = new Date()
  const startDate = this.discount.startDate
  const endDate = this.discount.endDate
  
  if (startDate && endDate) {
    return now >= startDate && now <= endDate
  }
  
  return true // If no dates set, discount is always active
})

// Method to get current price (considers discount validity)
productSchema.methods.getCurrentPrice = function() {
  if (this.discount.active && this.isDiscountActive) {
    return this.discountedPrice
  }
  return this.price
}

// Ensure virtual fields are serialized
productSchema.set('toJSON', { virtuals: true })

export default mongoose.model('Product', productSchema)