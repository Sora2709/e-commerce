import express from 'express';
import FAQ from '../models/FAQ.js';
import { auth, admin } from '../middleware/auth.js';

const router = express.Router();

// Get all FAQs
router.get('/', async (req, res) => {
  try {
    const faqs = await FAQ.find({ isActive: true }).sort({ category: 1, order: 1 });
    res.json(faqs);
  } catch (error) {
    console.error('Error fetching FAQs:', error);
    res.status(500).json({ message: 'Error fetching FAQs' });
  }
});

// Get FAQs by category
router.get('/category/:category', async (req, res) => {
  try {
    const faqs = await FAQ.find({ 
      category: req.params.category,
      isActive: true 
    }).sort({ order: 1 });
    
    res.json(faqs);
  } catch (error) {
    console.error('Error fetching FAQs by category:', error);
    res.status(500).json({ message: 'Error fetching FAQs by category' });
  }
});

// Admin: Create new FAQ
router.post('/', auth, admin, async (req, res) => {
  try {
    const faq = new FAQ(req.body);
    await faq.save();
    res.status(201).json(faq);
  } catch (error) {
    console.error('Error creating FAQ:', error);
    res.status(400).json({ message: 'Error creating FAQ' });
  }
});

// Admin: Update FAQ
router.put('/:id', auth, admin, async (req, res) => {
  try {
    const faq = await FAQ.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );
    
    if (!faq) {
      return res.status(404).json({ message: 'FAQ not found' });
    }
    
    res.json(faq);
  } catch (error) {
    console.error('Error updating FAQ:', error);
    res.status(400).json({ message: 'Error updating FAQ' });
  }
});

// Admin: Delete FAQ
router.delete('/:id', auth, admin, async (req, res) => {
  try {
    const faq = await FAQ.findByIdAndDelete(req.params.id);
    
    if (!faq) {
      return res.status(404).json({ message: 'FAQ not found' });
    }
    
    res.json({ message: 'FAQ deleted successfully' });
  } catch (error) {
    console.error('Error deleting FAQ:', error);
    res.status(400).json({ message: 'Error deleting FAQ' });
  }
});

// Increment FAQ helpful count
router.post('/:id/helpful', async (req, res) => {
  try {
    const faq = await FAQ.findByIdAndUpdate(
      req.params.id,
      { $inc: { helpful: 1 } },
      { new: true }
    );
    
    if (!faq) {
      return res.status(404).json({ message: 'FAQ not found' });
    }
    
    res.json(faq);
  } catch (error) {
    console.error('Error incrementing helpful count:', error);
    res.status(400).json({ message: 'Error updating FAQ' });
  }
});

// Increment FAQ not helpful count
router.post('/:id/not-helpful', async (req, res) => {
  try {
    const faq = await FAQ.findByIdAndUpdate(
      req.params.id,
      { $inc: { notHelpful: 1 } },
      { new: true }
    );
    
    if (!faq) {
      return res.status(404).json({ message: 'FAQ not found' });
    }
    
    res.json(faq);
  } catch (error) {
    console.error('Error incrementing not helpful count:', error);
    res.status(400).json({ message: 'Error updating FAQ' });
  }
});

// Increment FAQ views
router.post('/:id/view', async (req, res) => {
  try {
    await FAQ.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } }
    );
    
    res.json({ message: 'View counted' });
  } catch (error) {
    console.error('Error incrementing view count:', error);
    res.status(400).json({ message: 'Error updating FAQ' });
  }
});

export default router;