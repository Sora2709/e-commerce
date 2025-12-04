import express from 'express';
import { 
  getJobPostings, 
  getJobPosting, 
  submitApplication,
  getApplicationStats 
} from '../controllers/careerController.js';
import { auth, admin } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/jobs', getJobPostings);
router.get('/jobs/:slug', getJobPosting);
router.post('/apply', submitApplication);

// Admin routes
router.get('/admin/stats', auth, admin, getApplicationStats);

export default router;