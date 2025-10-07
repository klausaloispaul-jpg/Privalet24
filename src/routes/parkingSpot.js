const express = require('express');
const ParkingSpot = require('../models/parkingSpot');
const auth = require('../middleware/auth');

module.exports = (io) => {
  const router = new express.Router();

  // Update a parking spot's status
  router.patch('/parking-spots/:id', auth, async (req, res) => {
    const updates = Object.keys(req.body);
    const allowedUpdates = ['isOccupied'];
    const isValidOperation = updates.every((update) => allowedUpdates.includes(update));

    if (!isValidOperation) {
      return res.status(400).send({ error: 'Invalid updates!' });
    }

    try {
      const parkingSpot = await ParkingSpot.findById(req.params.id);
      if (!parkingSpot) {
        return res.status(404).send();
      }

      updates.forEach((update) => (parkingSpot[update] = req.body[update]));
      await parkingSpot.save();

      io.emit('parkingSpotUpdated', parkingSpot);
      res.send(parkingSpot);
    } catch (error) {
      res.status(400).send(error);
    }
  });

  return router;
};