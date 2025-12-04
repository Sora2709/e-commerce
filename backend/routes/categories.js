// routes/categories.js
import express from 'express'
import Category from '../models/Category.js' // ប្រសិនបើអ្នកមាន Category model
import Product from '../models/Product.js' // បន្ថែម import Product model

const router = express.Router()

// GET /api/categories - ទទួលបានចំណាត់ថ្នាក់ទាំងអស់
router.get('/', async (req, res) => {
  try {
    // ទិន្នន័យចំណាត់ថ្នាក់
    const categories = [
      { 
        _id: 'all', 
        name: 'All Categories', 
        slug: 'all',
        description: 'All products categories',
        image: '/uploads/categories/all.jpg'
      },
      { 
        _id: 'electronics', 
        name: 'Electronics', 
        slug: 'electronics',
        description: 'Electronic devices and gadgets',
        image: '/uploads/categories/electronics.jpg'
      },
      { 
        _id: 'clothing', 
        name: 'Clothing', 
        slug: 'clothing',
        description: 'Fashion and apparel',
        image: '/uploads/categories/clothing.jpg'
      },
      { 
        _id: 'home', 
        name: 'Home & Garden', 
        slug: 'home',
        description: 'Home appliances and garden tools',
        image: '/uploads/categories/home.jpg'
      },
      { 
        _id: 'books', 
        name: 'Books', 
        slug: 'books',
        description: 'Books and stationery',
        image: '/uploads/categories/books.jpg'
      },
      { 
        _id: 'sports', 
        name: 'Sports', 
        slug: 'sports',
        description: 'Sports equipment and accessories',
        image: '/uploads/categories/sports.jpg'
      },
      { 
        _id: 'beauty', 
        name: 'Beauty & Health', 
        slug: 'beauty',
        description: 'Beauty products and health care',
        image: '/uploads/categories/beauty.jpg'
      }
    ]
    
    // ទាញយកចំនួនផលិតផលសម្រាប់រាល់ចំណាត់ថ្នាក់
    const categoriesWithCounts = await Promise.all(
      categories.map(async (category) => {
        let productCount = 0
        
        try {
          if (category.slug === 'all') {
            // រាប់ផលិតផលទាំងអស់
            productCount = await Product.countDocuments({})
          } else {
            // រាប់ផលិតផលតាមចំណាត់ថ្នាក់
            // សន្មតថាផលិតផលមាន field 'category'
            productCount = await Product.countDocuments({ 
              category: category.slug 
            })
            
            // ប្រសិនបើគ្មានផលិតផលជាមួយ field 'category' ដូចគ្នា
            // សាកល្បងស្វែងរកដោយប្រើឈ្មោះចំណាត់ថ្នាក់
            if (productCount === 0) {
              productCount = await Product.countDocuments({
                $or: [
                  { category: category.name },
                  { category: { $regex: category.slug, $options: 'i' } },
                  { category: { $regex: category.name, $options: 'i' } }
                ]
              })
            }
          }
        } catch (error) {
          console.error(`Error counting products for ${category.slug}:`, error)
          // ប្រើតម្លៃ default ប្រសិនបើមានកំហុស
          productCount = 0
        }
        
        return {
          ...category,
          productCount
        }
      })
    )
    
    res.json({
      success: true,
      count: categoriesWithCounts.length,
      data: categoriesWithCounts
    })
  } catch (error) {
    console.error('❌ Error fetching categories:', error)
    res.status(500).json({ 
      success: false,
      message: 'Error fetching categories',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    })
  }
})

// GET /api/categories/:slug/product-count - ទាញយកចំនួនផលិតផលតាមចំណាត់ថ្នាក់
router.get('/:slug/product-count', async (req, res) => {
  try {
    const { slug } = req.params
    
    let productCount = 0
    
    if (slug === 'all') {
      // រាប់ផលិតផលទាំងអស់
      productCount = await Product.countDocuments({})
    } else {
      // រាប់ផលិតផលតាមចំណាត់ថ្នាក់
      productCount = await Product.countDocuments({ 
        category: slug 
      })
      
      // សាកល្បងវិធីផ្សេងទៀតប្រសិនបើគ្មានផលិតផល
      if (productCount === 0) {
        // ស្វែងរកដោយប្រើ regex សម្រាប់ការផ្គូផ្គងតាមភាសា
        const products = await Product.find({})
        productCount = products.filter(product => {
          const productCategory = product.category?.toLowerCase() || ''
          return productCategory.includes(slug.toLowerCase()) ||
                 slug.toLowerCase().includes(productCategory)
        }).length
      }
    }
    
    res.json({
      success: true,
      slug,
      productCount,
      message: `Found ${productCount} products in ${slug} category`
    })
  } catch (error) {
    console.error('❌ Error fetching product count:', error)
    res.status(500).json({ 
      success: false,
      message: 'Error fetching product count',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    })
  }
})

// GET /api/categories/:id - ទទួលបានចំណាត់ថ្នាក់តាម ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params
    
    // ទិន្នន័យចំណាត់ថ្នាក់
    const categories = {
      'all': { 
        _id: 'all', 
        name: 'All Categories', 
        slug: 'all',
        description: 'All products categories',
        image: '/uploads/categories/all.jpg'
      },
      'electronics': { 
        _id: 'electronics', 
        name: 'Electronics', 
        slug: 'electronics',
        description: 'Electronic devices and gadgets',
        image: '/uploads/categories/electronics.jpg'
      },
      'clothing': { 
        _id: 'clothing', 
        name: 'Clothing', 
        slug: 'clothing',
        description: 'Fashion and apparel',
        image: '/uploads/categories/clothing.jpg'
      },
      'home': { 
        _id: 'home', 
        name: 'Home & Garden', 
        slug: 'home',
        description: 'Home appliances and garden tools',
        image: '/uploads/categories/home.jpg'
      },
      'books': { 
        _id: 'books', 
        name: 'Books', 
        slug: 'books',
        description: 'Books and stationery',
        image: '/uploads/categories/books.jpg'
      },
      'sports': { 
        _id: 'sports', 
        name: 'Sports', 
        slug: 'sports',
        description: 'Sports equipment and accessories',
        image: '/uploads/categories/sports.jpg'
      },
      'beauty': { 
        _id: 'beauty', 
        name: 'Beauty & Health', 
        slug: 'beauty',
        description: 'Beauty products and health care',
        image: '/uploads/categories/beauty.jpg'
      }
    }
    
    const category = categories[id] || categories[Object.keys(categories).find(key => categories[key].slug === id)]
    
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      })
    }
    
    // ទាញយកចំនួនផលិតផលសម្រាប់ចំណាត់ថ្នាក់នេះ
    let productCount = 0
    try {
      if (category.slug === 'all') {
        productCount = await Product.countDocuments({})
      } else {
        productCount = await Product.countDocuments({ 
          category: category.slug 
        })
      }
    } catch (error) {
      console.error(`Error counting products for ${category.slug}:`, error)
    }
    
    res.json({
      success: true,
      data: {
        ...category,
        productCount
      }
    })
  } catch (error) {
    console.error('❌ Error fetching category:', error)
    res.status(500).json({ 
      success: false,
      message: 'Error fetching category',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    })
  }
})

export default router