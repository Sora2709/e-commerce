import express from 'express'
import multer from 'multer'
import path from 'path'
import { auth, admin } from '../middleware/auth.js'

const router = express.Router()

// ===============================
// Multer Storage Config
// ===============================
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')  // Make sure folder exists
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
    cb(null, 'product-' + uniqueSuffix + path.extname(file.originalname))
  }
})

// ===============================
// File Filter
// ===============================
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp/
  const isValidExt = allowedTypes.test(path.extname(file.originalname).toLowerCase())
  const isValidMime = allowedTypes.test(file.mimetype)

  if (isValidExt && isValidMime) {
    cb(null, true)
  } else {
    cb(new Error('Only images (jpeg, jpg, png, webp) are allowed'))
  }
}

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter
})

// ===============================
// Upload Route
// ===============================
router.post('/', auth, admin, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      })
    }

    // Auto detect protocol (support Render / localhost)
    const protocol = req.protocol === 'http' && req.get('host').includes('onrender') 
      ? 'https'
      : req.protocol

    const imageUrl = `${protocol}://${req.get('host')}/uploads/${req.file.filename}`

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

export default router
