import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxLength: [200, 'Product name cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    trim: true,
    maxLength: [2000, 'Description cannot exceed 2000 characters']
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: [0, 'Price cannot be negative'],
    max: [1000000, 'Price cannot exceed 1,000,000']
  },
  images: [{
    type: String,
    required: true,
    validate: {
      validator: function(url) {
        return url && (url.startsWith('http://') || url.startsWith('https://'))
      },
      message: 'Image URL must start with http:// or https://'
    }
  }],
  category: {
    type: String,
    required: [true, 'Product category is required'],
    enum: {
      values: ['electronics', 'clothing', 'home', 'books', 'beauty', 'sports', 'other'],
      message: '{VALUE} is not a valid category'
    }
  },
  stock: {
    type: Number,
    required: true,
    default: 0,
    min: [0, 'Stock cannot be negative'],
    max: [10000, 'Stock cannot exceed 10,000 units']
  },
  featured: {
    type: Boolean,
    default: false
  },
  discount: {
    type: { 
      type: String, 
      enum: ['percentage', 'fixed'],
      default: 'percentage'
    },
    value: { 
      type: Number, 
      min: [0, 'Discount value cannot be negative'],
      default: 0
    },
    startDate: { type: Date },
    endDate: { type: Date }
  },
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  numReviews: {
    type: Number,
    default: 0,
    min: 0
  },
  brand: {
    type: String,
    trim: true,
    maxLength: [100, 'Brand name cannot exceed 100 characters']
  },
  weight: {
    type: Number,
    min: [0, 'Weight cannot be negative'],
    default: 0
  },
  dimensions: {
    type: String,
    trim: true
  },
  specifications: [{
    type: String,
    trim: true
  }],
  tags: [{
    type: String,
    trim: true
  }],
  sku: {
    type: String,
    unique: true,
    sparse: true,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true,
  toJSON: { 
    virtuals: true,
    transform: function(doc, ret) {
      // Add all virtual fields for React
      ret.isDiscountActive = ret.isDiscountActive
      ret.currentPrice = ret.currentPrice
      ret.discountPercentage = ret.discountPercentage
      ret.stockStatus = ret.stockStatus
      ret.secureImages = ret.secureImages
      
      // Remove technical fields
      delete ret.__v
      delete ret.createdAt
      delete ret.updatedAt
      
      return ret
    }
  },
  toObject: { 
    virtuals: true,
    transform: function(doc, ret) {
      ret.isDiscountActive = ret.isDiscountActive
      ret.currentPrice = ret.currentPrice
      ret.discountPercentage = ret.discountPercentage
      ret.stockStatus = ret.stockStatus
      ret.secureImages = ret.secureImages
      
      delete ret.__v
      return ret
    }
  }
})

// ========== VIRTUAL FIELDS ==========

// Virtual to check if discount is currently active
productSchema.virtual('isDiscountActive').get(function() {
  // Check if discount exists AND has value > 0
  if (!this.discount || !this.discount.value || this.discount.value <= 0) {
    return false
  }
  
  const now = new Date()
  
  // Check if within date range
  if (this.discount.startDate || this.discount.endDate) {
    const startDate = this.discount.startDate ? new Date(this.discount.startDate) : null
    const endDate = this.discount.endDate ? new Date(this.discount.endDate) : null
    
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    
    if (startDate) {
      const start = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate())
      if (today < start) return false
    }
    
    if (endDate) {
      const end = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate() + 1)
      if (today >= end) return false
    }
  }
  
  return true
})

// Virtual for current price (including discount)
productSchema.virtual('currentPrice').get(function() {
  if (!this.isDiscountActive) {
    return this.price
  }
  
  if (this.discount.type === 'percentage') {
    return this.price * (1 - this.discount.value / 100)
  } else {
    return Math.max(0, this.price - this.discount.value)
  }
})

// Virtual for discount percentage
productSchema.virtual('discountPercentage').get(function() {
  if (!this.isDiscountActive) return 0
  
  if (this.discount.type === 'percentage') {
    return this.discount.value
  } else {
    return Math.round((this.discount.value / this.price) * 100)
  }
})

// Virtual for stock status
productSchema.virtual('stockStatus').get(function() {
  if (this.stock === 0) return 'out_of_stock'
  if (this.stock <= 5) return 'low_stock'
  return 'in_stock'
})

// Virtual for secure image URLs
productSchema.virtual('secureImages').get(function() {
  if (!this.images || this.images.length === 0) {
    return ['https://via.placeholder.com/400x300?text=No+Image']
  }
  
  return this.images.map(img => {
    if (!img) return 'https://via.placeholder.com/400x300?text=Invalid+Image'
    
    // Ensure HTTPS in production
    if (process.env.NODE_ENV === 'production' && img.startsWith('http://')) {
      return img.replace('http://', 'https://')
    }
    return img
  })
})

// ========== INDEXES ==========
productSchema.index({ name: 'text', description: 'text' })
productSchema.index({ category: 1 })
productSchema.index({ featured: 1 })
productSchema.index({ price: 1 })
productSchema.index({ 'discount.value': 1 })
productSchema.index({ isActive: 1 })

// ========== PRE-SAVE MIDDLEWARE ==========
productSchema.pre('save', function(next) {
  // Trim string fields
  if (this.name) this.name = this.name.trim()
  if (this.description) this.description = this.description.trim()
  if (this.brand) this.brand = this.brand.trim()
  if (this.dimensions) this.dimensions = this.dimensions.trim()
  if (this.sku) this.sku = this.sku.trim()
  
  // Trim specifications and tags
  if (this.specifications) {
    this.specifications = this.specifications.map(spec => spec.trim()).filter(spec => spec)
  }
  if (this.tags) {
    this.tags = this.tags.map(tag => tag.trim()).filter(tag => tag)
  }
  
  // Ensure HTTPS URLs in production
  if (process.env.NODE_ENV === 'production' && this.images) {
    this.images = this.images.map(img => {
      if (img && img.startsWith('http://')) {
        return img.replace('http://', 'https://')
      }
      return img
    }).filter(img => img)
  }
  
  // Validate discount dates
  if (this.discount && this.discount.startDate && this.discount.endDate) {
    if (new Date(this.discount.startDate) >= new Date(this.discount.endDate)) {
      return next(new Error('Discount start date must be before end date'))
    }
  }
  
  next()
})

const Product = mongoose.model('Product', productSchema)
export default Product