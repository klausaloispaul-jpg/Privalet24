
const mongoose = require('mongoose');

const valetRequestSchema = new mongoose.Schema({
  guestName: {
    type: String,
    required: true,
  },
  roomNumber: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['Requested', 'Car Parked', 'Car Requested', 'Delivered'],
    default: 'Requested',
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  qrCode: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model('ValetRequest', valetRequestSchema);
