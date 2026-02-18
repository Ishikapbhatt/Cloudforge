const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: String,
  description: String,
  duration: String,
  tools: [String],
  price: Number
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);