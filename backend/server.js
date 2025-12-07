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
// Force HTTPS in Production
// ============================================
const forceHttps = (req, res, next) => {
  if (process.env.NODE_ENV === 'production') {
    const isHttps = 
      req.headers['x-forwarded-proto'] === 'https' ||
      req.headers['x-forwarded-protocol'] === 'https' ||
      req.headers['x-forwarded-ssl'] === 'on' ||
      req.secure
    
    if (!isHttps) {
      const httpsUrl = `https://${req.headers.host}${req.url}`
      return res.redirect(301, httpsUrl)
    }
  }
  next()
}

app.use(forceHttps)

// ============================================
// Security Middleware
// ============================================
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "blob:", "https:", "https://e-commerce-backend-sehq.onrender.com"],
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
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true)
    }
    const msg = 'The CORS policy does not allow access from this Origin.'
    return callback(new Error(msg), false)
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}))

app.options('*', cors())

// ============================================
// Static Files with HTTPS
// ============================================
const serveStaticWithSecurity = (req, res, next) => {
  if (process.env.NODE_ENV === 'production') {
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin')
  }
  next()
}

app.use('/uploads', serveStaticWithSecurity)

app.use('/uploads', express.static(path.join(__dirname, 'uploads'), {
  maxAge: '1y',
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
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
  }
}))

// ============================================
// Request Transformer Middleware
// ============================================
const transformResponseUrls = (req, res, next) => {
  if (process.env.NODE_ENV === 'production') {
    const originalJson = res.json
    
    res.json = function(data) {
      if (data) {
        const transformUrls = (obj) => {
          if (Array.isArray(obj)) {
            return obj.map(item => transformUrls(item))
          } else if (obj && typeof obj === 'object') {
            const newObj = {}
            for (const key in obj) {
              if (key === 'image' || key === 'images' || key === 'avatar' || 
                  key === 'profileImage' || key === 'thumbnail' || 
                  key.endsWith('Url') || key.includes('image')) {
                
                if (Array.isArray(obj[key])) {
                  newObj[key] = obj[key].map(url => 
                    typeof url === 'string' 
                      ? url.replace(/^http:\/\//, 'https://')
                      : url
                  )
                } else if (typeof obj[key] === 'string') {
                  newObj[key] = obj[key].replace(/^http:\/\//, 'https://')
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
      
      originalJson.call(this, data)
    }
  }
  next()
}

app.use(transformResponseUrls)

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
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  })
})

// URL converter endpoint
app.post('/api/convert-urls', (req, res) => {
  try {
    const { data } = req.body
    
    if (!data) {
      return res.status(400).json({ error: 'Data is required' })
    }
    
    const convertToHttps = (input) => {
      if (typeof input === 'string') {
        return input.replace(/^http:\/\//, 'https://')
      } else if (Array.isArray(input)) {
        return input.map(item => convertToHttps(item))
      } else if (input && typeof input === 'object') {
        const result = {}
        for (const key in input) {
          result[key] = convertToHttps(input[key])
        }
        return result
      }
      return input
    }
    
    const convertedData = convertToHttps(data)
    res.json({ converted: convertedData })
  } catch (error) {
    res.status(500).json({ error: 'Failed to convert URLs' })
  }
})

// ============================================
// MongoDB Connection
// ============================================
const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  console.error('MONGODB_URI is not defined')
  process.exit(1)
}

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000,
})
  .then(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log('Connected to MongoDB')
    }
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error.message)
    process.exit(1)
  })

// ============================================
// Error Handling
// ============================================
app.use((error, req, res, next) => {
  const errorResponse = {
    message: 'Internal server error'
  }
  
  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ message: 'File too large. Maximum size is 10MB.' })
  }
  
  if (error.message.includes('Only images')) {
    return res.status(400).json({ message: 'Only image files are allowed' })
  }
  
  if (process.env.NODE_ENV === 'development') {
    errorResponse.error = error.message
  }
  
  res.status(500).json(errorResponse)
})

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    message: 'Route not found'
  })
})

// ============================================
// Start Server
// ============================================
const PORT = process.env.PORT || 5002

app.listen(PORT, '0.0.0.0', () => {
  const serverInfo = `
Server started on port ${PORT}
Environment: ${process.env.NODE_ENV || 'development'}
HTTPS Enforcement: ${process.env.NODE_ENV === 'production' ? 'ENABLED' : 'DISABLED'}
Health endpoint: /api/health
  `
  
  if (process.env.NODE_ENV === 'development') {
    console.log(serverInfo)
  }
})