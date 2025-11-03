const mongoose = require('mongoose');

const ownerSchema = mongoose.Schema({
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
  address: {
    type: String,
    default: "",
  },
  product: {
    type: Array,
    default: []
  }, 
  profilePic: {
    type: String,
  },
})


module.exports = mongoose.model("owner", ownerSchema)