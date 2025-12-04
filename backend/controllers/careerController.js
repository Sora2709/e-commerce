import JobPosting from '../models/JobPosting.js';
import JobApplication from '../models/JobApplication.js';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Configure multer for resume uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = 'uploads/resumes';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.pdf', '.doc', '.docx'];
    const extname = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(extname)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, DOC, and DOCX files are allowed'));
    }
  }
}).single('resume');

// Get all active job postings
export const getJobPostings = async (req, res) => {
  try {
    const { department, type, location } = req.query;
    
    let query = { isActive: true };
    
    if (department) query.department = department;
    if (type) query.type = type;
    if (location) query.location = { $regex: location, $options: 'i' };
    
    const jobs = await JobPosting.find(query)
      .sort({ createdAt: -1 });
    
    res.json(jobs);
  } catch (error) {
    console.error('Error fetching job postings:', error);
    res.status(500).json({ message: 'Error fetching job postings' });
  }
};

// Get single job posting
export const getJobPosting = async (req, res) => {
  try {
    const job = await JobPosting.findOne({ 
      slug: req.params.slug,
      isActive: true 
    });
    
    if (!job) {
      return res.status(404).json({ message: 'Job posting not found' });
    }
    
    // Increment views
    job.views += 1;
    await job.save();
    
    res.json(job);
  } catch (error) {
    console.error('Error fetching job posting:', error);
    res.status(500).json({ message: 'Error fetching job posting' });
  }
};

// Submit job application
export const submitApplication = (req, res) => {
  upload(req, res, async (err) => {
    try {
      if (err) {
        return res.status(400).json({ message: err.message });
      }
      
      const { job, applicant } = req.body;
      
      // Create application
      const application = new JobApplication({
        job: JSON.parse(job),
        applicant: {
          ...JSON.parse(applicant),
          resumeUrl: req.file ? `/uploads/resumes/${req.file.filename}` : null,
          resumeFilename: req.file ? req.file.originalname : null
        },
        source: 'website'
      });
      
      await application.save();
      
      // Increment application count on job posting
      await JobPosting.findByIdAndUpdate(job.id, {
        $inc: { applications: 1 }
      });
      
      res.status(201).json({ 
        message: 'Application submitted successfully',
        applicationId: application._id 
      });
    } catch (error) {
      console.error('Error submitting application:', error);
      res.status(500).json({ message: 'Error submitting application' });
    }
  });
};

// Get application statistics (admin only)
export const getApplicationStats = async (req, res) => {
  try {
    const stats = {
      total: await JobApplication.countDocuments(),
      pending: await JobApplication.countDocuments({ status: 'pending' }),
      hired: await JobApplication.countDocuments({ status: 'hired' }),
      byDepartment: await JobApplication.aggregate([
        { $group: { _id: '$job.category', count: { $sum: 1 } } }
      ]),
      byStatus: await JobApplication.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } }
      ])
    };
    
    res.json(stats);
  } catch (error) {
    console.error('Error fetching application stats:', error);
    res.status(500).json({ message: 'Error fetching application statistics' });
  }
};