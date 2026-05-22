const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { protect } = require('../middleware/auth');
const Settings = require('../models/Settings');

function hash(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

async function checkPassword(input) {
  const settings = await Settings.findOne();
  if (settings?.passwordHash) {
    return hash(input) === settings.passwordHash;
  }
  return input === process.env.ADMIN_PASSWORD;
}

router.post('/login', async (req, res) => {
  try {
    const { password } = req.body;
    if (!password) return res.status(400).json({ message: 'Password is required.' });
    if (!(await checkPassword(password))) return res.status(401).json({ message: 'Invalid password.' });
    const token = jwt.sign({ admin: true }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.put('/password', protect, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current and new password are required.' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters.' });
    }
    if (!(await checkPassword(currentPassword))) {
      return res.status(401).json({ message: 'Current password is incorrect.' });
    }
    await Settings.findOneAndUpdate({}, { passwordHash: hash(newPassword) }, { upsert: true });
    res.json({ message: 'Password updated successfully.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;
