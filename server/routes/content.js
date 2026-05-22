const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { protect } = require('../middleware/auth');
const Content = require('../models/Content');

const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, 'photo-' + unique + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    file.mimetype.startsWith('image/') ? cb(null, true) : cb(new Error('Images only'), false);
  },
  limits: { fileSize: 5 * 1024 * 1024 }
});

async function getOrCreateContent() {
  let content = await Content.findOne();
  if (!content) content = await Content.create({});
  return content;
}

router.get('/', async (req, res) => {
  try {
    res.json(await getOrCreateContent());
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.put('/hero', protect, async (req, res) => {
  try {
    const { name, tagline, subTagline, resumeUrl } = req.body;
    const content = await getOrCreateContent();
    if (name !== undefined) content.hero.name = name;
    if (tagline !== undefined) content.hero.tagline = tagline;
    if (subTagline !== undefined) content.hero.subTagline = subTagline;
    if (resumeUrl !== undefined) content.hero.resumeUrl = resumeUrl;
    await content.save();
    res.json(content);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.put('/about', protect, async (req, res) => {
  try {
    const { bio, education, location } = req.body;
    const content = await getOrCreateContent();
    if (bio !== undefined) content.about.bio = bio;
    if (education !== undefined) content.about.education = education;
    if (location !== undefined) content.about.location = location;
    await content.save();
    res.json(content);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.put('/skills', protect, async (req, res) => {
  try {
    const content = await getOrCreateContent();
    content.skills = req.body.skills;
    await content.save();
    res.json(content);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.put('/social', protect, async (req, res) => {
  try {
    if (!Array.isArray(req.body.links)) {
      return res.status(400).json({ message: 'links must be an array.' });
    }
    const content = await getOrCreateContent();
    content.social = req.body.links.filter(l => l.platform && l.url);
    await content.save();
    res.json(content);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.post('/hero/photo', protect, upload.single('photo'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No image file uploaded.' });
    const content = await getOrCreateContent();
    const base = process.env.BACKEND_URL || '';
    content.hero.photo = `${base}/uploads/${req.file.filename}`;
    await content.save();
    res.json({ photo: content.hero.photo, content });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.post('/favicon', protect, upload.single('favicon'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
    const content = await getOrCreateContent();
    const base = process.env.BACKEND_URL || '';
    content.favicon = `${base}/uploads/${req.file.filename}`;
    await content.save();
    res.json({ favicon: content.favicon, content });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;
