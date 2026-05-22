const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  detailedDescription: { type: String, default: '' },
  techStack: [String],
  image: { type: String, default: '' },
  screenshots: [String],
  liveUrl: { type: String, default: '' },
  githubUrl: { type: String, default: '' },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
  challenges: { type: String, default: '' },
  outcomes: { type: String, default: '' },
  duration: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
