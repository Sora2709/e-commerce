import express from 'express'
import multer from 'multer'
import path from 'path'
import fs from 'fs/promises'
import { auth, admin } from '../middleware/auth.js'

const router = express.Router()

// Helper function to get secure URL
const getSecureUrl = (req, filename) => {
  // Always use HTTPS for production on Render
  if (process.env.NODE_ENV === 'production') {
    // For Render deployment
    if (req.get('host').includes('onrender.com')) {
      return `https://${req.get('host')}/uploads/${filename}`
    }
    // For other production environments
    return `https://${req.get('host')}/uploads/${filename}`
  }
  
  // For development/localhost
  return `${req.protocol}://${req.get('host')}/uploads/${filename}`
}

// Create uploads directory if it doesn't exist
const ensureUploadsDir = async () => {
  try {
    await fs.access('uploads')
  } catch {
    await fs.mkdir('uploads', { recursive: true })
    console.log('📁 Created uploads directory')
  }
}

// Initialize uploads directory
ensureUploadsDir()

// ===============================
// Multer Storage Config
// ===============================
const storage = multer.diskStorage({
  destination: async function (req, file, cb) {
    await ensureUploadsDir()
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
    const safeName = file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')
    const filename = 'product-' + uniqueSuffix + path.extname(safeName).toLowerCase()
    cb(null, filename)
  }
})

// ===============================
// File Filter
// ===============================
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp|gif/
  const extname = path.extname(file.originalname).toLowerCase().replace('.', '')
  const mimetype = file.mimetype
  
  // Check extension
  const isValidExt = allowedTypes.test(extname)
  
  // Check MIME type
  const isValidMime = allowedTypes.test(mimetype.split('/')[1])
  
  if (isValidExt && isValidMime) {
    cb(null, true)
  } else {
    cb(new Error(`File type not allowed. Allowed types: ${allowedTypes.toString()}`), false)
  }
}

// ===============================
// Multer Configuration
// ===============================
const upload = multer({
  storage,
  limits: { 
    fileSize: 10 * 1024 * 1024, // 10MB (increased from 5MB)
    files: 1
  },
  fileFilter
})

// ===============================
// Error handling for multer
// ===============================
const handleMulterError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'File too large. Maximum size is 10MB'
      })
    }
    if (err.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({
        success: false,
        message: 'Too many files uploaded'
      })
    }
  }
  next(err)
}

// ===============================
// Upload Single Image
// ===============================
router.post('/', 
  auth, 
  admin, 
  upload.single('image'),
  handleMulterError,
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'No file uploaded or invalid file type'
        })
      }

      // Generate secure URL
      const imageUrl = getSecureUrl(req, req.file.filename)

      res.status(201).json({
        success: true,
        data: {
          url: imageUrl,
          filename: req.file.filename,
          originalName: req.file.originalname,
          size: req.file.size,
          mimetype: req.file.mimetype,
          dimensions: req.file.dimensions || null
        },
        message: 'Image uploaded successfully'
      })

    } catch (error) {
      console.error('Upload error:', error)
      res.status(500).json({
        success: false,
        message: 'Upload failed',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      })
    }
  }
)

// ===============================
// Upload Multiple Images
// ===============================
const uploadMultiple = multer({
  storage,
  limits: { 
    fileSize: 10 * 1024 * 1024, // 10MB per file
    files: 10 // Maximum 10 files
  },
  fileFilter
})

router.post('/multiple', 
  auth, 
  admin, 
  uploadMultiple.array('images', 10),
  handleMulterError,
  async (req, res) => {
    try {
      if (!req.files || req.files.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'No files uploaded or invalid file types'
        })
      }

      const uploadedFiles = req.files.map(file => ({
        url: getSecureUrl(req, file.filename),
        filename: file.filename,
        originalName: file.originalname,
        size: file.size,
        mimetype: file.mimetype
      }))

      res.status(201).json({
        success: true,
        data: {
          files: uploadedFiles,
          count: uploadedFiles.length,
          totalSize: uploadedFiles.reduce((sum, file) => sum + file.size, 0)
        },
        message: `${uploadedFiles.length} image(s) uploaded successfully`
      })

    } catch (error) {
      console.error('Multiple upload error:', error)
      res.status(500).json({
        success: false,
        message: 'Upload failed',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      })
    }
  }
)

// ===============================
// Delete Image
// ===============================
router.delete('/:filename', auth, admin, async (req, res) => {
  try {
    const { filename } = req.params
    
    if (!filename) {
      return res.status(400).json({
        success: false,
        message: 'Filename is required'
      })
    }

    // Security check: ensure filename doesn't contain path traversal
    if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
      return res.status(400).json({
        success: false,
        message: 'Invalid filename'
      })
    }

    const filePath = path.join('uploads', filename)
    
    try {
      await fs.access(filePath)
      await fs.unlink(filePath)
      
      res.json({
        success: true,
        message: 'Image deleted successfully',
        data: { filename }
      })
    } catch (error) {
      if (error.code === 'ENOENT') {
        return res.status(404).json({
          success: false,
          message: 'File not found'
        })
      }
      throw error
    }

  } catch (error) {
    console.error('Delete error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to delete image',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    })
  }
})

// ===============================
// List Uploaded Images (Admin only)
// ===============================
router.get('/list', auth, admin, async (req, res) => {
  try {
    const files = await fs.readdir('uploads')
    
    const images = files
      .filter(file => /\.(jpe?g|png|webp|gif)$/i.test(file))
      .map(file => ({
        filename: file,
        url: getSecureUrl(req, file),
        path: `/uploads/${file}`,
        fullPath: path.join('uploads', file)
      }))
    
    res.json({
      success: true,
      data: {
        images,
        count: images.length,
        directory: 'uploads'
      }
    })
    
  } catch (error) {
    console.error('List images error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to list images',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    })
  }
})

// ===============================
// Health Check for Uploads Directory
// ===============================
router.get('/health', async (req, res) => {
  try {
    await fs.access('uploads')
    const stats = await fs.stat('uploads')
    
    res.json({
      success: true,
      data: {
        directory: 'uploads',
        exists: true,
        isDirectory: stats.isDirectory(),
        size: stats.size,
        createdAt: stats.birthtime,
        modifiedAt: stats.mtime
      },
      message: 'Uploads directory is healthy'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Uploads directory not accessible',
      error: error.message
    })
  }
})

// ===============================
// Image Info Endpoint
// ===============================
router.get('/info/:filename', async (req, res) => {
  try {
    const { filename } = req.params
    
    if (!filename) {
      return res.status(400).json({
        success: false,
        message: 'Filename is required'
      })
    }

    // Security check
    if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
      return res.status(400).json({
        success: false,
        message: 'Invalid filename'
      })
    }

    const filePath = path.join('uploads', filename)
    
    try {
      const stats = await fs.stat(filePath)
      
      res.json({
        success: true,
        data: {
          filename,
          url: getSecureUrl(req, filename),
          size: stats.size,
          createdAt: stats.birthtime,
          modifiedAt: stats.mtime,
          mimetype: path.extname(filename).toLowerCase().replace('.', '')
        }
      })
    } catch (error) {
      if (error.code === 'ENOENT') {
        return res.status(404).json({
          success: false,
          message: 'File not found'
        })
      }
      throw error
    }

  } catch (error) {
    console.error('Image info error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to get image info',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    })
  }
})

export default router