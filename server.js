//Coinchain Backend API -Built by Emerald
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()

const app = express()
//Let Frontend communicate with the backend
app.use(cors())
app.use(express.json())
//Coinchain API ROUTES
const authRoutes = require('./routes/auth')
const cryptoRoutes = require('./routes/crypto')

app.use('/api/auth', authRoutes)
app.use('/api/crypto', cryptoRoutes)

// Start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected!')
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`)
    })
  })
  .catch((err) => {
    console.log('MongoDB connection error:', err)
  })