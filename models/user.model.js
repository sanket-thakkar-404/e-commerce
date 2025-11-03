const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
  fullname: {
    firstName: {
      type: String,
      required: true
    },
    lastName: {
      type: String,
      required: true
    },
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true
  },
  cart: {
    type: Array,
    default: []
  },
  contact: Number,
  address: {
    type: String,
    default: ""
  },
  isAdmin: Boolean,
  orders: {
    type: Array,
    default: []
  }, 
  profilePic: {
    type: String,
  },
})


module.exports = mongoose.model("user", userSchema)