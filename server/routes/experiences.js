const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Experience = require('../models/Experience');
const { upload } = require('../cloudinary');

router.get('/', async (req, res) => {
  try {
    const exps = await Experience.find().sort({ order: 1 });
    res.json(exps);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const exp = await Experience.findById(req.params.id);
    if (!exp) return res.status(404).json({ message: 'Experience not found.' });
    res.json(exp);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.post('/', protect, upload.single('logo'), async (req, res) => {
  try {
    const { company, role, type, duration, location, current, description, detailedDescription, skills, highlights, order } = req.body;
    const exp = await Experience.create({
      company: company || '',
      role: role || '',
      type: type || 'Full-time',
      duration: duration || '',
      location: location || '',
      current: current === 'true' || current === true,
      logo: req.file ? req.file.path : '',
      description: description || '',
      detailedDescription: detailedDescription || '',
      skills: skills ? skills.split(',').map(s => s.trim()).filter(Boolean) : [],
      highlights: highlights ? highlights.split('\n').map(h => h.trim()).filter(Boolean) : [],
      order: parseInt(order) || 0
    });
    res.status(201).json(exp);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.put('/:id', protect, upload.single('logo'), async (req, res) => {
  try {
    const exp = await Experience.findById(req.params.id);
    if (!exp) return res.status(404).json({ message: 'Experience not found.' });
    const { company, role, type, duration, location, current, description, detailedDescription, skills, highlights, order } = req.body;
    if (company !== undefined) exp.company = company;
    if (role !== undefined) exp.role = role;
    if (type !== undefined) exp.type = type;
    if (duration !== undefined) exp.duration = duration;
    if (location !== undefined) exp.location = location;
    if (current !== undefined) exp.current = current === 'true' || current === true;
    if (description !== undefined) exp.description = description;
    if (detailedDescription !== undefined) exp.detailedDescription = detailedDescription;
    if (skills !== undefined) exp.skills = skills.split(',').map(s => s.trim()).filter(Boolean);
    if (highlights !== undefined) exp.highlights = highlights.split('\n').map(h => h.trim()).filter(Boolean);
    if (order !== undefined) exp.order = parseInt(order) || 0;
    if (req.file) exp.logo = req.file.path;
    await exp.save();
    res.json(exp);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const exp = await Experience.findByIdAndDelete(req.params.id);
    if (!exp) return res.status(404).json({ message: 'Experience not found.' });
    res.json({ message: 'Experience deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;
