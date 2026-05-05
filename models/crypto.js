const mongoose = require('mongoose')

const cryptoSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,//Coin name
  },
  symbol: {
    type: String,
    required: true,// coin symbol
  },
  price: {
    type: Number,
    required: true,//current price in URl
  },
  image: {
    type: String,
    required: true,//Coin logo URL
  },
  change: {
    type: Number,
    required: true,//24h price change percentage 
  },
}, { timestamps: true })

module.exports = mongoose.model('Crypto', cryptoSchema)