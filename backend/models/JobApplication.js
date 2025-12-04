import mongoose from 'mongoose';

const jobApplicationSchema = new mongoose.Schema({
  job: {
    title: String,
    id: String,
    category: String
  },
  applicant: {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      lowercase: true
    },
    phone: String,
    resumeUrl: String,
    resumeFilename: String,
    coverLetter: String,
    portfolioUrl: String,
    linkedinUrl: String,
    githubUrl: String
  },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'contacted', 'interviewing', 'offered', 'rejected', 'hired'],
    default: 'pending'
  },
  notes: String,
  rating: {
    type: Number,
    min: 1,
    max: 5
  },
  source: {
    type: String,
    enum: ['website', 'linkedin', 'indeed', 'referral', 'other']
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  history: [{
    status: String,
    note: String,
    changedBy: {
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

const JobApplication = mongoose.model('JobApplication', jobApplicationSchema);
export default JobApplication;