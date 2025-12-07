import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import helmet from 'helmet'
import compression from 'compression'
import rateLimit from 'express-rate-limit'

// Import routes
import authRoutes from './routes/auth.js'
import productRoutes from './routes/products.js'
import orderRoutes from './routes/orders.js'
import userRoutes from './routes/users.js'
import stripeRoutes from './routes/stripe.js'
import adminRoutes from './routes/admin.js'
import uploadRoutes from './routes/upload.js'
import categoryRoutes from './routes/categories.js'
import faqRoutes from './routes/faq.js'
import shippingRoutes from './routes/shipping.js'
import returnRoutes from './routes/returns.js'
import trackingRoutes from './routes/tracking.js'
import careersRoutes from './routes/careers.js'

// Load environment variables
dotenv.config()

// Initialize Express app
const app = express()

// Get directory name for ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// ============================================
// CRITICAL: Configure for Render.com
// ============================================
// Trust Render.com's proxy
app.set('trust proxy', 1)

// Auto-detect environment if not set
if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = app.get('env')
}

// Force production on Render.com
const isRender = process.env.RENDER || false
if (isRender) {
  process.env.NODE_ENV = 'production'
  console.log('🔧 Detected Render.com environment, forcing NODE_ENV=production')
}

console.log(`🏁 Starting server in ${process.env.NODE_ENV} mode`)

// ============================================
// PROTOCOL FIXER FOR RENDER.COM
// ============================================
const protocolFixer = (req, res, next) => {
  // Fix protocol for Render.com
  if (req.headers['x-forwarded-proto']) {
    req.protocol = req.headers['x-forwarded-proto'].split(',')[0]
  }
  
  // Always use HTTPS on production
  if (process.env.NODE_ENV === 'production') {
    req.protocol = 'https'
    req.baseUrl = process.env.BASE_URL || `https://${req.get('host')}`
  } else {
    req.baseUrl = `${req.protocol}://${req.get('host')}`
  }
  
  next()
}

app.use(protocolFixer)

// ============================================
// HTTPS ENFORCEMENT (Production Only)
// ============================================
if (process.env.NODE_ENV === 'production') {
  app.use((req, res, next) => {
    // Skip for localhost in development
    if (req.hostname === 'localhost' || req.hostname === '127.0.0.1') {
      return next()
    }
    
    // Check if already HTTPS
    const isHttps = 
      req.secure ||
      req.headers['x-forwarded-proto'] === 'https' ||
      req.headers['x-forwarded-ssl'] === 'on'
    
    if (!isHttps) {
      // Redirect to HTTPS
      const httpsUrl = `https://${req.headers.host}${req.url}`
      console.log(`🔄 Redirecting HTTP to HTTPS: ${httpsUrl}`)
      return res.redirect(301, httpsUrl)
    }
    
    next()
  })
  console.log('🔒 HTTPS enforcement: ENABLED')
} else {
  console.log('🔓 HTTPS enforcement: DISABLED (development mode)')
}

// ============================================
// URL HELPER MIDDLEWARE
// ============================================
app.use((req, res, next) => {
  // Helper to get correct image URL
  req.getImageUrl = (filename) => {
    if (!filename) return null
    
    // Remove any existing path
    const cleanFilename = filename.replace(/^.*[\\\/]/, '')
    
    if (process.env.NODE_ENV === 'production') {
      const baseUrl = process.env.BASE_URL || 'https://e-commerce-backend-sehq.onrender.com'
      return `${baseUrl}/uploads/${cleanFilename}`
    } else {
      return `${req.protocol}://${req.get('host')}/uploads/${cleanFilename}`
    }
  }
  
  // Helper to fix any URL to HTTPS
  req.fixUrl = (url) => {
    if (!url || typeof url !== 'string') return url
    
    // Already HTTPS
    if (url.startsWith('https://')) return url
    
    // HTTP to HTTPS
    if (url.startsWith('http://e-commerce-backend-sehq.onrender.com')) {
      return url.replace('http://', 'https://')
    }
    
    // Relative URL to absolute HTTPS
    if (url.startsWith('/uploads/')) {
      const baseUrl = process.env.BASE_URL || 'https://e-commerce-backend-sehq.onrender.com'
      return `${baseUrl}${url}`
    }
    
    return url
  }
  
  next()
})

// ============================================
// SECURITY MIDDLEWARE
// ============================================
app.use(helmet({
  contentSecurityPolicy: process.env.NODE_ENV === 'production' ? {
    directives: {
      defaultSrc: ["'self'"],
      imgSrc: [
        "'self'",
        "data:",
        "blob:",
        "https:",
        "https://e-commerce-backend-sehq.onrender.com"
      ],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https:"],
      fontSrc: ["'self'", "https:", "data:"],
      connectSrc: ["'self'", "https://e-commerce-backend-sehq.onrender.com"]
    }
  } : false,
  crossOriginResourcePolicy: { policy: "cross-origin" }
}))

app.use(compression())

