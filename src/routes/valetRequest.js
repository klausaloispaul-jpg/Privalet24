
const express = require('express');
const router = express.Router();
const ValetRequest = require('../models/valetRequest');
const QRCode = require('qrcode');

router.post('/', async (req, res) => {
  const { guestName, roomNumber } = req.body;

  try {
    const valetRequestData = { guestName, roomNumber };
    const qrCodeData = JSON.stringify(valetRequestData);
    const qrCode = await QRCode.toDataURL(qrCodeData);

    const newValetRequest = new ValetRequest({ ...valetRequestData, qrCode });
    const savedRequest = await newValetRequest.save();

    req.io.emit('newValetRequest', savedRequest);
    res.status(201).json(savedRequest);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const valetRequests = await ValetRequest.find().sort({ timestamp: -1 });
    res.json(valetRequests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
