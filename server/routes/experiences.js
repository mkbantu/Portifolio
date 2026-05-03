const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { protect } = require('../middleware/auth');
const store = require('../db/store');

const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
      const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
      cb(null, 'exp-' + unique + path.extname(file.originalname));
    }
  }),
  fileFilter: (req, file, cb) => {
    file.mimetype.startsWith('image/') ? cb(null, true) : cb(new Error('Images only'), false);
  },
  limits: { fileSize: 5 * 1024 * 1024 }
});

router.get('/', (req, res) => {
  const exps = store.getExperiences().sort((a, b) => (a.order || 0) - (b.order || 0));
  res.json(exps);
});

router.get('/:id', (req, res) => {
  const exp = store.getExperiences().find(e => e._id === req.params.id);
  if (!exp) return res.status(404).json({ message: 'Experience not found.' });
  res.json(exp);
});

router.post('/', protect, upload.single('logo'), (req, res) => {
  const exps = store.getExperiences();
  const { company, role, type, duration, location, current, description, detailedDescription, skills, highlights, order } = req.body;
  const exp = {
    _id: store.newId(),
    company: company || '',
    role: role || '',
    type: type || 'Full-time',
    duration: duration || '',
    location: location || '',
    current: current === 'true' || current === true,
    logo: req.file ? `${process.env.BACKEND_URL || ''}/uploads/${req.file.filename}` : '',
    description: description || '',
    detailedDescription: detailedDescription || '',
    skills: skills ? skills.split(',').map(s => s.trim()).filter(Boolean) : [],
    highlights: highlights ? highlights.split('\n').map(h => h.trim()).filter(Boolean) : [],
    order: parseInt(order) || 0,
    createdAt: new Date().toISOString()
  };
  exps.push(exp);
  store.saveExperiences(exps);
  res.status(201).json(exp);
});

router.put('/:id', protect, upload.single('logo'), (req, res) => {
  const exps = store.getExperiences();
  const idx = exps.findIndex(e => e._id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Experience not found.' });
  const { company, role, type, duration, location, current, description, detailedDescription, skills, highlights, order } = req.body;
  const e = exps[idx];
  if (company !== undefined) e.company = company;
  if (role !== undefined) e.role = role;
  if (type !== undefined) e.type = type;
  if (duration !== undefined) e.duration = duration;
  if (location !== undefined) e.location = location;
  if (current !== undefined) e.current = current === 'true' || current === true;
  if (description !== undefined) e.description = description;
  if (detailedDescription !== undefined) e.detailedDescription = detailedDescription;
  if (skills !== undefined) e.skills = skills.split(',').map(s => s.trim()).filter(Boolean);
  if (highlights !== undefined) e.highlights = highlights.split('\n').map(h => h.trim()).filter(Boolean);
  if (order !== undefined) e.order = parseInt(order) || 0;
  if (req.file) e.logo = `${process.env.BACKEND_URL || ''}/uploads/${req.file.filename}`;
  store.saveExperiences(exps);
  res.json(e);
});

router.delete('/:id', protect, (req, res) => {
  const exps = store.getExperiences();
  const filtered = exps.filter(e => e._id !== req.params.id);
  if (filtered.length === exps.length) return res.status(404).json({ message: 'Experience not found.' });
  store.saveExperiences(filtered);
  res.json({ message: 'Experience deleted.' });
});

module.exports = router;
