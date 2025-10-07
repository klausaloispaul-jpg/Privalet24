const express = require('express');
const ValetCompany = require('../models/valetCompany');
const Driver = require('../models/driver');
const auth = require('../middleware/auth');
const router = new express.Router();

// Create a new valet company
router.post('/valet-companies', async (req, res) => {
  const valetCompany = new ValetCompany(req.body);
  try {
    await valetCompany.save();
    res.status(201).send(valetCompany);
  } catch (error) {
    res.status(400).send(error);
  }
});

// Get all valet companies
router.get('/valet-companies', async (req, res) => {
  try {
    const valetCompanies = await ValetCompany.find({});
    res.send(valetCompanies);
  } catch (error) {
    res.status(500).send();
  }
});

// Add a driver to a valet company
router.post('/valet-companies/:id/drivers', auth, async (req, res) => {
  const valetCompanyId = req.params.id;
  // For now, we assume the authenticated user is a valet company representative
  // In a real application, you would have more robust role-based access control
  const driver = new Driver({
    ...req.body,
    valetCompany: valetCompanyId,
  });

  try {
    await driver.save();
    res.status(201).send(driver);
  } catch (error) {
    res.status(400).send(error);
  }
});

// Get all drivers for a valet company
router.get('/valet-companies/:id/drivers', auth, async (req, res) => {
  const valetCompanyId = req.params.id;
  try {
    const drivers = await Driver.find({ valetCompany: valetCompanyId });
    res.send(drivers);
  } catch (error) {
    res.status(500).send();
  }
});

module.exports = router;