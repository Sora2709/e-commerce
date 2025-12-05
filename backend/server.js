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

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:", "http:"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
    },
  },
  crossOriginResourcePolicy: { policy: "cross-origin" }
}))

app.use(compression())

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
})
app.use('/api/', limiter)

// CORS configuration
const allowedOrigins = [
  'https://e-commerce-frontend-1xht.onrender.com',
  'http://localhost:3000',
  'http://localhost:5173',
  'http://127.0.0.1:5173'
]

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true)
    
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.'
      return callback(new Error(msg), false)
    }
    return callback(null, true)
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Origin', 'Accept']
}))

// Preflight requests
app.options('*', cors())

// Middleware to force HTTPS for static files in production
const forceHttpsForStatic = (req, res, next) => {
  if (process.env.NODE_ENV === 'production' && 
      req.headers['x-forwarded-proto'] === 'http' &&
      req.path.startsWith('/uploads/')) {
    return res.redirect(301, `https://${req.headers.host}${req.url}`)
  }
  next()
}

app.use(forceHttpsForStatic)

// Middleware to convert image URLs to HTTPS
app.use((req, res, next) => {
  const originalJson = res.json
  res.json = function(data) {
    // Convert image URLs from HTTP to HTTPS in production
    if (process.env.NODE_ENV === 'production' && data) {
      const convertUrls = (obj) => {
        if (Array.isArray(obj)) {
          return obj.map(item => convertUrls(item))
        } else if (obj && typeof obj === 'object') {
          const newObj = {}
          for (const key in obj) {
            if (key === 'images' || key === 'image' || key.includes('Image') || key.includes('image')) {
              if (Array.isArray(obj[key])) {
                newObj[key] = obj[key].map(url => 
                  typeof url === 'string' ? url.replace('http://', 'https://') : url
                )
              } else if (typeof obj[key] === 'string') {
                newObj[key] = obj[key].replace('http://', 'https://')
              } else {
                newObj[key] = obj[key]
              }
            } else if (typeof obj[key] === 'object' && obj[key] !== null) {
              newObj[key] = convertUrls(obj[key])
            } else {
              newObj[key] = obj[key]
            }
          }
          return newObj
        }
        return obj
      }
      
      data = convertUrls(data)
    }
    originalJson.call(this, data)
  }
  next()
})

app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Static files with cache control
app.use('/uploads', express.static(path.join(__dirname, 'uploads'), {
  maxAge: '1d',
  setHeaders: (res, path) => {
    res.set('Cache-Control', 'public, max-age=86400')
    // Add Content-Security-Policy header for images
    res.set('Content-Security-Policy', "default-src 'self'; img-src 'self' data: https: http:")
  }
}))

// API Routes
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

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    nodeVersion: process.version
  })
})

// Static file endpoint to get secure URLs
app.get('/api/secure-image-url', (req, res) => {
  const { filename } = req.query
  if (!filename) {
    return res.status(400).json({ error: 'Filename is required' })
  }
  
  const protocol = process.env.NODE_ENV === 'production' ? 'https' : req.protocol
  const host = req.get('host')
  const secureUrl = `${protocol}://${host}/uploads/${filename}`
  
  res.json({ url: secureUrl })
})

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI is not defined in environment variables')
  process.exit(1)
}

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
})
  .then(() => {
    console.log('✅ Connected to MongoDB successfully')
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error)
    process.exit(1)
  })

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Error:', error.message)
  
  // Handle multer errors
  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ 
      message: 'File too large. Maximum size is 5MB.' 
    })
  }
  
  if (error.message.includes('Only images')) {
    return res.status(400).json({ 
      message: 'Only image files (jpeg, jpg, png, webp) are allowed' 
    })
  }
  
  res.status(500).json({ 
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? error.message : undefined
  })
})

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

// Start server
const PORT = process.env.PORT || 5002

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`📂 Environment: ${process.env.NODE_ENV || 'development'}`)
  console.log(`🔗 Health endpoint: http://localhost:${PORT}/api/health`)
  console.log(`🔒 HTTPS enforcement: ${process.env.NODE_ENV === 'production' ? 'Enabled' : 'Disabled'}`)
})