import express from 'express';
import { 
  getTracking, 
  getTrackingByOrder, 
  getUserTrackings,
  updateTracking 
} from '../controllers/trackingController.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/:trackingNumber', getTracking);
router.post('/order', getTrackingByOrder);

// Protected routes
router.get('/user/trackings', auth, getUserTrackings);

// Webhook route (for carrier updates)
router.post('/webhook/update', updateTracking);

export default router;