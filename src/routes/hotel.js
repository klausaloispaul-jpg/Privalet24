const express = require('express');
const Hotel = require('../models/hotel');
const ParkingSpot = require('../models/parkingSpot');
const auth = require('../middleware/auth');
const router = new express.Router();

// Create a new hotel
router.post('/hotels', async (req, res) => {
  const hotel = new Hotel(req.body);
  try {
    await hotel.save();
    res.status(201).send(hotel);
  } catch (error) {
    res.status(400).send(error);
  }
});

// Get all hotels
router.get('/hotels', async (req, res) => {
  try {
    const hotels = await Hotel.find({});
    res.send(hotels);
  } catch (error) {
    res.status(500).send();
  }
});

// Add a parking spot to a hotel
router.post('/hotels/:id/parking-spots', auth, async (req, res) => {
  const hotelId = req.params.id;
  // For now, we assume the authenticated user is a hotel representative
  // In a real application, you would have more robust role-based access control
  const parkingSpot = new ParkingSpot({
    ...req.body,
    hotel: hotelId,
  });

  try {
    await parkingSpot.save();
    res.status(201).send(parkingSpot);
  } catch (error) {
    res.status(400).send(error);
  }
});

// Get all parking spots for a hotel
router.get('/hotels/:id/parking-spots', auth, async (req, res) => {
  const hotelId = req.params.id;
  try {
    const parkingSpots = await ParkingSpot.find({ hotel: hotelId });
    res.send(parkingSpots);
  } catch (error) {
    res.status(500).send();
  }
});

module.exports = router;