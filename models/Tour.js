const mongoose = require('mongoose');

const tourSchema = new mongoose.Schema({
  name: { type: String, required: true },
  destination: { type: String, required: true },
  description: { type: String, required: true },
  duration: { type: Number, required: true },
  price: { type: Number, required: true },
  maxGroupSize: { type: Number, default: 15 },
  category: {
    type: String,
    enum: ['Adventure', 'Beach', 'Cultural', 'Wildlife', 'Honeymoon', 'Family'],
    required: true
  },
  difficulty: { type: String, enum: ['Easy', 'Moderate', 'Challenging'], default: 'Easy' },
  highlights: [String],
  includes: [String],
  excludes: [String],
  image: { type: String, default: '' },
  rating: { type: Number, default: 4.5 },
  totalReviews: { type: Number, default: 0 },
  featured: { type: Boolean, default: false },
  available: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Tour', tourSchema);