// Rate limiting (stricter in production)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: process.env.NODE_ENV === 'production' ? 200 : 1000,
  message: 'សូមអភ័យទោស! អ្នកបានធ្វើការស្នើសុំច្រើនពេក។ សូមព្យាយាមម្តងទៀតក្រោយមក។'
})
app.use('/api/', limiter)

// ============================================
// CORS CONFIGURATION
// ============================================
const allowedOrigins = process.env.ALLOWED_ORIGINS 
  ? process.env.ALLOWED_ORIGINS.split(',') 
  : [
      'https://e-commerce-frontend-1xht.onrender.com',
      'http://localhost:3000',
      'http://localhost:5173',
      'http://127.0.0.1:5173'
    ]

console.log('🌐 Allowed CORS origins:', allowedOrigins)

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true)
    
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = `ដើមកំណើត ${origin} មិនត្រូវបានអនុញ្ញាតដោយ CORS policy របស់យើងទេ។`
      return callback(new Error(msg), false)
    }
    return callback(null, true)
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}))

// Handle preflight requests
app.options('*', cors())

// ============================================
// STATIC FILES (UPLOADS)
// ============================================
app.use('/uploads', (req, res, next) => {
  // Security headers for uploads
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin')
  
  if (process.env.NODE_ENV === 'production') {
    // Cache images for 1 year
    if (req.path.match(/\.(jpg|jpeg|png|webp|gif)$/i)) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
    }
  }
  next()
})

app.use('/uploads', express.static(path.join(__dirname, 'uploads'), {
  maxAge: process.env.NODE_ENV === 'production' ? '1y' : '0',
  setHeaders: (res, filePath) => {
    const ext = path.extname(filePath)
    const mimeTypes = {
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.png': 'image/png',
      '.webp': 'image/webp',
      '.gif': 'image/gif'
    }
    if (mimeTypes[ext]) {
      res.setHeader('Content-Type', mimeTypes[ext])
    }
  }
}))

// ============================================
// GLOBAL RESPONSE TRANSFORMER
// ============================================
app.use((req, res, next) => {
  const originalJson = res.json
  
  res.json = function(data) {
    if (data && process.env.NODE_ENV === 'production') {
      const transformUrls = (obj) => {
        if (!obj || typeof obj !== 'object') return obj
        
        if (Array.isArray(obj)) {
          return obj.map(item => transformUrls(item))
        }
        
        const newObj = { ...obj }
        
        // Fields that might contain URLs
        const urlFields = ['image', 'images', 'thumbnail', 'profileImage', 
                          'avatar', 'banner', 'logo', 'icon', 'photo', 
                          'picture', 'url', 'imageUrl', 'photoUrl']
        
        Object.keys(newObj).forEach(key => {
          const value = newObj[key]
          
          // Check if this field contains URLs
          const isUrlField = urlFields.includes(key) || 
                           key.toLowerCase().includes('image') || 
                           key.toLowerCase().includes('url')
          
          // Transform string URLs
          if (isUrlField && typeof value === 'string') {
            newObj[key] = req.fixUrl(value)
          }
          // Transform arrays of URLs
          else if (isUrlField && Array.isArray(value)) {
            newObj[key] = value.map(item => 
              typeof item === 'string' ? req.fixUrl(item) : item
            )
          }
          // Recursively transform nested objects
          else if (value && typeof value === 'object') {
            newObj[key] = transformUrls(value)
          }
        })
        
        return newObj
      }
      
      data = transformUrls(data)
    }
    
    return originalJson.call(this, data)
  }
  
  next()
})

app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// ============================================
// API ROUTES
// ============================================
app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/users', userRoutes)
app.use('/api/stripe', stripeRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/upload', uploadRoutes)
app.use('/api/categories', categoryRoutes)
app.use('/api/faq', faqRoutes)
app.use('/api/shipping', shippingRoutes)
app.use('/api/returns', returnRoutes)
app.use('/api/tracking', trackingRoutes)
app.use('/api/careers', careersRoutes)

// ============================================
// UTILITY ENDPOINTS
// ============================================
// Test URL fixing
app.get('/api/test-url-fix', (req, res) => {
  const testUrls = [
    'http://e-commerce-backend-sehq.onrender.com/uploads/test.jpg',
    '/uploads/product-123.jpg',
    'https://e-commerce-backend-sehq.onrender.com/uploads/secure.jpg',
    'data:image/png;base64,...'
  ]
  
  const results = testUrls.map(url => ({
    original: url,
    fixed: req.fixUrl(url),
    secure: req.fixUrl(url).startsWith('https://')
  }))
  
  res.json({
    environment: process.env.NODE_ENV,
    baseUrl: req.baseUrl,
    protocol: req.protocol,
    results
  })
})

// System health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    nodeVersion: process.version,
    platform: process.platform,
    memory: process.memoryUsage(),
    uptime: process.uptime(),
    protocol: {
      requestProtocol: req.protocol,
      secure: req.secure,
      headers: {
        'x-forwarded-proto': req.headers['x-forwarded-proto'],
        host: req.headers.host
      }
    },
    features: {
      httpsEnforcement: process.env.NODE_ENV === 'production',
      urlFixing: process.env.NODE_ENV === 'production',
      rateLimiting: true,
      compression: true,
      helmet: true
    }
  })
})

