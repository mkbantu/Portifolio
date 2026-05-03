const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const store = require('../db/store');

router.post('/', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Name, email, and message are required.' });
  }
  const messages = store.getMessages();
  const newMsg = {
    _id: store.newId(),
    name, email,
    subject: subject || '',
    message,
    read: false,
    createdAt: new Date().toISOString()
  };
  messages.unshift(newMsg);
  store.saveMessages(messages);
  res.status(201).json({ message: 'Message sent successfully!' });
});

router.get('/', protect, (req, res) => {
  res.json(store.getMessages());
});

router.put('/:id/read', protect, (req, res) => {
  const messages = store.getMessages();
  const msg = messages.find(m => m._id === req.params.id);
  if (!msg) return res.status(404).json({ message: 'Message not found.' });
  msg.read = true;
  store.saveMessages(messages);
  res.json(msg);
});

router.delete('/:id', protect, (req, res) => {
  const messages = store.getMessages();
  const filtered = messages.filter(m => m._id !== req.params.id);
  if (filtered.length === messages.length) return res.status(404).json({ message: 'Message not found.' });
  store.saveMessages(filtered);
  res.json({ message: 'Message deleted.' });
});

module.exports = router;
