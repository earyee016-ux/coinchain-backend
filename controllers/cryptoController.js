const Crypto = require('../models/crypto')

// Get all cryptos
const getAllCryptos = async (req, res) => {
  try {
    const cryptos = await Crypto.find()
    res.status(200).json(cryptos)
  } catch (error) {
    res.status(500).json({ message: 'An error occured', error: error.message })
  }
}

// Get top gainers
const getTopGainers = async (req, res) => {
  try {
    const gainers = await Crypto.find({ change: { $gt: 0 } })
      .sort({ change: -1 })
    res.status(200).json(gainers)
  } catch (error) {
    res.status(500).json({ message: 'An error occured', error: error.message })
  }
}

// Get new listings
const getNewListings = async (req, res) => {
  try {
    const newListings = await Crypto.find()
      .sort({ createdAt: -1 })
    res.status(200).json(newListings)
  } catch (error) {
    res.status(500).json({ message: 'An error occured', error: error.message })
  }
}

// Add new crypto
const addCrypto = async (req, res) => {
  try {
    const { name, symbol, price, image, change } = req.body

    const crypto = await Crypto.create({
      name,
      symbol,
      price,
      image,
      change,
    })

    res.status(201).json({
      message: 'New coin added successfully',
      crypto,
    })

  } catch (error) {
    res.status(500).json({ message: 'An  error occured', error: error.message })
  }
}

module.exports = { getAllCryptos, getTopGainers, getNewListings, addCrypto }