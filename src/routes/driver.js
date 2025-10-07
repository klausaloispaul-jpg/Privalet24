const express = require('express');
const Driver = require('../models/driver');
const auth = require('../middleware/auth');
const router = new express.Router();

// Get the currently authenticated driver
router.get('/drivers/me', auth, async (req, res) => {
  // In a real application, we would have a more robust way to associate
  // the authenticated user with their driver profile.
  // For now, we'll just fetch a driver by their ID.
  try {
    const driver = await Driver.findOne({ _id: req.user.driverId });
    if (!driver) {
      return res.status(404).send();
    }
    res.send(driver);
  } catch (error) {
    res.status(500).send();
  }
});

module.exports = router;