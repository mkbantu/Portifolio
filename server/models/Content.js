const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  hero: {
    name: { type: String, default: 'Mukundabantu Mohammed' },
    tagline: { type: String, default: 'Computer Engineering Student | IoT & Full-Stack Developer' },
    subTagline: { type: String, default: 'Building for both hardware and the web' },
    photo: { type: String, default: '' },
    resumeUrl: { type: String, default: '' }
  },
  about: {
    bio: {
      type: String,
      default: 'Computer Engineering student at the University of Rwanda, passionate about IoT and software development. Currently mastering C++ and embedded systems while building full-stack web applications.'
    },
    education: { type: String, default: 'Computer Engineering — University of Rwanda, Gikondo Campus' },
    location: { type: String, default: 'Kigali, Rwanda' }
  },
  skills: [
    {
      name: { type: String },
      level: { type: String }, // Beginner / Intermediate / Advanced
      category: { type: String } // Frontend / Backend / Embedded / Tools
    }
  ],
  social: {
    github: { type: String, default: 'https://github.com/mkbantu' },
    linkedin: { type: String, default: 'https://linkedin.com/in/mukundabantu-mohammed-186aa8295' },
    instagram: { type: String, default: 'https://instagram.com/____mk_bantu____' },
    youtube: { type: String, default: 'https://youtube.com/@Mukundabantu2023' },
    whatsapp: { type: String, default: '+250793201162' },
    email: { type: String, default: 'mkbantu56@gmail.com' }
  }
});

module.exports = mongoose.model('Content', contentSchema);
