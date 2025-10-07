const mongoose = require('mongoose');

const valetCompanySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  // Later, we will add a reference to drivers
});

const ValetCompany = mongoose.model('ValetCompany', valetCompanySchema);

module.exports = ValetCompany;