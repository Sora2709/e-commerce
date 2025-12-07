import Product from '../models/Product.js';
import asyncHandler from 'express-async-handler';

// Helper function to fix image URLs
const fixImageUrl = (url, req) => {
  if (!url || typeof url !== 'string') return url;
  
  // Already HTTPS
  if (url.startsWith('https://')) return url;
  
  // HTTP to HTTPS for your backend domain
  if (url.includes('e-commerce-backend-sehq.onrender.com')) {
    return url.replace('http://', 'https://');
  }
  
  // Relative URL to absolute HTTPS in production
  if (url.startsWith('/uploads/')) {
    if (process.env.NODE_ENV === 'production') {
      const baseUrl = process.env.BASE_URL || 'https://e-commerce-backend-sehq.onrender.com';
      return `${baseUrl}${url}`;
    } else {
      // In development, use request protocol
      const protocol = req.protocol || 'http';
      const host = req.get('host');
      return `${protocol}://${host}${url}`;
    }
  }
  
  return url;
};

// Helper to fix image arrays
const fixImageArray = (images, req) => {
  if (!images || !Array.isArray(images)) return images;
  
  return images.map(img => {
    if (typeof img === 'string') {
      return fixImageUrl(img, req);
    } else if (img && typeof img === 'object' && img.url) {
      return {
        ...img,
        url: fixImageUrl(img.url, req)
      };
    }
    return img;
  });
};

// Helper to transform product with fixed URLs
const transformProduct = (product, req) => {
  const productObj = product.toObject({ virtuals: true });
  
  // Fix image URLs
  if (productObj.image) {
    productObj.image = fixImageUrl(productObj.image, req);
  }
  
  if (productObj.images && Array.isArray(productObj.images)) {
    productObj.images = fixImageArray(productObj.images, req);
  }
  
  if (productObj.thumbnail) {
    productObj.thumbnail = fixImageUrl(productObj.thumbnail, req);
  }
  
  // Add stock status
  return {
    ...productObj,
    stockStatus: productObj.stock === 0 ? 'out_of_stock' : 
                 productObj.stock <= 5 ? 'low_stock' : 'in_stock',
    isOutOfStock: productObj.stock === 0
  };
};

