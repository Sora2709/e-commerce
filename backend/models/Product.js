import mongoose from 'mongoose'

const discountSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['percentage', 'fixed'],
    default: null
  },
  value: {
    type: Number,
    default: 0
  },
  startDate: {
    type: Date,
    default: null
  },
  endDate: {
    type: Date,
    default: null
  },
  active: {
    type: Boolean,
    default: false
  }
}, { _id: false })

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

  // 🟢 DISCOUNT FIELD FULLY ADDED
  discount: {
    type: discountSchema,
    default: () => ({})
  }

}, {
  timestamps: true,
  toJSON: {
    virtuals: true,
    transform(doc, ret) {
      delete ret.__v
      delete ret.createdAt
      delete ret.updatedAt
      return ret
    }
  },
  toObject: { virtuals: true }
})


// ----------------------------------------------
// 🟢 VIRTUAL — Secure Image URLs (HTTPS only)
// ----------------------------------------------
productSchema.virtual('secureImages').get(function () {
  if (!this.images) return []

  return this.images.map(img => {
    if (!img) return img

    // Always convert to HTTPS in production
    return img.replace('http://e-commerce-backend-sehq.onrender.com',
                       'https://e-commerce-backend-sehq.onrender.com')
  })
})


// ----------------------------------------------
// 🟢 VIRTUAL — Discounted Price Calculation
// ----------------------------------------------
productSchema.virtual('discountedPrice').get(function () {
  const d = this.discount

  if (!d || !d.active || d.value <= 0) {
    return this.price
  }

  // Check date validity
  const now = new Date()
  if (d.startDate && now < d.startDate) return this.price
  if (d.endDate && now > d.endDate) return this.price

  if (d.type === 'percentage') {
    return Math.max(0, this.price * (1 - d.value / 100))
  }

  if (d.type === 'fixed') {
    return Math.max(0, this.price - d.value)
  }

  return this.price
})


// ----------------------------------------------
// 🟢 VIRTUAL — Stock Status
// ----------------------------------------------
productSchema.virtual('stockStatus').get(function () {
  if (this.stock === 0) return 'out_of_stock'
  if (this.stock <= 5) return 'low_stock'
  return 'in_stock'
})


// ----------------------------------------------
// 🟢 MIDDLEWARE — Force HTTPS on images in production
// ----------------------------------------------
productSchema.pre('save', function (next) {
  if (this.images) {
    this.images = this.images.map(img =>
      img.replace('http://e-commerce-backend-sehq.onrender.com',
                  'https://e-commerce-backend-sehq.onrender.com')
    )
  }
  next()
})


// ----------------------------------------------
// 🟢 AUTO-DISCOUNT EXPIRATION (on find ops)
// ----------------------------------------------
productSchema.pre(['find', 'findOne'], function (next) {
  const now = new Date()

  this.updateMany({
    'discount.active': true,
    'discount.endDate': { $lt: now }
  }, {
    $set: { 'discount.active': false }
  }).exec()

  next()
})


const Product = mongoose.model('Product', productSchema)
export default Product
