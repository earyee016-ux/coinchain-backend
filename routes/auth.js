const express = require('express')
const router = express.Router()
const { register, login, getProfile } = require('../controllers/authController')
const protect = require('../middleware/protect')

// Register
router.post('/register', register)

// Login
router.post('/login', login)

// Get Profile (protected)
router.get('/profile', protect, getProfile)

module.exports = router