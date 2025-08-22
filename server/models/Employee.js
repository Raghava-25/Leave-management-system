const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
  employeeId: String,
  dob: String,
  gender: String,
});

module.exports = mongoose.model('Employee', employeeSchema);
