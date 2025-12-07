import Product from '../models/Product.js';
import asyncHandler from 'express-async-handler';

// ============================================
// Helper Functions
// ============================================
const addStockStatusToProduct = (product) => {
  const productObj = product.toObject({ virtuals: true });
  const stock = productObj.stock || 0;
  
  return {
    ...productObj,
    stockStatus: stock === 0 ? 'out_of_stock' : 
                 stock <= 5 ? 'low_stock' : 'in_stock',
    isOutOfStock: stock === 0
  };
};

const handleDatabaseError = (error, res) => {
  if (error.kind === 'ObjectId') {
    return res.status(404).json({ message: 'Product not found' });
  }
  return res.status(500).json({ 
    message: 'Server error',
    error: process.env.NODE_ENV === 'development' ? error.message : undefined
  });
};

// ============================================
// Product Controllers
// ============================================

// @desc    Get all products
// @route   GET /api/products
// @access  Public
export const getProducts = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  
  // Build filter object
  const filter = {};
  
  if (req.query.category) {
    filter.category = req.query.category;
  }
  
  if (req.query.search) {
    filter.$or = [
      { name: { $regex: req.query.search, $options: 'i' } },
      { description: { $regex: req.query.search, $options: 'i' } }
    ];
  }
  
  if (req.query.featured) {
    filter.featured = req.query.featured === 'true';
  }

  if (req.query.inStock === 'true') {
    filter.stock = { $gt: 0 };
  } else if (req.query.inStock === 'false') {
    filter.stock = 0;
  }

  const products = await Product.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Product.countDocuments(filter);
  const productsWithStatus = products.map(addStockStatusToProduct);

  res.json({
    products: productsWithStatus,
    page,
    pages: Math.ceil(total / limit),
    total,
    hasMore: skip + products.length < total
  });
});

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  const productWithStatus = addStockStatusToProduct(product);
  res.json(productWithStatus);
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = asyncHandler(async (req, res) => {
  const {
    name,
    description,
    price,
    category,
    images,
    stock,
    featured,
    discount,
    brand,
    dimensions,
    warranty
  } = req.body;

  // Validate required fields
  if (!name || !description || !price || !category || !stock) {
    return res.status(400).json({ 
      message: 'Please provide all required fields' 
    });
  }

  // Validate price and stock
  if (price < 0) {
    return res.status(400).json({ message: 'Price cannot be negative' });
  }

  if (stock < 0) {
    return res.status(400).json({ message: 'Stock cannot be negative' });
  }

  // Create product
  const product = new Product({
    name,
    description,
    price: parseFloat(price),
    category,
    images: images || [],
    stock: parseInt(stock),
    featured: featured || false,
    discount: discount || { active: false, type: 'percentage', value: 0 },
    brand,
    dimensions,
    warranty
  });

  const createdProduct = await product.save();
  const productWithStatus = addStockStatusToProduct(createdProduct);
  res.status(201).json(productWithStatus);
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = asyncHandler(async (req, res) => {
  const {
    name,
    description,
    price,
    category,
    images,
    stock,
    featured,
    discount,
    brand,
    dimensions,
    warranty
  } = req.body;

  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  // Validate price and stock if provided
  if (price !== undefined && price < 0) {
    return res.status(400).json({ message: 'Price cannot be negative' });
  }

  if (stock !== undefined && stock < 0) {
    return res.status(400).json({ message: 'Stock cannot be negative' });
  }

  // Update fields
  product.name = name || product.name;
  product.description = description || product.description;
  product.price = price ? parseFloat(price) : product.price;
  product.category = category || product.category;
  product.images = images || product.images;
  product.stock = stock ? parseInt(stock) : product.stock;
  product.featured = featured !== undefined ? featured : product.featured;
  product.discount = discount || product.discount;
  product.brand = brand || product.brand;
  product.dimensions = dimensions || product.dimensions;
  product.warranty = warranty || product.warranty;

  const updatedProduct = await product.save();
  const productWithStatus = addStockStatusToProduct(updatedProduct);
  res.json(productWithStatus);
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Product removed' });
});

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
export const getFeaturedProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ featured: true })
    .limit(8)
    .sort({ createdAt: -1 });

  const productsWithStatus = products.map(addStockStatusToProduct);
  res.json(productsWithStatus);
});

// @desc    Get products by category
// @route   GET /api/products/category/:category
// @access  Public
export const getProductsByCategory = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const skip = (page - 1) * limit;

  const products = await Product.find({ category: req.params.category })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Product.countDocuments({ category: req.params.category });
  const productsWithStatus = products.map(addStockStatusToProduct);

  res.json({
    products: productsWithStatus,
    page,
    pages: Math.ceil(total / limit),
    total,
    category: req.params.category
  });
});

