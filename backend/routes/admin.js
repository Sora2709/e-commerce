import express from 'express';
import { auth, admin } from '../middleware/auth.js';
import User from '../models/User.js';
import Product from '../models/Product.js';

const router = express.Router();

// ===== USER MANAGEMENT ROUTES =====
// Get all users
router.get('/users', auth, admin, async (req, res) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 })
    res.json(users)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Delete user
router.delete('/users/:id', auth, admin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    // Prevent deleting admin users
    if (user.role === 'admin') {
      return res.status(400).json({ message: 'Cannot delete admin users' })
    }

    await User.findByIdAndDelete(req.params.id)
    res.json({ message: 'User deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Update user role
router.put('/users/:id/role', auth, admin, async (req, res) => {
  try {
    const { role } = req.body
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-password')
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }
    
    res.json(user)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// ===== PRODUCT MANAGEMENT ROUTES =====
// Get all products (admin view)
router.get('/products', auth, admin, async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new product
router.post('/products', auth, admin, async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      images,
      stock,
      featured,
      brand,
      dimensions,
      warranty,
      discount // ADD DISCOUNT FIELD
    } = req.body;

    // Validate required fields
    if (!name || !description || !price || !category || !stock) {
      return res.status(400).json({ 
        message: 'Name, description, price, category, and stock are required' 
      });
    }

    // Validate discount if provided
    if (discount) {
      if (discount.active) {
        if (!discount.type || !discount.value) {
          return res.status(400).json({ 
            message: 'Discount type and value are required when discount is active' 
          });
        }

        if (discount.type === 'percentage' && (discount.value < 0 || discount.value > 100)) {
          return res.status(400).json({ 
            message: 'Discount percentage must be between 0 and 100' 
          });
        }

        if (discount.type === 'fixed' && discount.value < 0) {
          return res.status(400).json({ 
            message: 'Fixed discount must be a positive number' 
          });
        }

        // Validate dates if provided
        if (discount.startDate && discount.endDate) {
          const startDate = new Date(discount.startDate);
          const endDate = new Date(discount.endDate);
          
          if (startDate >= endDate) {
            return res.status(400).json({ 
              message: 'Discount end date must be after start date' 
            });
          }
        }
      }
    }

    const product = new Product({
      name,
      description,
      price: Number(price),
      category,
      images: images || ['https://via.placeholder.com/300x300?text=No+Image'],
      stock: Number(stock),
      featured: featured || false,
      brand: brand || '',
      dimensions: dimensions || {},
      warranty: warranty || 'No warranty',
      discount: discount || { // ADD DISCOUNT TO PRODUCT
        active: false,
        type: 'percentage',
        value: 0,
        startDate: null,
        endDate: null
      },
      user: req.user._id
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    console.error('Product creation error:', error);
    res.status(400).json({ 
      message: error.message,
      details: error.errors ? Object.values(error.errors).map(e => e.message) : []
    });
  }
});

// Update a product
router.put('/products/:id', auth, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Validate discount if provided in update
    if (req.body.discount) {
      const { discount } = req.body;
      
      if (discount.active) {
        if (!discount.type || discount.value === undefined) {
          return res.status(400).json({ 
            message: 'Discount type and value are required when discount is active' 
          });
        }

        if (discount.type === 'percentage' && (discount.value < 0 || discount.value > 100)) {
          return res.status(400).json({ 
            message: 'Discount percentage must be between 0 and 100' 
          });
        }

        if (discount.type === 'fixed' && discount.value < 0) {
          return res.status(400).json({ 
            message: 'Fixed discount must be a positive number' 
          });
        }

        // Validate dates if provided
        if (discount.startDate && discount.endDate) {
          const startDate = new Date(discount.startDate);
          const endDate = new Date(discount.endDate);
          
          if (startDate >= endDate) {
            return res.status(400).json({ 
              message: 'Discount end date must be after start date' 
            });
          }
        }
      }
    }

    // Update allowed fields - ADD DISCOUNT TO ALLOWED UPDATES
    const allowedUpdates = [
      'name', 'description', 'price', 'category', 'images', 'stock', 
      'featured', 'brand', 'dimensions', 'warranty', 'discount'
    ];
    
    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        // For discount field, we want to merge with existing discount to preserve fields not being updated
        if (field === 'discount' && req.body.discount) {
          product.discount = {
            ...product.discount,
            ...req.body.discount
          };
        } else {
          product[field] = req.body[field];
        }
      }
    });

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } catch (error) {
    console.error('Product update error:', error);
    res.status(400).json({ 
      message: error.message,
      details: error.errors ? Object.values(error.errors).map(e => e.message) : []
    });
  }
});

// Delete a product
router.delete('/products/:id', auth, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ===== DISCOUNT MANAGEMENT ROUTES =====
// Get products with active discounts
router.get('/products/discounted', auth, admin, async (req, res) => {
  try {
    const products = await Product.find({
      'discount.active': true,
      'discount.value': { $gt: 0 }
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Bulk update product discounts
router.patch('/products/discount/bulk', auth, admin, async (req, res) => {
  try {
    const { productIds, discountData } = req.body;
    
    // Validate discount data
    if (discountData.active) {
      if (!discountData.type || discountData.value === undefined) {
        return res.status(400).json({ 
          message: 'Discount type and value are required when discount is active' 
        });
      }

      if (discountData.type === 'percentage' && (discountData.value < 0 || discountData.value > 100)) {
        return res.status(400).json({ 
          message: 'Discount percentage must be between 0 and 100' 
        });
      }

      if (discountData.type === 'fixed' && discountData.value < 0) {
        return res.status(400).json({ 
          message: 'Fixed discount must be a positive number' 
        });
      }
    }

    const result = await Product.updateMany(
      { _id: { $in: productIds } },
      { $set: { discount: discountData } }
    );
    
    res.json({ 
      message: `Updated ${result.modifiedCount} products`,
      modifiedCount: result.modifiedCount
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;