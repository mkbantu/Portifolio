const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
  company: { type: String, required: true },
  role: { type: String, required: true },
  type: { type: String, default: 'Full-time' },
  duration: { type: String, default: '' },
  location: { type: String, default: '' },
  current: { type: Boolean, default: false },
  logo: { type: String, default: '' },
  description: { type: String, default: '' },
  detailedDescription: { type: String, default: '' },
  skills: [String],
  highlights: [String],
  order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Experience', experienceSchema);
