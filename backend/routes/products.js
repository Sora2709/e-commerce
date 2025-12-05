import express from 'express'
import multer from 'multer'
import path from 'path'
import Product from '../models/Product.js'
import { auth, admin } from '../middleware/auth.js'
import asyncHandler from 'express-async-handler'

const router = express.Router()

// Helper function to convert URLs to HTTPS in production
const convertToSecureUrls = (productObj) => {
  if (!productObj) return productObj
  
  // Handle single image field
  if (productObj.image && typeof productObj.image === 'string') {
    if (process.env.NODE_ENV === 'production' && productObj.image.startsWith('http://')) {
      productObj.image = productObj.image.replace('http://', 'https://')
    }
  }
  
  // Handle images array
  if (productObj.images && Array.isArray(productObj.images)) {
    productObj.images = productObj.images.map(img => {
      if (typeof img === 'string' && process.env.NODE_ENV === 'production' && img.startsWith('http://')) {
        return img.replace('http://', 'https://')
      }
      return img
    })
  }
  
  // Handle thumbnail
  if (productObj.thumbnail && typeof productObj.thumbnail === 'string') {
    if (process.env.NODE_ENV === 'production' && productObj.thumbnail.startsWith('http://')) {
      productObj.thumbnail = productObj.thumbnail.replace('http://', 'https://')
    }
  }
  
  return productObj
}

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, 'product-' + uniqueSuffix + path.extname(file.originalname))
  }
})

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp/
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase())
  const mimetype = allowedTypes.test(file.mimetype)

  if (mimetype && extname) {
    return cb(null, true)
  } else {
    cb(new Error('Only images (jpeg, jpg, png, webp) are allowed'))
  }
}

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  },
  fileFilter: fileFilter
})

