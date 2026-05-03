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
      cb(null, 'project-' + unique + path.extname(file.originalname));
    }
  }),
  fileFilter: (req, file, cb) => {
    file.mimetype.startsWith('image/') ? cb(null, true) : cb(new Error('Images only'), false);
  },
  limits: { fileSize: 5 * 1024 * 1024 }
});

router.get('/', (req, res) => {
  res.json(store.getProjects().sort((a, b) => (a.order || 0) - (b.order || 0)));
});

router.get('/:id', (req, res) => {
  const project = store.getProjects().find(p => p._id === req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found.' });
  res.json(project);
});

router.post('/', protect, upload.single('image'), (req, res) => {
  const projects = store.getProjects();
  const { title, description, detailedDescription, techStack, liveUrl, githubUrl, featured, order, challenges, outcomes, duration } = req.body;
  const project = {
    _id: store.newId(),
    title: title || '',
    description: description || '',
    detailedDescription: detailedDescription || '',
    techStack: techStack ? techStack.split(',').map(t => t.trim()).filter(Boolean) : [],
    image: req.file ? `${process.env.BACKEND_URL || ''}/uploads/${req.file.filename}` : '',
    screenshots: [],
    liveUrl: liveUrl || '',
    githubUrl: githubUrl || '',
    featured: featured === 'true' || featured === true,
    order: parseInt(order) || 0,
    challenges: challenges || '',
    outcomes: outcomes || '',
    duration: duration || '',
    createdAt: new Date().toISOString()
  };
  projects.push(project);
  store.saveProjects(projects);
  res.status(201).json(project);
});

router.put('/:id', protect, upload.single('image'), (req, res) => {
  const projects = store.getProjects();
  const idx = projects.findIndex(p => p._id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Project not found.' });
  const { title, description, detailedDescription, techStack, liveUrl, githubUrl, featured, order, challenges, outcomes, duration } = req.body;
  const p = projects[idx];
  if (title !== undefined) p.title = title;
  if (description !== undefined) p.description = description;
  if (detailedDescription !== undefined) p.detailedDescription = detailedDescription;
  if (techStack !== undefined) p.techStack = techStack.split(',').map(t => t.trim()).filter(Boolean);
  if (liveUrl !== undefined) p.liveUrl = liveUrl;
  if (githubUrl !== undefined) p.githubUrl = githubUrl;
  if (featured !== undefined) p.featured = featured === 'true' || featured === true;
  if (order !== undefined) p.order = parseInt(order) || 0;
  if (challenges !== undefined) p.challenges = challenges;
  if (outcomes !== undefined) p.outcomes = outcomes;
  if (duration !== undefined) p.duration = duration;
  if (req.file) p.image = `${process.env.BACKEND_URL || ''}/uploads/${req.file.filename}`;
  if (!p.screenshots) p.screenshots = [];
  store.saveProjects(projects);
  res.json(p);
});

router.post('/:id/screenshots', protect, upload.single('screenshot'), (req, res) => {
  const projects = store.getProjects();
  const idx = projects.findIndex(p => p._id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Project not found.' });
  if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
  if (!projects[idx].screenshots) projects[idx].screenshots = [];
  projects[idx].screenshots.push(`${process.env.BACKEND_URL || ''}/uploads/${req.file.filename}`);
  store.saveProjects(projects);
  res.json(projects[idx]);
});

router.delete('/:id/screenshots/:idx', protect, (req, res) => {
  const projects = store.getProjects();
  const pIdx = projects.findIndex(p => p._id === req.params.id);
  if (pIdx === -1) return res.status(404).json({ message: 'Project not found.' });
  projects[pIdx].screenshots = (projects[pIdx].screenshots || []).filter((_, i) => i !== parseInt(req.params.idx));
  store.saveProjects(projects);
  res.json(projects[pIdx]);
});

router.delete('/:id', protect, (req, res) => {
  const projects = store.getProjects();
  const filtered = projects.filter(p => p._id !== req.params.id);
  if (filtered.length === projects.length) return res.status(404).json({ message: 'Project not found.' });
  store.saveProjects(filtered);
  res.json({ message: 'Project deleted.' });
});

module.exports = router;
