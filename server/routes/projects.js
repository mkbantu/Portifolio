const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Project = require('../models/Project');
const { upload } = require('../cloudinary');

router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.post('/', protect, upload.single('image'), async (req, res) => {
  try {
    const { title, description, detailedDescription, techStack, liveUrl, githubUrl, featured, order, challenges, outcomes, duration } = req.body;
    const project = await Project.create({
      title: title || '',
      description: description || '',
      detailedDescription: detailedDescription || '',
      techStack: techStack ? techStack.split(',').map(t => t.trim()).filter(Boolean) : [],
      image: req.file ? req.file.path : '',
      screenshots: [],
      liveUrl: liveUrl || '',
      githubUrl: githubUrl || '',
      featured: featured === 'true' || featured === true,
      order: parseInt(order) || 0,
      challenges: challenges || '',
      outcomes: outcomes || '',
      duration: duration || ''
    });
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.put('/:id', protect, upload.single('image'), async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    const { title, description, detailedDescription, techStack, liveUrl, githubUrl, featured, order, challenges, outcomes, duration } = req.body;
    if (title !== undefined) project.title = title;
    if (description !== undefined) project.description = description;
    if (detailedDescription !== undefined) project.detailedDescription = detailedDescription;
    if (techStack !== undefined) project.techStack = techStack.split(',').map(t => t.trim()).filter(Boolean);
    if (liveUrl !== undefined) project.liveUrl = liveUrl;
    if (githubUrl !== undefined) project.githubUrl = githubUrl;
    if (featured !== undefined) project.featured = featured === 'true' || featured === true;
    if (order !== undefined) project.order = parseInt(order) || 0;
    if (challenges !== undefined) project.challenges = challenges;
    if (outcomes !== undefined) project.outcomes = outcomes;
    if (duration !== undefined) project.duration = duration;
    if (req.file) project.image = req.file.path;
    await project.save();
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.post('/:id/screenshots', protect, upload.single('screenshot'), async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
    project.screenshots.push(req.file.path);
    await project.save();
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.delete('/:id/screenshots/:idx', protect, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    project.screenshots = (project.screenshots || []).filter((_, i) => i !== parseInt(req.params.idx));
    await project.save();
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    res.json({ message: 'Project deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;
