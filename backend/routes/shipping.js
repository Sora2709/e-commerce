import express from 'express';
import { 
  getShippingMethods, 
  calculateShipping 
} from '../controllers/shippingController.js';
import { auth, admin } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/methods', getShippingMethods);
router.post('/calculate', calculateShipping);

export default router;