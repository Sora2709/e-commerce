import Tracking from '../models/Tracking.js';
import Order from '../models/Order.js';

// Get tracking by number
export const getTracking = async (req, res) => {
  try {
    const { trackingNumber } = req.params;
    
    const tracking = await Tracking.findOne({ 
      trackingNumber,
      isActive: true 
    }).populate('order', 'orderNumber items total');
    
    if (!tracking) {
      return res.status(404).json({ 
        message: 'Tracking information not found' 
      });
    }
    
    res.json(tracking);
  } catch (error) {
    console.error('Error fetching tracking:', error);
    res.status(500).json({ message: 'Error fetching tracking information' });
  }
};

// Get tracking by order number
export const getTrackingByOrder = async (req, res) => {
  try {
    const { orderNumber, email } = req.body;
    
    // Find order by number and email
    const order = await Order.findOne({ 
      orderNumber,
      'shippingAddress.email': email 
    });
    
    if (!order) {
      return res.status(404).json({ 
        message: 'Order not found or email does not match' 
      });
    }
    
    // Find tracking for this order
    const tracking = await Tracking.findOne({ 
      order: order._id,
      isActive: true 
    });
    
    if (!tracking) {
      return res.status(404).json({ 
        message: 'Tracking not available for this order yet' 
      });
    }
    
    res.json(tracking);
  } catch (error) {
    console.error('Error fetching tracking by order:', error);
    res.status(500).json({ message: 'Error fetching tracking information' });
  }
};

// Get user's trackings
export const getUserTrackings = async (req, res) => {
  try {
    const trackings = await Tracking.find({ 
      user: req.user.id,
      isActive: true 
    })
    .populate('order', 'orderNumber total')
    .sort({ createdAt: -1 })
    .limit(10);
    
    res.json(trackings);
  } catch (error) {
    console.error('Error fetching user trackings:', error);
    res.status(500).json({ message: 'Error fetching tracking information' });
  }
};

// Update tracking from carrier webhook
export const updateTracking = async (req, res) => {
  try {
    const { trackingNumber, events } = req.body;
    
    const tracking = await Tracking.findOne({ trackingNumber });
    
    if (!tracking) {
      return res.status(404).json({ message: 'Tracking not found' });
    }
    
    // Update events
    if (events && events.length > 0) {
      tracking.events = [...events, ...tracking.events].slice(0, 50); // Keep last 50 events
      tracking.status = events[0].status; // Latest status
      tracking.lastUpdated = new Date();
      
      // Update order status if delivered
      if (events[0].status === 'delivered') {
        await Order.findByIdAndUpdate(tracking.order, {
          'shipping.deliveredAt': new Date(),
          status: 'delivered'
        });
      }
    }
    
    await tracking.save();
    res.json({ message: 'Tracking updated successfully' });
  } catch (error) {
    console.error('Error updating tracking:', error);
    res.status(500).json({ message: 'Error updating tracking' });
  }
};