// @desc    Get all products
// @route   GET /api/products
// @access  Public
export const getProducts = asyncHandler(async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    // Build filter object
    let filter = {};
    
    // Category filter
    if (req.query.category) {
      filter.category = req.query.category;
    }
    
    // Search filter
    if (req.query.search) {
      filter.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } }
      ];
    }
    
    // Featured filter
    if (req.query.featured) {
      filter.featured = req.query.featured === 'true';
    }

    // Stock filter
    if (req.query.inStock === 'true') {
      filter.stock = { $gt: 0 };
    } else if (req.query.inStock === 'false') {
      filter.stock = 0;
    }

    // Get products with filters
    const products = await Product.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // Get total count for pagination
    const total = await Product.countDocuments(filter);
    
    // Transform products with fixed URLs
    const productsWithFixedUrls = products.map(product => 
      transformProduct(product, req)
    );

    console.log('First product with fixed URLs:', productsWithFixedUrls[0] ? {
      name: productsWithFixedUrls[0].name,
      image: productsWithFixedUrls[0].image,
      images: productsWithFixedUrls[0].images?.slice(0, 2),
      protocol: productsWithFixedUrls[0].image?.startsWith('https://') ? 'HTTPS' : 'HTTP'
    } : 'No products');

    res.json({
      products: productsWithFixedUrls,
      page,
      pages: Math.ceil(total / limit),
      total,
      hasMore: skip + products.length < total,
      environment: process.env.NODE_ENV,
      urlFixApplied: process.env.NODE_ENV === 'production'
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ 
      message: 'Error fetching products',
      error: error.message 
    });
  }
});

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
export const getProductById = asyncHandler(async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Transform product with fixed URLs
    const productWithFixedUrls = transformProduct(product, req);
    
    res.json(productWithFixedUrls);
  } catch (error) {
    console.error('Get product by ID error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(500).json({ 
      message: 'Error fetching product',
      error: error.message 
    });
  }
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = asyncHandler(async (req, res) => {
  try {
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
        message: 'Please provide all required fields: name, description, price, category, stock' 
      });
    }

    // Validate price and stock
    if (price < 0) {
      return res.status(400).json({ 
        message: 'Price cannot be negative' 
      });
    }

    if (stock < 0) {
      return res.status(400).json({ 
        message: 'Stock cannot be negative' 
      });
    }

    // Generate correct image URLs
    let fixedImages = [];
    if (images && Array.isArray(images)) {
      fixedImages = images.map(img => {
        if (typeof img === 'string') {
          // Fix URL if it's HTTP
          if (img.includes('http://e-commerce-backend-sehq.onrender.com')) {
            return img.replace('http://', 'https://');
          }
          // If it's a relative URL, make it absolute
          if (img.startsWith('/uploads/') && !img.startsWith('http')) {
            if (process.env.NODE_ENV === 'production') {
              const baseUrl = process.env.BASE_URL || 'https://e-commerce-backend-sehq.onrender.com';
              return `${baseUrl}${img}`;
            } else {
              return `${req.protocol}://${req.get('host')}${img}`;
            }
          }
        }
        return img;
      });
    }

    // Create product
    const product = new Product({
      name,
      description,
      price: parseFloat(price),
      category,
      images: fixedImages,
      stock: parseInt(stock),
      featured: featured || false,
      discount: discount || {
        active: false,
        type: 'percentage',
        value: 0
      },
      brand,
      dimensions,
      warranty
    });

    const createdProduct = await product.save();
    
    // Transform product with fixed URLs
    const productWithFixedUrls = transformProduct(createdProduct, req);

    console.log('Product created with URLs:', {
      name: productWithFixedUrls.name,
      images: productWithFixedUrls.images,
      allHttps: productWithFixedUrls.images?.every(img => 
        typeof img === 'string' ? img.startsWith('https://') : 
        img.url ? img.url.startsWith('https://') : true
      )
    });

    res.status(201).json(productWithFixedUrls);
  } catch (error) {
    console.error('Create product error:', error);
    res.status(400).json({ 
      message: 'Error creating product',
      error: error.message 
    });
  }
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = asyncHandler(async (req, res) => {
  try {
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
      return res.status(400).json({ 
        message: 'Price cannot be negative' 
      });
    }

    if (stock !== undefined && stock < 0) {
      return res.status(400).json({ 
        message: 'Stock cannot be negative' 
      });
    }

    // Fix image URLs if provided
    let fixedImages = product.images;
    if (images !== undefined) {
      if (Array.isArray(images)) {
        fixedImages = images.map(img => {
          if (typeof img === 'string') {
            // Fix HTTP to HTTPS
            if (img.includes('http://e-commerce-backend-sehq.onrender.com')) {
              return img.replace('http://', 'https://');
            }
            // Fix relative URLs
            if (img.startsWith('/uploads/') && !img.startsWith('http')) {
              if (process.env.NODE_ENV === 'production') {
                const baseUrl = process.env.BASE_URL || 'https://e-commerce-backend-sehq.onrender.com';
                return `${baseUrl}${img}`;
              } else {
                return `${req.protocol}://${req.get('host')}${img}`;
              }
            }
          }
          return img;
        });
      } else {
        fixedImages = images;
      }
    }

    // Update fields
    product.name = name || product.name;
    product.description = description || product.description;
    product.price = price ? parseFloat(price) : product.price;
    product.category = category || product.category;
    product.images = fixedImages;
    product.stock = stock ? parseInt(stock) : product.stock;
    product.featured = featured !== undefined ? featured : product.featured;
    product.discount = discount || product.discount;
    product.brand = brand || product.brand;
    product.dimensions = dimensions || product.dimensions;
    product.warranty = warranty || product.warranty;

    const updatedProduct = await product.save();
    
    // Transform product with fixed URLs
    const productWithFixedUrls = transformProduct(updatedProduct, req);

    console.log('Product updated with HTTPS URLs:', {
      name: productWithFixedUrls.name,
      imageCount: productWithFixedUrls.images?.length || 0,
      firstImage: productWithFixedUrls.images?.[0],
      isHttps: productWithFixedUrls.images?.[0]?.startsWith?.('https://') || 
               productWithFixedUrls.images?.[0]?.url?.startsWith?.('https://')
    });

    res.json(productWithFixedUrls);
  } catch (error) {
    console.error('Update product error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(400).json({ 
      message: 'Error updating product',
      error: error.message 
    });
  }
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = asyncHandler(async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await Product.findByIdAndDelete(req.params.id);
    
    res.json({ 
      message: 'Product removed',
      productName: product.name 
    });
  } catch (error) {
    console.error('Delete product error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(500).json({ 
      message: 'Error deleting product',
      error: error.message 
    });
  }
});

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
export const getFeaturedProducts = asyncHandler(async (req, res) => {
  try {
    const products = await Product.find({ featured: true })
      .limit(8)
      .sort({ createdAt: -1 });

    // Transform products with fixed URLs
    const productsWithFixedUrls = products.map(product => 
      transformProduct(product, req)
    );

    res.json(productsWithFixedUrls);
  } catch (error) {
    console.error('Get featured products error:', error);
    res.status(500).json({ 
      message: 'Error fetching featured products',
      error: error.message 
    });
  }
});

