const express = require('express')
const router = express.Router()
const { getAllCryptos, getTopGainers, getNewListings, addCrypto } = require('../controllers/cryptoController')

// Get all cryptos
router.get('/', getAllCryptos)

// Get top gainers
router.get('/gainers', getTopGainers)

// Get new listings
router.get('/new', getNewListings)

// Add new crypto
router.post('/', addCrypto)

module.exports = router