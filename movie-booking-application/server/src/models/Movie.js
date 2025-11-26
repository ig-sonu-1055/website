const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  language: { type: String },
  genre: { type: String },
  duration: { type: Number }, // in minutes
  releaseDate: { type: Date },
  posterUrl: { type: String },
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model('Movie', movieSchema);
