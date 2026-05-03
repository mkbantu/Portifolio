const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { protect } = require('../middleware/auth');
const store = require('../db/store');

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

router.get('/', (req, res) => {
  res.json(store.getContent());
});

router.put('/hero', protect, (req, res) => {
  const content = store.getContent();
  const { name, tagline, subTagline, resumeUrl } = req.body;
  if (name !== undefined) content.hero.name = name;
  if (tagline !== undefined) content.hero.tagline = tagline;
  if (subTagline !== undefined) content.hero.subTagline = subTagline;
  if (resumeUrl !== undefined) content.hero.resumeUrl = resumeUrl;
  res.json(store.saveContent(content));
});

router.put('/about', protect, (req, res) => {
  const content = store.getContent();
  const { bio, education, location } = req.body;
  if (bio !== undefined) content.about.bio = bio;
  if (education !== undefined) content.about.education = education;
  if (location !== undefined) content.about.location = location;
  res.json(store.saveContent(content));
});

router.put('/skills', protect, (req, res) => {
  const content = store.getContent();
  content.skills = req.body.skills;
  res.json(store.saveContent(content));
});

router.put('/social', protect, (req, res) => {
  const content = store.getContent();
  const { github, linkedin, instagram, youtube, whatsapp, email } = req.body;
  if (github !== undefined) content.social.github = github;
  if (linkedin !== undefined) content.social.linkedin = linkedin;
  if (instagram !== undefined) content.social.instagram = instagram;
  if (youtube !== undefined) content.social.youtube = youtube;
  if (whatsapp !== undefined) content.social.whatsapp = whatsapp;
  if (email !== undefined) content.social.email = email;
  res.json(store.saveContent(content));
});

router.post('/hero/photo', protect, upload.single('photo'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No image file uploaded.' });
  const content = store.getContent();
  const base = process.env.BACKEND_URL || '';
  content.hero.photo = `${base}/uploads/${req.file.filename}`;
  const saved = store.saveContent(content);
  res.json({ photo: content.hero.photo, content: saved });
});

router.post('/favicon', protect, upload.single('favicon'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
  const content = store.getContent();
  const base = process.env.BACKEND_URL || '';
  content.favicon = `${base}/uploads/${req.file.filename}`;
  const saved = store.saveContent(content);
  res.json({ favicon: content.favicon, content: saved });
});

module.exports = router;
