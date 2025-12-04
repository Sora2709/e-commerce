import mongoose from 'mongoose';

const faqSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, 'Question is required'],
    trim: true,
    maxlength: [500, 'Question cannot be more than 500 characters']
  },
  answer: {
    type: String,
    required: [true, 'Answer is required'],
    maxlength: [2000, 'Answer cannot be more than 2000 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: {
      values: ['ordering', 'shipping', 'returns', 'account', 'products', 'general'],
      message: 'Please select a valid category'
    }
  },
  order: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  views: {
    type: Number,
    default: 0
  },
  helpful: {
    type: Number,
    default: 0
  },
  notHelpful: {
    type: Number,
    default: 0
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Pre-save middleware to ensure order is set
faqSchema.pre('save', async function(next) {
  if (this.isNew && (this.order === 0 || !this.order)) {
    const lastFAQ = await this.constructor.findOne(
      { category: this.category },
      {},
      { sort: { order: -1 } }
    );
    
    this.order = lastFAQ ? lastFAQ.order + 1 : 1;
  }
  next();
});

const FAQ = mongoose.model('FAQ', faqSchema);

export default FAQ;