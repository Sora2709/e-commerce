import Return from '../models/Return.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

// Create return request
export const createReturn = async (req, res) => {
  try {
    const { orderId, items, type, reason } = req.body;
    const userId = req.user.id;

    // Verify order belongs to user
    const order = await Order.findOne({ _id: orderId, user: userId });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Create return
    const returnRequest = new Return({
      order: orderId,
      user: userId,
      items,
      type,
      reason,
      status: 'requested'
    });

    await returnRequest.save();
    res.status(201).json(returnRequest);
  } catch (error) {
    console.error('Error creating return:', error);
    res.status(500).json({ message: 'Error creating return request' });
  }
};

// Get user returns
export const getUserReturns = async (req, res) => {
  try {
    const returns = await Return.find({ user: req.user.id })
      .populate('order', 'orderNumber total')
      .populate('items.product', 'name images')
      .sort({ createdAt: -1 });
    
    res.json(returns);
  } catch (error) {
    console.error('Error fetching returns:', error);
    res.status(500).json({ message: 'Error fetching returns' });
  }
};

// Get return by ID
export const getReturnById = async (req, res) => {
  try {
    const returnRequest = await Return.findById(req.params.id)
      .populate('order')
      .populate('items.product')
      .populate('exchangeProduct');
    
    if (!returnRequest) {
      return res.status(404).json({ message: 'Return not found' });
    }
    
    // Check if user owns this return
    if (returnRequest.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    res.json(returnRequest);
  } catch (error) {
    console.error('Error fetching return:', error);
    res.status(500).json({ message: 'Error fetching return' });
  }
};