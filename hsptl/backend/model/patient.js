const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  phone: String,
  address: String,
  disease: String,
  admittedDate: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Patient", patientSchema);
