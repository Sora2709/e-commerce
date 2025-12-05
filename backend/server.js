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
// Force HTTPS in Production (ដាក់ឱ្យដំណើរការ HTTPS នៅក្នុង Production)
// ============================================
const forceHttps = (req, res, next) => {
  // Check if we're in production and request is HTTP
  if (process.env.NODE_ENV === 'production') {
    // Check various headers that proxies might set
    const isHttps = 
      req.headers['x-forwarded-proto'] === 'https' ||
      req.headers['x-forwarded-protocol'] === 'https' ||
      req.headers['x-forwarded-ssl'] === 'on' ||
      req.secure
    
    if (!isHttps) {
      // Redirect HTTP to HTTPS
      const httpsUrl = `https://${req.headers.host}${req.url}`
      return res.redirect(301, httpsUrl)
    }
  }
  next()
}

// Apply force HTTPS middleware for all routes
app.use(forceHttps)

// ============================================
// Security Middleware
// ============================================
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "blob:", "https:", "http://e-commerce-backend-sehq.onrender.com"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https:"],
      fontSrc: ["'self'", "https:", "data:"],
      connectSrc: ["'self'", "https://e-commerce-backend-sehq.onrender.com"],
    },
  },
  crossOriginResourcePolicy: { policy: "cross-origin" }
}))

app.use(compression())

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000,
  message: 'Too many requests from this IP'
})
app.use('/api/', limiter)

// ============================================
// CORS Configuration
// ============================================
const allowedOrigins = [
  'https://e-commerce-frontend-1xht.onrender.com',
  'http://localhost:3000',
  'http://localhost:5173',
  'http://127.0.0.1:5173'
]

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true)
    
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy does not allow access from this Origin.'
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
// Static Files with HTTPS
// ============================================
app.use('/uploads', (req, res, next) => {
  // Always use HTTPS for image URLs in production
  if (process.env.NODE_ENV === 'production') {
    // Set cache headers for images
    if (req.path.match(/\.(jpg|jpeg|png|webp|gif)$/i)) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
    }
    
    // Security headers
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin')
  }
  next()
})

app.use('/uploads', express.static(path.join(__dirname, 'uploads'), {
  maxAge: '1y',
  setHeaders: (res, filePath) => {
    // Set proper content type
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
// Request Transformer Middleware
// ============================================
app.use((req, res, next) => {
  // Store original json method
  const originalJson = res.json
  
  // Override json method to transform URLs
  res.json = function(data) {
    if (data && process.env.NODE_ENV === 'production') {
      const transformUrls = (obj) => {
        if (Array.isArray(obj)) {
          return obj.map(item => transformUrls(item))
        } else if (obj && typeof obj === 'object') {
          const newObj = {}
          for (const key in obj) {
            // Transform image URLs
            if (key === 'image' || key === 'images' || key === 'thumbnail' || 
                key.includes('Image') || key.includes('image')) {
              
              if (Array.isArray(obj[key])) {
                newObj[key] = obj[key].map(url => 
                  typeof url === 'string' 
                    ? url.replace('http://e-commerce-backend-sehq.onrender.com', 
                                 'https://e-commerce-backend-sehq.onrender.com')
                    : url
                )
              } else if (typeof obj[key] === 'string') {
                newObj[key] = obj[key].replace(
                  'http://e-commerce-backend-sehq.onrender.com',
                  'https://e-commerce-backend-sehq.onrender.com'
                )
              } else {
                newObj[key] = obj[key]
              }
              
            } else if (typeof obj[key] === 'object' && obj[key] !== null) {
              newObj[key] = transformUrls(obj[key])
            } else {
              newObj[key] = obj[key]
            }
          }
          return newObj
        }
        return obj
      }
      
      data = transformUrls(data)
    }
    
    // Call original json method
    originalJson.call(this, data)
  }
  
  next()
})

app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// ============================================
// API Routes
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
// Helper Endpoints
// ============================================
app.get('/api/secure-url', (req, res) => {
  const { url } = req.query
  
  if (!url) {
    return res.status(400).json({ error: 'URL is required' })
  }
  
  // Convert HTTP to HTTPS for the specific domain
  const secureUrl = url.replace(
    'http://e-commerce-backend-sehq.onrender.com',
    'https://e-commerce-backend-sehq.onrender.com'
  )
  
  res.json({ original: url, secure: secureUrl })
})

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    domain: req.get('host'),
    protocol: req.protocol,
    secure: req.secure
  })
})

// ============================================
// MongoDB Connection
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
})
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error)
    process.exit(1)
  })

// ============================================
// Error Handling
// ============================================
app.use((error, req, res, next) => {
  console.error('Error:', error.message)
  
  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ message: 'File too large. Maximum size is 10MB.' })
  }
  
  if (error.message.includes('Only images')) {
    return res.status(400).json({ message: 'Only image files are allowed' })
  }
  
  res.status(500).json({ 
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? error.message : undefined
  })
})

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    message: 'Route not found',
    suggestion: 'Check /api/health for server status'
  })
})

// ============================================
// Start Server
// ============================================
const PORT = process.env.PORT || 5002

app.listen(PORT, '0.0.0.0', () => {
  console.log(`
🚀 Server Information:
   Port: ${PORT}
   Environment: ${process.env.NODE_ENV || 'development'}
   Domain: e-commerce-backend-sehq.onrender.com
   Protocol: ${process.env.NODE_ENV === 'production' ? 'HTTPS' : 'HTTP'}
   Health: http://localhost:${PORT}/api/health
   
🔒 Security Features:
   HTTPS Enforcement: ${process.env.NODE_ENV === 'production' ? 'ENABLED' : 'DISABLED'}
   CORS: Enabled for frontend domains
   Helmet.js: Active
   Rate Limiting: Active
   
📁 Static Files:
   Uploads: /uploads/
   HTTPS URLs: Automatic conversion enabled
  `)
})