const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { protect } = require('../middleware/auth');
const store = require('../db/store');

function hash(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

function checkPassword(input) {
  const settings = store.getSettings();
  if (settings.passwordHash) {
    return hash(input) === settings.passwordHash;
  }
  return input === process.env.ADMIN_PASSWORD;
}

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { password } = req.body;
  if (!password) return res.status(400).json({ message: 'Password is required.' });
  const settings = store.getSettings();
  console.log('[login] hasHash:', !!settings.passwordHash, '| envPass:', process.env.ADMIN_PASSWORD, '| input:', password);
  if (!checkPassword(password)) return res.status(401).json({ message: 'Invalid password.' });

  const token = jwt.sign({ admin: true }, process.env.JWT_SECRET, { expiresIn: '7d' });
  return res.json({ token });
});

// PUT /api/auth/password
router.put('/password', protect, (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ message: 'Current and new password are required.' });
  }
  if (newPassword.length < 6) {
    return res.status(400).json({ message: 'New password must be at least 6 characters.' });
  }
  if (!checkPassword(currentPassword)) {
    return res.status(401).json({ message: 'Current password is incorrect.' });
  }

  const settings = store.getSettings();
  settings.passwordHash = hash(newPassword);
  store.saveSettings(settings);

  res.json({ message: 'Password updated successfully.' });
});

module.exports = router;
