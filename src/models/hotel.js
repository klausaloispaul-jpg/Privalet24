const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  address: {
    type: String,
    required: true,
    trim: true,
  },
  // Later, we will add a reference to parking spots
});

const Hotel = mongoose.model('Hotel', hotelSchema);

module.exports = Hotel;