// Fix database URLs (one-time migration)
app.post('/api/fix-database-urls', async (req, res) => {
  if (process.env.NODE_ENV !== 'production') {
    return res.status(400).json({
      error: 'មុខងារនេះអាចប្រើបានតែនៅក្នុង production'
    })
  }
  
  try {
    const Product = (await import('./models/Product.js')).default
    const User = (await import('./models/User.js')).default
    
    const [products, users] = await Promise.all([
      Product.find({}),
      User.find({})
    ])
    
    let fixedProducts = 0
    let fixedUsers = 0
    
    // Fix product URLs
    for (const product of products) {
      let changed = false
      
      if (product.image && product.image.includes('http://')) {
        product.image = req.fixUrl(product.image)
        changed = true
      }
      
      if (product.images && Array.isArray(product.images)) {
        product.images = product.images.map(img => 
          typeof img === 'string' ? req.fixUrl(img) : img
        )
        changed = true
      }
      
      if (changed) {
        await product.save()
        fixedProducts++
      }
    }
    
    // Fix user URLs
    for (const user of users) {
      if (user.profileImage && user.profileImage.includes('http://')) {
        user.profileImage = req.fixUrl(user.profileImage)
        await user.save()
        fixedUsers++
      }
    }
    
    res.json({
      success: true,
      message: 'ជោគជ័យក្នុងការកែសម្រួល URLs',
      fixedProducts,
      fixedUsers,
      totalProducts: products.length,
      totalUsers: users.length
    })
    
  } catch (error) {
    console.error('កំហុសក្នុងការកែសម្រួល URLs:', error)
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
})

// ============================================
// MONGODB CONNECTION
// ============================================
const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI is not defined')
  process.exit(1)
}

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000,
  retryWrites: true,
  w: 'majority'
})
  .then(() => console.log('✅ ភ្ជាប់ទៅ MongoDB បានជោគជ័យ'))
  .catch((error) => {
    console.error('❌ កំហុសក្នុងការភ្ជាប់ទៅ MongoDB:', error)
    process.exit(1)
  })

// ============================================
// ERROR HANDLING
// ============================================
app.use((error, req, res, next) => {
  console.error('កំហុស:', error.message)
  
  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ 
      message: 'ឯកសារធំពេក។ ទំហំអតិបរមាគឺ 10MB។' 
    })
  }
  
  if (error.message.includes('Only images')) {
    return res.status(400).json({ 
      message: 'មានតែឯកសាររូបភាពប៉ុណ្ណោះដែលត្រូវបានអនុញ្ញាត' 
    })
  }
  
  res.status(500).json({ 
    message: 'កំហុសផ្ទៃក្នុងសេវាកម្ម',
    error: process.env.NODE_ENV === 'development' ? error.message : undefined
  })
})

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    message: 'ផ្លូវនេះមិនត្រូវបានរកឃើញទេ',
    suggestion: 'សូមពិនិត្យ /api/health សម្រាប់ស្ថានភាពសេវាកម្ម'
  })
})

// ============================================
// START SERVER
// ============================================
const PORT = process.env.PORT || 5002

app.listen(PORT, '0.0.0.0', () => {
  console.log(`
🌈 សេវាកម្ម E-commerce Backend
   ចាប់ផ្តើមដំណើរការជោគជ័យ!

📊 ព័ត៌មានសេវាកម្ម:
   Port: ${PORT}
   បរិស្ថាន: ${process.env.NODE_ENV}
   ដែន: e-commerce-backend-sehq.onrender.com
   ពិធីការ: ${process.env.NODE_ENV === 'production' ? 'HTTPS' : 'HTTP'}
   ពិនិត្យសុខភាព: https://e-commerce-backend-sehq.onrender.com/api/health

🔒 លក្ខណៈពិសេសសុវត្ថិភាព:
   HTTPS: ${process.env.NODE_ENV === 'production' ? 'បានបើក' : 'បានបិទ'}
   CORS: បានបើកសម្រាប់ដែនដែលបានអនុញ្ញាត
   កំណត់អត្រា: បានបើក
   URL Fixing: ${process.env.NODE_ENV === 'production' ? 'សកម្ម' : 'អសកម្ម'}

📁 ឯកសារស្ថានិក:
   Uploads: /uploads/
   ការផ្លាស់ប្តូរ URL: ស្វ័យប្រវត្តិទៅ HTTPS

🛠️ ចំណុចប្រទាក់ឧបករណ៍:
   /api/test-url-fix - ពិនិត្យការផ្លាស់ប្តូរ URL
   /api/fix-database-urls - កែសម្រួល URLs នៅក្នុងទិន្នន័យ (POST)
   /api/health - ពិនិត្យស្ថានភាពសេវាកម្ម

📝 កំណត់ចំណាំ:
   រូបភាពទាំងអស់នឹងត្រូវបានបំលែងដោយស្វ័យប្រវត្តិទៅ HTTPS
   ក្នុងបរិស្ថាន production
  `)
})