// @desc    Get products by category
// @route   GET /api/products/category/:category
// @access  Public
export const getProductsByCategory = asyncHandler(async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    const products = await Product.find({ category: req.params.category })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments({ category: req.params.category });

    // Transform products with fixed URLs
    const productsWithFixedUrls = products.map(product => 
      transformProduct(product, req)
    );

    res.json({
      products: productsWithFixedUrls,
      page,
      pages: Math.ceil(total / limit),
      total,
      category: req.params.category
    });
  } catch (error) {
    console.error('Get products by category error:', error);
    res.status(500).json({ 
      message: 'Error fetching products by category',
      error: error.message 
    });
  }
});

// ==================== STOCK MANAGEMENT ENDPOINTS ====================

// @desc    Update product stock
// @route   PATCH /api/products/:id/stock
// @access  Private/Admin
export const updateProductStock = asyncHandler(async (req, res) => {
  try {
    const { quantity, operation = 'decrease' } = req.body; // operation: 'decrease' or 'increase'
    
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
    const productWithFixedUrls = transformProduct(updatedProduct, req);

    res.json({
      message: `Stock updated successfully`,
      product: productWithFixedUrls,
      newStock: productWithFixedUrls.stock,
      isOutOfStock: productWithFixedUrls.stock === 0
    });
  } catch (error) {
    console.error('Update stock error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(500).json({ 
      message: 'Error updating stock',
      error: error.message 
    });
  }
});

