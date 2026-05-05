const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,// It is compulsory to give a name
  },
  email: {
    type: String,
    required: true,
    unique: true,// Wont allow two users with the same email
  },
  password: {
    type: String,
    required: true,// It's compulsory to enter your password
  },
}, { timestamps: true })

module.exports = mongoose.model('User', userSchema)