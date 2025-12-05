import express from 'express'
import multer from 'multer'
import path from 'path'
import { auth, admin } from '../middleware/auth.js'

const router = express.Router()

// Storage configuration
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
    const safeName = file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_')
    cb(null, `product-${uniqueSuffix}${path.extname(safeName).toLowerCase()}`)
  }
})

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp|gif/
    const extname = path.extname(file.originalname).toLowerCase().replace('.', '')
    const mimetype = file.mimetype.split('/')[1]
    
    if (allowedTypes.test(extname) && allowedTypes.test(mimetype)) {
      cb(null, true)
    } else {
      cb(new Error('Only images are allowed (jpeg, jpg, png, webp, gif)'))
    }
  }
})

// Upload endpoint
router.post('/', auth, admin, upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      })
    }

    // Always use HTTPS in production
    let imageUrl
    if (process.env.NODE_ENV === 'production') {
      imageUrl = `https://e-commerce-backend-sehq.onrender.com/uploads/${req.file.filename}`
    } else {
      imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`
    }

    res.json({
      success: true,
      url: imageUrl,
      filename: req.file.filename,
      message: 'Image uploaded successfully'
    })

  } catch (error) {
    console.error('Upload error:', error)
    res.status(500).json({
      success: false,
      message: 'Upload failed'
    })
  }
})

// Multiple upload
router.post('/multiple', auth, admin, upload.array('images', 10), (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No files uploaded'
      })
    }

    const files = req.files.map(file => {
      let url
      if (process.env.NODE_ENV === 'production') {
        url = `https://e-commerce-backend-sehq.onrender.com/uploads/${file.filename}`
      } else {
        url = `${req.protocol}://${req.get('host')}/uploads/${file.filename}`
      }
      
      return {
        filename: file.filename,
        url: url,
        size: file.size
      }
    })

    res.json({
      success: true,
      files: files,
      message: `${files.length} images uploaded successfully`
    })

  } catch (error) {
    console.error('Multiple upload error:', error)
    res.status(500).json({
      success: false,
      message: 'Upload failed'
    })
  }
})

export default router