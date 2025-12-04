import mongoose from 'mongoose';

const jobPostingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  slug: {
    type: String,
    required: true,
    unique: true
  },
  department: {
    type: String,
    required: true,
    enum: ['engineering', 'design', 'marketing', 'sales', 'customer_support', 'operations', 'hr']
  },
  type: {
    type: String,
    required: true,
    enum: ['full_time', 'part_time', 'contract', 'internship', 'remote']
  },
  location: {
    type: String,
    required: true
  },
  salary: {
    min: Number,
    max: Number,
    currency: {
      type: String,
      default: 'USD'
    },
    period: {
      type: String,
      enum: ['yearly', 'monthly', 'hourly']
    }
  },
  experience: {
    min: Number,
    max: Number,
    level: {
      type: String,
      enum: ['entry', 'mid', 'senior', 'lead']
    }
  },
  description: {
    type: String,
    required: true
  },
  responsibilities: [String],
  requirements: [String],
  benefits: [String],
  isRemote: Boolean,
  isActive: {
    type: Boolean,
    default: true
  },
  applicationDeadline: Date,
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  views: {
    type: Number,
    default: 0
  },
  applications: {
    type: Number,
    default: 0
  },
  meta: {
    title: String,
    description: String,
    keywords: [String]
  }
}, {
  timestamps: true
});

const JobPosting = mongoose.model('JobPosting', jobPostingSchema);
export default JobPosting;