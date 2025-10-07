const mongoose = require('mongoose');

const driverSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  valetCompany: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ValetCompany',
  },
});

const Driver = mongoose.model('Driver', driverSchema);

module.exports = Driver;