// @desc    Get out of stock products
// @route   GET /api/products/out-of-stock
// @access  Private/Admin
export const getOutOfStockProducts = asyncHandler(async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const products = await Product.find({ stock: 0 })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments({ stock: 0 });

    // Transform products with fixed URLs
    const productsWithFixedUrls = products.map(product => 
      transformProduct(product, req)
    );

    res.json({
      products: productsWithFixedUrls,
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
});

// @desc    Get low stock products (less than or equal to 5)
// @route   GET /api/products/low-stock
// @access  Private/Admin
export const getLowStockProducts = asyncHandler(async (req, res) => {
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

    // Transform products with fixed URLs
    const productsWithFixedUrls = products.map(product => 
      transformProduct(product, req)
    );

    res.json({
      products: productsWithFixedUrls,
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
});

// @desc    One-time function to migrate all product images to HTTPS
// @route   GET /api/products/migrate-images-to-https
// @access  Private/Admin
export const migrateImagesToHttps = asyncHandler(async (req, res) => {
  try {
    if (process.env.NODE_ENV !== 'production') {
      return res.status(400).json({
        message: 'This endpoint is only available in production'
      });
    }

    const products = await Product.find({});
    let updatedCount = 0;
    const results = [];

    for (const product of products) {
      let needsUpdate = false;
      const originalProduct = { ...product.toObject() };

      // Fix single image field
      if (product.image && product.image.includes('http://e-commerce-backend-sehq.onrender.com')) {
        product.image = product.image.replace('http://', 'https://');
        needsUpdate = true;
      }

      // Fix images array
      if (product.images && Array.isArray(product.images)) {
        product.images = product.images.map(img => {
          if (typeof img === 'string' && img.includes('http://e-commerce-backend-sehq.onrender.com')) {
            needsUpdate = true;
            return img.replace('http://', 'https://');
          } else if (img && typeof img === 'object' && img.url && 
                     img.url.includes('http://e-commerce-backend-sehq.onrender.com')) {
            needsUpdate = true;
            return { ...img, url: img.url.replace('http://', 'https://') };
          }
          return img;
        });
      }

      if (needsUpdate) {
        await product.save();
        updatedCount++;
        
        results.push({
          productId: product._id,
          name: product.name,
          originalImages: originalProduct.images,
          updatedImages: product.images
        });
      }
    }

    res.json({
      success: true,
      message: `Updated ${updatedCount} products to use HTTPS URLs`,
      totalProducts: products.length,
      updatedCount,
      results: results.slice(0, 10) // Show first 10 results
    });

  } catch (error) {
    console.error('Migrate images to HTTPS error:', error);
    res.status(500).json({
      message: 'Error migrating images to HTTPS',
      error: error.message
    });
  }
});

// The rest of your endpoints remain the same (purchaseProduct, bulkUpdateStock, bulkPurchaseProducts)
// Just make sure to use transformProduct() function for any product responses

// @desc    Purchase product (decrease stock)
// @route   POST /api/products/:id/purchase
// @access  Public/Private
export const purchaseProduct = asyncHandler(async (req, res) => {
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
    const productWithFixedUrls = transformProduct(updatedProduct, req);

    res.json({
      message: `Purchase successful! ${quantity} item(s) purchased.`,
      product: productWithFixedUrls,
      purchasedQuantity: quantity,
      remainingStock: productWithFixedUrls.stock,
      isOutOfStock: productWithFixedUrls.stock === 0
    });
  } catch (error) {
    console.error('Purchase product error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(500).json({ 
      message: 'Error processing purchase',
      error: error.message 
    });
  }
});

// @desc    Bulk update products stock (for admin/import)
// @route   POST /api/products/bulk-stock-update
// @access  Private/Admin
export const bulkUpdateStock = asyncHandler(async (req, res) => {
  try {
    const { updates } = req.body; // Array of { productId, quantity, operation }
    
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

        const productWithFixedUrls = transformProduct(product, req);

        results.push({
          productId,
          name: product.name,
          newStock: productWithFixedUrls.stock,
          stockStatus: productWithFixedUrls.stockStatus,
          isOutOfStock: productWithFixedUrls.isOutOfStock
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
});

// @desc    Purchase multiple products (for cart/order)
// @route   POST /api/products/bulk-purchase
// @access  Public/Private
export const bulkPurchaseProducts = asyncHandler(async (req, res) => {
  try {
    const { items } = req.body; // Array of { productId, quantity }
    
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

      const productWithFixedUrls = transformProduct(product, req);

      results.push({
        productId: product._id,
        name: product.name,
        purchasedQuantity: quantity,
        remainingStock: productWithFixedUrls.stock,
        stockStatus: productWithFixedUrls.stockStatus,
        isOutOfStock: productWithFixedUrls.isOutOfStock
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
});