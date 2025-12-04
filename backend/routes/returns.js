import express from 'express';
import { 
  createReturn, 
  getUserReturns, 
  getReturnById 
} from '../controllers/returnController.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Protected routes
router.post('/', auth, createReturn);
router.get('/my-returns', auth, getUserReturns);
router.get('/:id', auth, getReturnById);

export default router;