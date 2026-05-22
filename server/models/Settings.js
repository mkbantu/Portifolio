const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  passwordHash: { type: String, default: '' }
});

module.exports = mongoose.model('Settings', settingsSchema);
