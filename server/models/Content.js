const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  favicon: { type: String, default: '' },
  hero: {
    name: { type: String, default: 'Mukundabantu Mohammed' },
    tagline: { type: String, default: 'Computer Engineering Student | IoT & Full-Stack Developer' },
    subTagline: { type: String, default: 'Building for both hardware and the web' },
    photo: { type: String, default: '' },
    resumeUrl: { type: String, default: '' }
  },
  about: {
    bio: { type: String, default: 'Computer Engineering student at the University of Rwanda, passionate about IoT and software development.' },
    education: { type: String, default: 'Computer Engineering — University of Rwanda, Gikondo Campus' },
    location: { type: String, default: 'Kigali, Rwanda' }
  },
  skills: [{ name: String, level: String, category: String }],
  social: [{ platform: String, url: String }]
});

module.exports = mongoose.model('Content', contentSchema);