// ============================================
// Stock Management Endpoints
// ============================================

// @desc    Update product stock
// @route   PATCH /api/products/:id/stock
// @access  Private/Admin
export const updateProductStock = asyncHandler(async (req, res) => {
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
      message: 'Invalid operation' 
    });
  }

  const updatedProduct = await product.save();
  const productWithStatus = addStockStatusToProduct(updatedProduct);

  res.json({
    message: 'Stock updated successfully',
    product: productWithStatus,
    newStock: productWithStatus.stock
  });
});

// @desc    Purchase product
// @route   POST /api/products/:id/purchase
// @access  Private
export const purchaseProduct = asyncHandler(async (req, res) => {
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

  // Check stock
  if (product.stock === 0) {
    return res.status(400).json({ 
      message: 'Product is out of stock',
      isOutOfStock: true
    });
  }

  if (product.stock < quantity) {
    return res.status(400).json({ 
      message: 'Insufficient stock available', 
      availableStock: product.stock,
      requested: quantity
    });
  }

  // Decrease stock
  product.stock -= quantity;
  const updatedProduct = await product.save();
  const productWithStatus = addStockStatusToProduct(updatedProduct);

  res.json({
    message: 'Purchase successful',
    product: productWithStatus,
    purchasedQuantity: quantity,
    remainingStock: productWithStatus.stock
  });
});

// @desc    Get out of stock products
// @route   GET /api/products/out-of-stock
// @access  Private/Admin
export const getOutOfStockProducts = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const products = await Product.find({ stock: 0 })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Product.countDocuments({ stock: 0 });
  const productsWithStatus = products.map(product => {
    const productObj = addStockStatusToProduct(product);
    return { ...productObj, stockStatus: 'out_of_stock', isOutOfStock: true };
  });

  res.json({
    products: productsWithStatus,
    page,
    pages: Math.ceil(total / limit),
    total,
    hasMore: skip + products.length < total
  });
});

// @desc    Get low stock products
// @route   GET /api/products/low-stock
// @access  Private/Admin
export const getLowStockProducts = asyncHandler(async (req, res) => {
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

  const productsWithStatus = products.map(product => {
    const productObj = addStockStatusToProduct(product);
    return { ...productObj, stockStatus: 'low_stock' };
  });

  res.json({
    products: productsWithStatus,
    page,
    pages: Math.ceil(total / limit),
    total,
    hasMore: skip + products.length < total
  });
});

// @desc    Bulk update products stock
// @route   POST /api/products/bulk-stock-update
// @access  Private/Admin
export const bulkUpdateStock = asyncHandler(async (req, res) => {
  const { updates } = req.body;
  
  if (!updates || !Array.isArray(updates)) {
    return res.status(400).json({ message: 'Please provide updates array' });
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
            errors.push({ productId, name: product.name, error: 'Insufficient stock' });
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

      const productWithStatus = addStockStatusToProduct(product);
      results.push({
        productId,
        name: product.name,
        newStock: productWithStatus.stock,
        stockStatus: productWithStatus.stockStatus
      });

    } catch (error) {
      errors.push({ productId: update.productId, error: error.message });
    }
  }

  res.json({
    message: `Bulk update completed`,
    results,
    errors
  });
});

// @desc    Purchase multiple products
// @route   POST /api/products/bulk-purchase
// @access  Private
export const bulkPurchaseProducts = asyncHandler(async (req, res) => {
  const { items } = req.body;
  
  if (!items || !Array.isArray(items)) {
    return res.status(400).json({ message: 'Please provide items array' });
  }

  const errors = [];
  const stockChecks = [];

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

    stockChecks.push({ product, quantity });
  }

  if (errors.length > 0) {
    return res.status(400).json({
      message: 'Some items have insufficient stock',
      errors
    });
  }

  // Update all products stock
  const results = [];
  for (const { product, quantity } of stockChecks) {
    product.stock -= quantity;
    await product.save();

    const productWithStatus = addStockStatusToProduct(product);
    results.push({
      productId: product._id,
      name: product.name,
      purchasedQuantity: quantity,
      remainingStock: productWithStatus.stock,
      stockStatus: productWithStatus.stockStatus
    });
  }

  res.json({
    message: 'Bulk purchase completed successfully',
    results
  });
});

// ============================================
// Error Handling Middleware
// ============================================
export const handleProductError = (error, req, res, next) => {
  return handleDatabaseError(error, res);
};