// @desc    Upload product image
// @route   POST /api/products/upload
// @access  Private/Admin
router.post('/upload', auth, admin, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ 
        success: false,
        message: 'No file uploaded' 
      })
    }

    // Construct the URL for the uploaded file
    let imageUrl
    if (process.env.NODE_ENV === 'production') {
      // Use HTTPS for production
      imageUrl = `https://${req.get('host')}/uploads/${req.file.filename}`
    } else {
      // Use whatever protocol is used in development
      imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`
    }

    res.json({
      success: true,
      url: imageUrl,
      filename: req.file.filename,
      size: req.file.size,
      message: 'Image uploaded successfully'
    })
  } catch (error) {
    console.error('Upload error:', error)
    res.status(500).json({ 
      success: false,
      message: 'Upload failed: ' + error.message 
    })
  }
})

// Get all products
router.get('/', async (req, res) => {
  try {
    const { 
      category, 
      search, 
      featured, 
      page = 1, 
      limit = 12, 
      sortBy = 'createdAt',
      sortOrder = 'desc',
      inStock 
    } = req.query
    
    let query = {}
    
    if (category) query.category = category

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ]
    }

    if (featured !== undefined) {
      query.featured = featured === 'true'
    }

    if (inStock === 'true') {
      query.stock = { $gt: 0 }
    } else if (inStock === 'false') {
      query.stock = 0
    }

    const sort = {}
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1

    const products = await Product.find(query)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)

    const total = await Product.countDocuments(query)

    // Convert products to include virtual fields + fix mixed content
    const productsWithVirtuals = products.map(product => {
      let productObj = product.toObject({ virtuals: true })
      
      // Apply HTTPS fix for all image URLs
      productObj = convertToSecureUrls(productObj)

      return {
        ...productObj,
        stockStatus: productObj.stock === 0
          ? 'out_of_stock'
          : productObj.stock <= 5
            ? 'low_stock'
            : 'in_stock',
        isOutOfStock: productObj.stock === 0
      }
    })

    res.json({
      products: productsWithVirtuals,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      total,
      hasNext: page < Math.ceil(total / limit),
      hasPrev: page > 1
    })
  } catch (error) {
    console.error('Get products error:', error)
    res.status(500).json({ message: error.message })
  }
})

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    // Convert to include virtual fields and stock status
    let productWithVirtuals = product.toObject({ virtuals: true })
    
    // Apply HTTPS fix for all image URLs
    productWithVirtuals = convertToSecureUrls(productWithVirtuals)
    
    const productWithStockStatus = {
      ...productWithVirtuals,
      stockStatus: productWithVirtuals.stock === 0 ? 'out_of_stock' : 
                   productWithVirtuals.stock <= 5 ? 'low_stock' : 'in_stock',
      isOutOfStock: productWithVirtuals.stock === 0
    }
    
    res.json(productWithStockStatus)
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ message: 'Product not found' })
    }
    console.error('Get product error:', error)
    res.status(500).json({ message: error.message })
  }
})

// @desc    Create a product
// @route   POST /api/products/admin
// @access  Private/Admin
router.post('/admin', auth, admin, async (req, res) => {
  try {
    const { 
      name, 
      description, 
      price, 
      category, 
      stock, 
      images, 
      featured,
      discount,
      brand,
      dimensions,
      warranty
    } = req.body

    // Validate required fields
    if (!name || !description || !price || !category || !stock) {
      return res.status(400).json({ 
        message: 'Please provide all required fields: name, description, price, category, stock' 
      })
    }

    // Validate price and stock
    if (price < 0) {
      return res.status(400).json({ 
        message: 'Price cannot be negative' 
      })
    }

    if (stock < 0) {
      return res.status(400).json({ 
        message: 'Stock cannot be negative' 
      })
    }

    // Convert image URLs to HTTPS in production
    let secureImages = images || []
    if (process.env.NODE_ENV === 'production' && Array.isArray(secureImages)) {
      secureImages = secureImages.map(img => {
        if (typeof img === 'string' && img.startsWith('http://')) {
          return img.replace('http://', 'https://')
        }
        return img
      })
    }

    const product = new Product({
      name,
      description,
      price: parseFloat(price),
      category,
      stock: parseInt(stock),
      images: secureImages,
      featured: featured || false,
      discount: discount || {
        active: false,
        type: 'percentage',
        value: 0
      },
      brand,
      dimensions,
      warranty
    })

    const createdProduct = await product.save()
    
    // Convert to include virtual fields and stock status
    let productWithVirtuals = createdProduct.toObject({ virtuals: true })
    
    // Apply HTTPS fix for all image URLs
    productWithVirtuals = convertToSecureUrls(productWithVirtuals)
    
    const productWithStockStatus = {
      ...productWithVirtuals,
      stockStatus: productWithVirtuals.stock === 0 ? 'out_of_stock' : 
                   productWithVirtuals.stock <= 5 ? 'low_stock' : 'in_stock',
      isOutOfStock: productWithVirtuals.stock === 0
    }

    console.log('Product created:', {
      name: productWithStockStatus.name,
      stock: productWithStockStatus.stock,
      stockStatus: productWithStockStatus.stockStatus,
      discount: productWithStockStatus.discount,
      discountedPrice: productWithStockStatus.discountedPrice,
      isDiscountActive: productWithStockStatus.isDiscountActive
    })

    res.status(201).json(productWithStockStatus)
  } catch (error) {
    console.error('Create product error:', error)
    res.status(400).json({ 
      message: 'Product creation failed', 
      error: error.message 
    })
  }
})

// @desc    Update a product
// @route   PUT /api/products/admin/:id
// @access  Private/Admin
router.put('/admin/:id', auth, admin, async (req, res) => {
  try {
    const { 
      name, 
      description, 
      price, 
      category, 
      stock, 
      images, 
      featured,
      discount,
      brand,
      dimensions,
      warranty
    } = req.body

    const product = await Product.findById(req.params.id)

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    // Validate price and stock if provided
    if (price !== undefined && price < 0) {
      return res.status(400).json({ 
        message: 'Price cannot be negative' 
      })
    }

    if (stock !== undefined && stock < 0) {
      return res.status(400).json({ 
        message: 'Stock cannot be negative' 
      })
    }

    // Convert image URLs to HTTPS in production if provided
    if (images !== undefined && process.env.NODE_ENV === 'production') {
      if (Array.isArray(images)) {
        const secureImages = images.map(img => {
          if (typeof img === 'string' && img.startsWith('http://')) {
            return img.replace('http://', 'https://')
          }
          return img
        })
        product.images = secureImages
      }
    } else if (images !== undefined) {
      product.images = images
    }

    // Update other fields
    product.name = name || product.name
    product.description = description || product.description
    product.price = price ? parseFloat(price) : product.price
    product.category = category || product.category
    product.stock = stock !== undefined ? parseInt(stock) : product.stock
    product.featured = featured !== undefined ? featured : product.featured
    product.discount = discount || product.discount
    product.brand = brand || product.brand
    product.dimensions = dimensions || product.dimensions
    product.warranty = warranty || product.warranty

    const updatedProduct = await product.save()
    
    // Convert to include virtual fields and stock status
    let productWithVirtuals = updatedProduct.toObject({ virtuals: true })
    
    // Apply HTTPS fix for all image URLs
    productWithVirtuals = convertToSecureUrls(productWithVirtuals)
    
    const productWithStockStatus = {
      ...productWithVirtuals,
      stockStatus: productWithVirtuals.stock === 0 ? 'out_of_stock' : 
                   productWithVirtuals.stock <= 5 ? 'low_stock' : 'in_stock',
      isOutOfStock: productWithVirtuals.stock === 0
    }

    console.log('Product updated:', {
      name: productWithStockStatus.name,
      stock: productWithStockStatus.stock,
      stockStatus: productWithStockStatus.stockStatus,
      discount: productWithStockStatus.discount,
      discountedPrice: productWithStockStatus.discountedPrice,
      isDiscountActive: productWithStockStatus.isDiscountActive
    })

    res.json(productWithStockStatus)
  } catch (error) {
    console.error('Update product error:', error)
    if (error.name === 'CastError') {
      return res.status(404).json({ message: 'Product not found' })
    }
    res.status(400).json({ 
      message: 'Product update failed', 
      error: error.message 
    })
  }
})

// @desc    Delete a product
// @route   DELETE /api/products/admin/:id
// @access  Private/Admin
router.delete('/admin/:id', auth, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    await Product.deleteOne({ _id: req.params.id })
    res.json({ message: 'Product removed' })
  } catch (error) {
    console.error('Delete product error:', error)
    res.status(500).json({ message: 'Server Error' })
  }
})

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
router.get('/featured', async (req, res) => {
  try {
    const products = await Product.find({ featured: true })
      .limit(8)
      .sort({ createdAt: -1 })

    const productsWithVirtuals = products.map(product => {
      let productObj = product.toObject({ virtuals: true })
      
      // Apply HTTPS fix for all image URLs
      productObj = convertToSecureUrls(productObj)
      
      return {
        ...productObj,
        stockStatus: productObj.stock === 0 ? 'out_of_stock' : 
                     productObj.stock <= 5 ? 'low_stock' : 'in_stock',
        isOutOfStock: productObj.stock === 0
      }
    })

    res.json(productsWithVirtuals)
  } catch (error) {
    console.error('Get featured products error:', error)
    res.status(500).json({ message: error.message })
  }
})

// @desc    Get products by category
// @route   GET /api/products/category/:category
// @access  Public
router.get('/category/:category', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 12
    const skip = (page - 1) * limit

    const products = await Product.find({ category: req.params.category })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)

    const total = await Product.countDocuments({ category: req.params.category })

    const productsWithVirtuals = products.map(product => {
      let productObj = product.toObject({ virtuals: true })
      
      // Apply HTTPS fix for all image URLs
      productObj = convertToSecureUrls(productObj)
      
      return {
        ...productObj,
        stockStatus: productObj.stock === 0 ? 'out_of_stock' : 
                     productObj.stock <= 5 ? 'low_stock' : 'in_stock',
        isOutOfStock: productObj.stock === 0
      }
    })

    res.json({
      products: productsWithVirtuals,
      page,
      pages: Math.ceil(total / limit),
      total,
      category: req.params.category
    })
  } catch (error) {
    console.error('Get products by category error:', error)
    res.status(500).json({ message: error.message })
  }
})

// ==================== STOCK MANAGEMENT ROUTES ====================

// @desc    Update product stock
// @route   PATCH /api/products/:id/stock
// @access  Private/Admin
router.patch('/:id/stock', auth, admin, asyncHandler(async (req, res) => {
  try {
    const { quantity, operation = 'decrease' } = req.body;
    
    if (!quantity || quantity <= 0) {
      return res.status(400).json({ 
        message: 'Please provide a valid quantity greater than 0' 
      });
    }

    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Update stock based on operation
    if (operation === 'decrease') {
      if (product.stock < quantity) {
        return res.status(400).json({ 
          message: 'Insufficient stock', 
          availableStock: product.stock,
          requested: quantity 
        });
      }
      product.stock -= quantity;
    } else if (operation === 'increase') {
      product.stock += quantity;
    } else {
      return res.status(400).json({ 
        message: 'Invalid operation. Use "decrease" or "increase"' 
      });
    }

    const updatedProduct = await product.save();
    let productWithVirtuals = updatedProduct.toObject({ virtuals: true });
    
    // Apply HTTPS fix for all image URLs
    productWithVirtuals = convertToSecureUrls(productWithVirtuals);
    
    const productWithStockStatus = {
      ...productWithVirtuals,
      stockStatus: productWithVirtuals.stock === 0 ? 'out_of_stock' : 
                   productWithVirtuals.stock <= 5 ? 'low_stock' : 'in_stock',
      isOutOfStock: productWithVirtuals.stock === 0
    };

    res.json({
      message: `Stock updated successfully`,
      product: productWithStockStatus,
      newStock: productWithStockStatus.stock,
      isOutOfStock: productWithStockStatus.stock === 0
    });
  } catch (error) {
    console.error('Update stock error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(500).json({ 
      message: 'Error updating stock',
      error: error.message 
    });
  }
}));

// @desc    Purchase product (decrease stock)
// @route   POST /api/products/:id/purchase
// @access  Public/Private
router.post('/:id/purchase', asyncHandler(async (req, res) => {
  try {
    const { quantity = 1 } = req.body;
    
    if (!quantity || quantity <= 0) {
      return res.status(400).json({ 
        message: 'Please provide a valid quantity greater than 0' 
      });
    }

    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check if product is in stock
    if (product.stock === 0) {
      return res.status(400).json({ 
        message: 'Product is out of stock',
        availableStock: 0,
        isOutOfStock: true
      });
    }

    // Check if sufficient stock available
    if (product.stock < quantity) {
      return res.status(400).json({ 
        message: 'Insufficient stock available', 
        availableStock: product.stock,
        requested: quantity,
        isOutOfStock: product.stock === 0
      });
    }

    // Decrease stock
    product.stock -= quantity;
    const updatedProduct = await product.save();
    let productWithVirtuals = updatedProduct.toObject({ virtuals: true });
    
    // Apply HTTPS fix for all image URLs
    productWithVirtuals = convertToSecureUrls(productWithVirtuals);
    
    const productWithStockStatus = {
      ...productWithVirtuals,
      stockStatus: productWithVirtuals.stock === 0 ? 'out_of_stock' : 
                   productWithVirtuals.stock <= 5 ? 'low_stock' : 'in_stock',
      isOutOfStock: productWithVirtuals.stock === 0
    };

    res.json({
      message: `Purchase successful! ${quantity} item(s) purchased.`,
      product: productWithStockStatus,
      purchasedQuantity: quantity,
      remainingStock: productWithStockStatus.stock,
      isOutOfStock: productWithStockStatus.stock === 0
    });
  } catch (error) {
    console.error('Purchase product error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(500).json({ 
      message: 'Error processing purchase',
      error: error.message 
    });
  }
}));

// @desc    Get out of stock products
// @route   GET /api/products/admin/out-of-stock
// @access  Private/Admin
router.get('/admin/out-of-stock', auth, admin, asyncHandler(async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const products = await Product.find({ stock: 0 })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments({ stock: 0 });

    const productsWithVirtuals = products.map(product => {
      let productObj = product.toObject({ virtuals: true });
      
      // Apply HTTPS fix for all image URLs
      productObj = convertToSecureUrls(productObj);
      
      return {
        ...productObj,
        stockStatus: 'out_of_stock',
        isOutOfStock: true
      };
    });

    res.json({
      products: productsWithVirtuals,
      page,
      pages: Math.ceil(total / limit),
      total,
      hasMore: skip + products.length < total
    });
  } catch (error) {
    console.error('Get out of stock products error:', error);
    res.status(500).json({ 
      message: 'Error fetching out of stock products',
      error: error.message 
    });
  }
}));

// @desc    Get low stock products (less than or equal to 5)
// @route   GET /api/products/admin/low-stock
// @access  Private/Admin
router.get('/admin/low-stock', auth, admin, asyncHandler(async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const products = await Product.find({ 
      stock: { $gt: 0, $lte: 5 } 
    })
      .sort({ stock: 1, createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments({ 
      stock: { $gt: 0, $lte: 5 } 
    });

    const productsWithVirtuals = products.map(product => {
      let productObj = product.toObject({ virtuals: true });
      
      // Apply HTTPS fix for all image URLs
      productObj = convertToSecureUrls(productObj);
      
      return {
        ...productObj,
        stockStatus: 'low_stock',
        isOutOfStock: false
      };
    });

    res.json({
      products: productsWithVirtuals,
      page,
      pages: Math.ceil(total / limit),
      total,
      hasMore: skip + products.length < total
    });
  } catch (error) {
    console.error('Get low stock products error:', error);
    res.status(500).json({ 
      message: 'Error fetching low stock products',
      error: error.message 
    });
  }
}));

// @desc    Bulk update products stock (for admin/import)
// @route   POST /api/products/admin/bulk-stock-update
// @access  Private/Admin
router.post('/admin/bulk-stock-update', auth, admin, asyncHandler(async (req, res) => {
  try {
    const { updates } = req.body;
    
    if (!updates || !Array.isArray(updates)) {
      return res.status(400).json({ 
        message: 'Please provide updates array' 
      });
    }

    const results = [];
    const errors = [];

    for (const update of updates) {
      try {
        const { productId, quantity, operation = 'set' } = update;
        
        const product = await Product.findById(productId);
        
        if (!product) {
          errors.push({ productId, error: 'Product not found' });
          continue;
        }

        let newStock;
        switch (operation) {
          case 'set':
            newStock = quantity;
            break;
          case 'increase':
            newStock = product.stock + quantity;
            break;
          case 'decrease':
            newStock = product.stock - quantity;
            if (newStock < 0) {
              errors.push({ 
                productId, 
                name: product.name,
                error: 'Insufficient stock for decrease operation' 
              });
              continue;
            }
            break;
          default:
            errors.push({ productId, error: 'Invalid operation' });
            continue;
        }

        if (newStock < 0) {
          errors.push({ productId, error: 'Stock cannot be negative' });
          continue;
        }

        product.stock = newStock;
        await product.save();

        let productWithVirtuals = product.toObject({ virtuals: true });
        
        // Apply HTTPS fix for all image URLs
        productWithVirtuals = convertToSecureUrls(productWithVirtuals);
        
        const productWithStockStatus = {
          ...productWithVirtuals,
          stockStatus: productWithVirtuals.stock === 0 ? 'out_of_stock' : 
                       productWithVirtuals.stock <= 5 ? 'low_stock' : 'in_stock',
          isOutOfStock: productWithVirtuals.stock === 0
        };

        results.push({
          productId,
          name: product.name,
          newStock: productWithStockStatus.stock,
          stockStatus: productWithStockStatus.stockStatus,
          isOutOfStock: productWithStockStatus.isOutOfStock
        });

      } catch (error) {
        errors.push({ productId: update.productId, error: error.message });
      }
    }

    res.json({
      message: `Bulk update completed. ${results.length} successful, ${errors.length} failed.`,
      results,
      errors
    });
  } catch (error) {
    console.error('Bulk update stock error:', error);
    res.status(500).json({ 
      message: 'Error processing bulk stock update',
      error: error.message 
    });
  }
}));

// @desc    Purchase multiple products (for cart/order)
// @route   POST /api/products/bulk-purchase
// @access  Public/Private
router.post('/bulk-purchase', asyncHandler(async (req, res) => {
  try {
    const { items } = req.body;
    
    if (!items || !Array.isArray(items)) {
      return res.status(400).json({ 
        message: 'Please provide items array' 
      });
    }

    const results = [];
    const errors = [];
    const updatedProducts = [];

    // First, check all products have sufficient stock
    for (const item of items) {
      const { productId, quantity } = item;
      
      if (!quantity || quantity <= 0) {
        errors.push({ productId, error: 'Invalid quantity' });
        continue;
      }

      const product = await Product.findById(productId);
      
      if (!product) {
        errors.push({ productId, error: 'Product not found' });
        continue;
      }

      if (product.stock < quantity) {
        errors.push({ 
          productId, 
          name: product.name,
          error: 'Insufficient stock',
          availableStock: product.stock,
          requested: quantity
        });
        continue;
      }

      updatedProducts.push({ product, quantity });
    }

    // If any errors, return without updating
    if (errors.length > 0) {
      return res.status(400).json({
        message: 'Some items have insufficient stock',
        errors,
        results: []
      });
    }

    // Update all products stock
    for (const { product, quantity } of updatedProducts) {
      product.stock -= quantity;
      await product.save();

      let productWithVirtuals = product.toObject({ virtuals: true });
      
      // Apply HTTPS fix for all image URLs
      productWithVirtuals = convertToSecureUrls(productWithVirtuals);
      
      const productWithStockStatus = {
        ...productWithVirtuals,
        stockStatus: productWithVirtuals.stock === 0 ? 'out_of_stock' : 
                     productWithVirtuals.stock <= 5 ? 'low_stock' : 'in_stock',
        isOutOfStock: productWithVirtuals.stock === 0
      };

      results.push({
        productId: product._id,
        name: product.name,
        purchasedQuantity: quantity,
        remainingStock: productWithStockStatus.stock,
        stockStatus: productWithStockStatus.stockStatus,
        isOutOfStock: productWithStockStatus.isOutOfStock
      });
    }

    res.json({
      message: `Bulk purchase completed successfully!`,
      results,
      errors: []
    });
  } catch (error) {
    console.error('Bulk purchase products error:', error);
    res.status(500).json({ 
      message: 'Error processing bulk purchase',
      error: error.message 
    });
  }
}));

export default router