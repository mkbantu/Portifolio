# Build a Full-Stack Portfolio Website From Scratch
### A Complete Beginner-Friendly Guide

---

## Table of Contents

1. [Understanding What We Are Building](#chapter-1-understanding-what-we-are-building)
2. [Installing Everything You Need](#chapter-2-installing-everything-you-need)
3. [Creating Your Accounts](#chapter-3-creating-your-accounts)
4. [Starting the Project](#chapter-4-starting-the-project)
5. [Building the Backend Server](#chapter-5-building-the-backend-server)
6. [Setting Up MongoDB Database](#chapter-6-setting-up-mongodb-database)
7. [Creating Database Models](#chapter-7-creating-database-models)
8. [Admin Login System](#chapter-8-admin-login-system)
9. [Building the API Routes](#chapter-9-building-the-api-routes)
10. [Setting Up Image Uploads with Cloudinary](#chapter-10-setting-up-image-uploads-with-cloudinary)
11. [Building the Frontend with React](#chapter-11-building-the-frontend-with-react)
12. [Building the Admin Panel](#chapter-12-building-the-admin-panel)
13. [Deploying to the Internet](#chapter-13-deploying-to-the-internet)
14. [Common Errors and How to Fix Them](#chapter-14-common-errors-and-how-to-fix-them)

---

## Chapter 1: Understanding What We Are Building

Before writing any code, understand the full picture.

### What the visitor sees (Public Website)
- **Hero section** — your name, photo, tagline
- **About section** — bio, education, location
- **Skills section** — list of your skills with levels
- **Projects section** — your projects with images and links
- **Experience section** — your work/internship history
- **Contact section** — a form to send you messages

### What you see (Admin Panel)
- A private page only you can access with a password
- Edit all content on the website without touching code
- Upload photos
- Add/delete projects and experiences
- Read messages sent through the contact form

### How the two sides communicate
```
Browser (React)  ←→  Server (Node.js/Express)  ←→  Database (MongoDB)
                              ↕
                       Cloudinary (images)
```

- The **frontend** (React) is what people see in their browser
- The **backend** (Node.js) is the server that handles data
- The **database** (MongoDB) stores all the content permanently
- **Cloudinary** stores all uploaded images permanently

---

## Chapter 2: Installing Everything You Need

### Install Node.js

Node.js lets you run JavaScript on your computer (not just in the browser).

1. Go to **nodejs.org**
2. Download the **LTS version** (Long Term Support)
3. Install it with all default settings
4. Verify it works — open your terminal and type:
```bash
node --version
```
You should see something like `v20.0.0`

Also verify npm (Node Package Manager) is installed:
```bash
npm --version
```

### Install VS Code

VS Code is the code editor you will use to write all your code.

1. Go to **code.visualstudio.com**
2. Download and install it

Useful VS Code extensions to install:
- **ES7+ React/Redux/React-Native snippets** — shortcuts for React code
- **Tailwind CSS IntelliSense** — helps with Tailwind class names
- **Prettier** — formats your code automatically

### Install Git

Git saves your code history and lets you upload to GitHub.

1. Go to **git-scm.com**
2. Download and install
3. After installing, open terminal and set your name and email:
```bash
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

---

## Chapter 3: Creating Your Accounts

You need 4 free accounts. Create them all before writing any code.

### 1. GitHub (github.com)
- Stores your code online
- Render reads your code from here to deploy it

### 2. MongoDB Atlas (cloud.mongodb.com)
- Your cloud database
- Stores all portfolio content (text, links, etc.)

### 3. Cloudinary (cloudinary.com)
- Stores all uploaded images permanently
- Required because Render deletes local files on restart

### 4. Render (render.com)
- Hosts your backend server online
- Reads your code from GitHub and runs it

---

## Chapter 4: Starting the Project

### Step 1 — Create the main project folder

Open your terminal and run:

```bash
mkdir Portifolio
cd Portifolio
git init
```

`git init` starts tracking your code with Git.

### Step 2 — Create the folder structure

```bash
mkdir server
mkdir server/models
mkdir server/routes
mkdir server/middleware
```

### Step 3 — Create a .gitignore file

This file tells Git what NOT to upload to GitHub (secret files, large folders).

Create a file called `.gitignore` in the root of your project:

```
node_modules/
.env
dist/
.DS_Store
```

> **Very important:** The `.env` file contains your passwords. Never upload it to GitHub.

---

## Chapter 5: Building the Backend Server

The backend is the engine of your website. It receives requests, talks to the database, and sends back data.

### Step 1 — Initialize the server

```bash
cd server
npm init -y
```

This creates a `package.json` file that tracks your project and its packages.

### Step 2 — Install all required packages

```bash
npm install express mongoose dotenv cors jsonwebtoken multer cloudinary multer-storage-cloudinary
npm install nodemon --save-dev
```

**What each package does:**

| Package | Purpose |
|---------|---------|
| `express` | Creates the web server and handles URL routes |
| `mongoose` | Connects to MongoDB and defines data structure |
| `dotenv` | Reads secret keys from your .env file |
| `cors` | Allows the frontend to talk to the backend |
| `jsonwebtoken` | Creates and verifies admin login tokens |
| `multer` | Handles file uploads from forms |
| `cloudinary` | Connects to your Cloudinary account |
| `multer-storage-cloudinary` | Sends multer uploads directly to Cloudinary |
| `nodemon` | Automatically restarts the server when you save a file |

### Step 3 — Update package.json scripts

Open `server/package.json` and update the `scripts` section:

```json
{
  "name": "portfolio-server",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "dependencies": {
    ...
  }
}
```

- `npm start` — used by Render to run the server in production
- `npm run dev` — used by you locally during development (auto-restarts)

### Step 4 — Create the .env file

Create `server/.env` — this file holds all your secret keys:

```
MONGODB_URI=mongodb+srv://youruser:yourpassword@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=write_any_long_random_string_here_like_this_xk29djs92
ADMIN_PASSWORD=choose_your_admin_password
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
PORT=5000
```

> You will fill these in as you set up MongoDB and Cloudinary in the next chapters.

### Step 5 — Create the main server file

Create `server/index.js`:

```javascript
require('dotenv').config(); // Load .env file first
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

// Middleware — runs on every request
app.use(cors());           // Allow frontend to connect
app.use(express.json());   // Read JSON from request body

// API Routes — each file handles a section
app.use('/api/auth',        require('./routes/auth'));
app.use('/api/content',     require('./routes/content'));
app.use('/api/projects',    require('./routes/projects'));
app.use('/api/experiences', require('./routes/experiences'));
app.use('/api/contact',     require('./routes/contact'));

// Health check — visit /api/health to confirm server is running
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running.' });
});

const PORT = process.env.PORT || 5000;

// Connect to MongoDB first, then start the server
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1); // Stop the server if database fails
  });
```

**How this works:**
1. `dotenv` reads your `.env` file and makes values available as `process.env.VARIABLE_NAME`
2. Express creates a web server
3. `cors()` allows the React frontend to make requests to this server
4. Each `app.use('/api/...')` connects a route file to a URL path
5. `mongoose.connect()` connects to MongoDB — if it fails, the server stops

---

## Chapter 6: Setting Up MongoDB Database

MongoDB is a NoSQL database — it stores data as JSON-like documents instead of tables.

### Step 1 — Create a cluster on MongoDB Atlas

1. Go to **cloud.mongodb.com** and sign in
2. Click **"Create"**
3. Choose **"Free"** tier (M0)
4. Choose a cloud provider (AWS) and a region near you
5. Give your cluster a name — e.g., `Cluster0`
6. Click **"Create Deployment"**

### Step 2 — Create a database user

This is the username/password your server will use to connect.

1. In Atlas, go to **Database & Network Access** (left sidebar)
2. Click the **"Database Users"** tab
3. Click **"Add New Database User"**
4. Choose **"Password"** authentication
5. Enter a username: e.g., `myapp_user`
6. Enter a strong password: e.g., `StrongPass2026`
7. Under **"Database User Privileges"**, select **"Atlas Admin"**
8. Click **"Add User"**

> Save the username and password — you need them for the connection string.

### Step 3 — Allow all IP addresses

Render uses dynamic (changing) IP addresses, so you must allow all IPs.

1. Still in **Database & Network Access**
2. Click the **"Network Access"** tab
3. Click **"Add IP Address"**
4. In the field, type: `0.0.0.0/0`
5. Click **"Confirm"**

This allows connections from any IP address — required for Render to connect.

### Step 4 — Get the connection string

1. Go to **Clusters** in Atlas
2. Click **"Connect"** on your cluster
3. Choose **"Drivers"**
4. Copy the connection string — it looks like:
   ```
   mongodb+srv://myapp_user:<password>@cluster0.xxxxx.mongodb.net/
   ```
5. Replace `<password>` with your actual password
6. Add `portfolio` as the database name at the end:
   ```
   mongodb+srv://myapp_user:StrongPass2026@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority&appName=Cluster0
   ```
7. Paste this as `MONGODB_URI` in your `server/.env` file

### Step 5 — Test the connection

Start the server and check if it connects:

```bash
cd server
npm run dev
```

You should see:
```
Connected to MongoDB
Server running on port 5000
```

If you see an error, check:
- Is the password correct in the connection string?
- Did you add `0.0.0.0/0` to Network Access?
- Is the cluster fully created (can take 1-3 minutes)?

---

## Chapter 7: Creating Database Models

A model is a blueprint that defines the shape of your data in MongoDB.

### Content Model

This stores everything on the main portfolio page.

Create `server/models/Content.js`:

```javascript
const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  // Browser tab icon
  favicon: { type: String, default: '' },

  // Hero section — top of the page
  hero: {
    name:       { type: String, default: '' },
    tagline:    { type: String, default: '' },
    subTagline: { type: String, default: '' },
    photo:      { type: String, default: '' },
    resumeUrl:  { type: String, default: '' },
  },

  // About section
  about: {
    bio:       { type: String, default: '' },
    education: { type: String, default: '' },
    location:  { type: String, default: '' },
  },

  // Skills list
  skills: [{
    name:     { type: String },
    level:    { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] },
    category: { type: String },
  }],

  // Social media links
  social: [{
    platform: { type: String },
    url:      { type: String },
  }],
});

module.exports = mongoose.model('Content', contentSchema);
```

### Project Model

Create `server/models/Project.js`:

```javascript
const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title:               { type: String, required: true },
  description:         { type: String, default: '' },
  detailedDescription: { type: String, default: '' },
  techStack:           [String],
  image:               { type: String, default: '' },
  screenshots:         [String],
  liveUrl:             { type: String, default: '' },
  githubUrl:           { type: String, default: '' },
  featured:            { type: Boolean, default: false },
  order:               { type: Number, default: 0 },
  challenges:          { type: String, default: '' },
  outcomes:            { type: String, default: '' },
  duration:            { type: String, default: '' },
});

module.exports = mongoose.model('Project', projectSchema);
```

### Experience Model

Create `server/models/Experience.js`:

```javascript
const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
  company:             { type: String, required: true },
  role:                { type: String, default: '' },
  type:                { type: String, default: 'Full-time' },
  duration:            { type: String, default: '' },
  location:            { type: String, default: '' },
  current:             { type: Boolean, default: false },
  logo:                { type: String, default: '' },
  description:         { type: String, default: '' },
  detailedDescription: { type: String, default: '' },
  skills:              [String],
  highlights:          [String],
  order:               { type: Number, default: 0 },
});

module.exports = mongoose.model('Experience', experienceSchema);
```

### Message Model

Create `server/models/Message.js`:

```javascript
const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  name:      { type: String, required: true },
  email:     { type: String, required: true },
  message:   { type: String, required: true },
  read:      { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Message', messageSchema);
```

---

## Chapter 8: Admin Login System

The admin panel must be protected. Only you should be able to edit content. This is done using **JWT (JSON Web Tokens)**.

### How JWT authentication works

```
1. You enter the password in the admin login page
2. Frontend sends the password to POST /api/auth/login
3. Server checks: does the password match ADMIN_PASSWORD in .env?
4. If yes: server creates a token and sends it back
5. Frontend saves the token in localStorage
6. Every future admin request includes: Authorization: Bearer <token>
7. Server verifies the token before allowing the request
```

### The auth middleware

This function runs before any protected route to check the token.

Create `server/middleware/auth.js`:

```javascript
const jwt = require('jsonwebtoken');

function protect(req, res, next) {
  // Get the Authorization header
  const header = req.headers.authorization;

  // Check if it exists and starts with "Bearer "
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token provided.' });
  }

  // Extract the token (remove "Bearer " from the start)
  const token = header.split(' ')[1];

  try {
    // Verify the token using the secret key
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next(); // Token is valid, continue to the route
  } catch {
    res.status(401).json({ message: 'Token is not valid.' });
  }
}

module.exports = { protect };
```

### The auth route

Create `server/routes/auth.js`:

```javascript
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { protect } = require('../middleware/auth');

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { password } = req.body;

  // Check if password matches the one in .env
  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ message: 'Invalid password.' });
  }

  // Create a token that expires in 7 days
  const token = jwt.sign(
    { role: 'admin' },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.json({ token });
});

// GET /api/auth/verify — check if token is still valid
router.get('/verify', protect, (req, res) => {
  res.json({ valid: true });
});

module.exports = router;
```

---

## Chapter 9: Building the API Routes

Routes are the URLs your frontend will call to read and write data.

### Content Route

Handles hero, about, skills, social links, and photo upload.

Create `server/routes/content.js`:

```javascript
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Content = require('../models/Content');
const { upload } = require('../cloudinary');

// Helper: always get or create the one content document
async function getOrCreateContent() {
  let content = await Content.findOne();
  if (!content) content = await Content.create({});
  return content;
}

// GET /api/content — public, anyone can read
router.get('/', async (req, res) => {
  try {
    res.json(await getOrCreateContent());
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// PUT /api/content/hero — update hero text (admin only)
router.put('/hero', protect, async (req, res) => {
  try {
    const { name, tagline, subTagline, resumeUrl } = req.body;
    const content = await getOrCreateContent();
    if (name !== undefined)       content.hero.name = name;
    if (tagline !== undefined)    content.hero.tagline = tagline;
    if (subTagline !== undefined) content.hero.subTagline = subTagline;
    if (resumeUrl !== undefined)  content.hero.resumeUrl = resumeUrl;
    await content.save();
    res.json(content);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// POST /api/content/hero/photo — upload profile photo (admin only)
router.post('/hero/photo', protect, upload.single('photo'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
    const content = await getOrCreateContent();
    content.hero.photo = req.file.path; // Cloudinary gives us the URL in req.file.path
    await content.save();
    res.json({ photo: content.hero.photo, content });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// POST /api/content/favicon — upload favicon (admin only)
router.post('/favicon', protect, upload.single('favicon'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
    const content = await getOrCreateContent();
    content.favicon = req.file.path;
    await content.save();
    res.json({ favicon: content.favicon, content });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// PUT /api/content/about — update about section (admin only)
router.put('/about', protect, async (req, res) => {
  try {
    const { bio, education, location } = req.body;
    const content = await getOrCreateContent();
    if (bio !== undefined)       content.about.bio = bio;
    if (education !== undefined) content.about.education = education;
    if (location !== undefined)  content.about.location = location;
    await content.save();
    res.json(content);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// PUT /api/content/skills — update skills list (admin only)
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

// PUT /api/content/social — update social links (admin only)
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

module.exports = router;
```

### Projects Route

Create `server/routes/projects.js`:

```javascript
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Project = require('../models/Project');
const { upload } = require('../cloudinary');

// GET /api/projects — get all projects (public)
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// GET /api/projects/:id — get one project (public)
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// POST /api/projects — create new project (admin only)
router.post('/', protect, upload.single('image'), async (req, res) => {
  try {
    const {
      title, description, detailedDescription, techStack,
      liveUrl, githubUrl, featured, order, challenges, outcomes, duration
    } = req.body;

    const project = await Project.create({
      title:               title || '',
      description:         description || '',
      detailedDescription: detailedDescription || '',
      techStack:           techStack ? techStack.split(',').map(t => t.trim()).filter(Boolean) : [],
      image:               req.file ? req.file.path : '',
      screenshots:         [],
      liveUrl:             liveUrl || '',
      githubUrl:           githubUrl || '',
      featured:            featured === 'true' || featured === true,
      order:               parseInt(order) || 0,
      challenges:          challenges || '',
      outcomes:            outcomes || '',
      duration:            duration || '',
    });

    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// PUT /api/projects/:id — update a project (admin only)
router.put('/:id', protect, upload.single('image'), async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found.' });

    const {
      title, description, detailedDescription, techStack,
      liveUrl, githubUrl, featured, order, challenges, outcomes, duration
    } = req.body;

    if (title !== undefined)               project.title = title;
    if (description !== undefined)         project.description = description;
    if (detailedDescription !== undefined) project.detailedDescription = detailedDescription;
    if (techStack !== undefined)           project.techStack = techStack.split(',').map(t => t.trim()).filter(Boolean);
    if (liveUrl !== undefined)             project.liveUrl = liveUrl;
    if (githubUrl !== undefined)           project.githubUrl = githubUrl;
    if (featured !== undefined)            project.featured = featured === 'true' || featured === true;
    if (order !== undefined)               project.order = parseInt(order) || 0;
    if (challenges !== undefined)          project.challenges = challenges;
    if (outcomes !== undefined)            project.outcomes = outcomes;
    if (duration !== undefined)            project.duration = duration;
    if (req.file)                          project.image = req.file.path;

    await project.save();
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// POST /api/projects/:id/screenshots — add screenshot (admin only)
router.post('/:id/screenshots', protect, upload.single('screenshot'), async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    if (!req.file)  return res.status(400).json({ message: 'No file uploaded.' });
    project.screenshots.push(req.file.path);
    await project.save();
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// DELETE /api/projects/:id — delete a project (admin only)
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
```

### Contact Route

Create `server/routes/contact.js`:

```javascript
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Message = require('../models/Message');

// POST /api/contact — send a message (public)
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'All fields are required.' });
    }
    const msg = await Message.create({ name, email, message });
    res.status(201).json({ message: 'Message sent successfully!', id: msg._id });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// GET /api/contact — read all messages (admin only)
router.get('/', protect, async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// PUT /api/contact/:id/read — mark as read (admin only)
router.put('/:id/read', protect, async (req, res) => {
  try {
    const msg = await Message.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );
    res.json(msg);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// DELETE /api/contact/:id — delete message (admin only)
router.delete('/:id', protect, async (req, res) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ message: 'Message deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;
```

---

## Chapter 10: Setting Up Image Uploads with Cloudinary

### Why Cloudinary?

When you upload an image to your server and save it to the `uploads/` folder, the image only exists on that server's hard drive. Render (and most cloud hosts) wipes the hard drive every time the server restarts. This means all uploaded images disappear.

Cloudinary is a cloud service that stores images permanently. When a user uploads an image:
1. The image goes from the browser to your server
2. Your server immediately forwards it to Cloudinary
3. Cloudinary stores it and gives back a permanent URL
4. You save that URL in MongoDB

### Step 1 — Set up your Cloudinary account

1. Go to **cloudinary.com** and create a free account
2. After logging in, go to your **Dashboard**
3. You will see your **Cloud name** (e.g., `dqfc0gio5`)
4. Click **"Go to API Keys"**
5. Copy the **API Key** and **API Secret**
6. Add all 3 values to your `server/.env` file:

```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Step 2 — Create the Cloudinary config file

Create `server/cloudinary.js`:

```javascript
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

// Configure Cloudinary with your account credentials
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Tell multer to send files to Cloudinary instead of local disk
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'portfolio',          // All images go into a "portfolio" folder
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
  },
});

// Create the upload handler with a 5MB file size limit
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }
});

module.exports = { cloudinary, upload };
```

### Step 3 — How to use it in routes

In any route that accepts an image:

```javascript
const { upload } = require('../cloudinary');

// upload.single('photo') means accept one file from a form field named "photo"
router.post('/hero/photo', protect, upload.single('photo'), async (req, res) => {
  // After upload, req.file.path is the permanent Cloudinary URL
  // Example: https://res.cloudinary.com/dqfc0gio5/image/upload/v1234/portfolio/photo.jpg
  const imageUrl = req.file.path;
  // Save imageUrl to database
});
```

### Step 4 — How the frontend sends an image

```javascript
const formData = new FormData();
formData.append('photo', selectedFile); // 'photo' must match the field name in the route

await axios.post('/api/content/hero/photo', formData, {
  headers: {
    'Content-Type': 'multipart/form-data',
    'Authorization': `Bearer ${token}`
  }
});
```

---

## Chapter 11: Building the Frontend with React

### Step 1 — Create the React app

From the root of your project (not inside `server/`):

```bash
cd ..  # Go back to the project root
npm create vite@latest . -- --template react
npm install
```

When asked, choose **React** and **JavaScript**.

### Step 2 — Install frontend packages

```bash
npm install react-router-dom axios react-toastify
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

| Package | Purpose |
|---------|---------|
| `react-router-dom` | Navigate between pages without reloading |
| `axios` | Make HTTP requests to your backend API |
| `react-toastify` | Show toast notifications (success/error messages) |
| `tailwindcss` | CSS framework for fast styling |

### Step 3 — Configure Tailwind CSS

In `tailwind.config.js`:

```javascript
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

In `src/index.css`, replace everything with:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Step 4 — Create the API helper

Create `src/api.js`:

```javascript
import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Attach the admin token to every request automatically
API.interceptors.request.use(config => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
```

### Step 5 — Create the .env file for the frontend

Create `.env` in the project root (not in server/):

```
VITE_API_URL=https://your-render-url.onrender.com/api
```

During development you can use:
```
VITE_API_URL=http://localhost:5000/api
```

### Step 6 — Set up routing

Edit `src/App.jsx`:

```jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Portfolio from './pages/Portfolio';
import Admin from './pages/Admin';
import Login from './pages/Login';

// Protect admin routes — redirect to login if not authenticated
function PrivateRoute({ children }) {
  const token = localStorage.getItem('adminToken');
  return token ? children : <Navigate to="/admin/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        <Route path="/"             element={<Portfolio />} />
        <Route path="/admin/login"  element={<Login />} />
        <Route path="/admin/*"      element={
          <PrivateRoute>
            <Admin />
          </PrivateRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}
```

### Step 7 — Fetch and display content

Example hero section that loads from the API:

Create `src/components/Hero.jsx`:

```jsx
import { useState, useEffect } from 'react';
import API from '../api';

export default function Hero() {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/content')
      .then(res => setContent(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (!content) return null;

  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center bg-gray-900 text-white">
      {content.hero.photo && (
        <img
          src={content.hero.photo}
          alt="Profile"
          className="w-40 h-40 rounded-full object-cover mb-6"
        />
      )}
      <h1 className="text-5xl font-bold mb-4">{content.hero.name}</h1>
      <p className="text-xl text-blue-400 mb-2">{content.hero.tagline}</p>
      <p className="text-gray-400">{content.hero.subTagline}</p>
      {content.hero.resumeUrl && (
        <a
          href={content.hero.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Download Resume
        </a>
      )}
    </section>
  );
}
```

---

## Chapter 12: Building the Admin Panel

### Login Page

Create `src/pages/Login.jsx`:

```jsx
import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import API from '../api';

export default function Login() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Already logged in — go to admin panel
  if (localStorage.getItem('adminToken')) {
    return <Navigate to="/admin" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await API.post('/auth/login', { password });
      localStorage.setItem('adminToken', res.data.token);
      navigate('/admin');
    } catch {
      setError('Wrong password. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-gray-800 p-8 rounded-xl w-full max-w-sm">
        <h1 className="text-white text-2xl font-bold mb-6 text-center">
          Admin Login
        </h1>

        {error && (
          <p className="bg-red-500/20 text-red-400 p-3 rounded mb-4 text-sm">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter your admin password"
            required
            className="w-full bg-gray-700 text-white p-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}
```

### Editing hero content from admin

Example of an admin form that updates the hero section:

```jsx
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import API from '../../api';

export default function HeroEditor() {
  const [form, setForm] = useState({ name: '', tagline: '', subTagline: '', resumeUrl: '' });
  const [photoFile, setPhotoFile] = useState(null);
  const [saving, setSaving] = useState(false);

  // Load current content on page load
  useEffect(() => {
    API.get('/content').then(res => {
      const h = res.data.hero;
      setForm({
        name:       h.name || '',
        tagline:    h.tagline || '',
        subTagline: h.subTagline || '',
        resumeUrl:  h.resumeUrl || '',
      });
    });
  }, []);

  // Save text changes
  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await API.put('/content/hero', form);
      toast.success('Hero section saved!');
    } catch {
      toast.error('Failed to save.');
    } finally {
      setSaving(false);
    }
  }

  // Upload profile photo
  async function handlePhotoUpload() {
    if (!photoFile) return;
    const formData = new FormData();
    formData.append('photo', photoFile);
    try {
      await API.post('/content/hero/photo', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Photo uploaded!');
    } catch {
      toast.error('Failed to upload photo.');
    }
  }

  return (
    <div className="p-6">
      <h2 className="text-white text-xl font-bold mb-4">Edit Hero Section</h2>

      <form onSubmit={handleSave} className="space-y-4 mb-8">
        <input
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          placeholder="Your Name"
          className="w-full bg-gray-700 text-white p-3 rounded"
        />
        <input
          value={form.tagline}
          onChange={e => setForm({ ...form, tagline: e.target.value })}
          placeholder="Tagline"
          className="w-full bg-gray-700 text-white p-3 rounded"
        />
        <input
          value={form.subTagline}
          onChange={e => setForm({ ...form, subTagline: e.target.value })}
          placeholder="Sub-tagline"
          className="w-full bg-gray-700 text-white p-3 rounded"
        />
        <button
          type="submit"
          disabled={saving}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>

      <div>
        <h3 className="text-white font-semibold mb-2">Profile Photo</h3>
        <input
          type="file"
          accept="image/*"
          onChange={e => setPhotoFile(e.target.files[0])}
          className="text-gray-300 mb-2"
        />
        <button
          onClick={handlePhotoUpload}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Upload Photo
        </button>
      </div>
    </div>
  );
}
```

### Logout button

```jsx
function logout() {
  localStorage.removeItem('adminToken');
  window.location.href = '/admin/login';
}

// In your JSX:
<button onClick={logout} className="text-red-400 hover:text-red-300">
  Logout
</button>
```

---

## Chapter 13: Deploying to the Internet

### Step 1 — Push your code to GitHub

```bash
# From the project root
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/yourusername/Portifolio.git
git push -u origin main
```

### Step 2 — Deploy the backend on Render

1. Go to **render.com** and sign in
2. Click **New** → **Web Service**
3. Click **Connect GitHub** and select your repository
4. Configure:

| Setting | Value |
|---------|-------|
| **Name** | Portifolio |
| **Root Directory** | `server` |
| **Runtime** | Node |
| **Build Command** | `npm install` |
| **Start Command** | `node index.js` |
| **Instance Type** | Free |

5. Scroll down to **Environment Variables**
6. Add ALL variables from your `server/.env`:

| KEY | VALUE |
|-----|-------|
| `MONGODB_URI` | your full MongoDB connection string |
| `JWT_SECRET` | your secret string |
| `ADMIN_PASSWORD` | your chosen password |
| `CLOUDINARY_CLOUD_NAME` | from Cloudinary dashboard |
| `CLOUDINARY_API_KEY` | from Cloudinary dashboard |
| `CLOUDINARY_API_SECRET` | from Cloudinary dashboard |

7. Click **Create Web Service**
8. Wait 2-5 minutes for the first deploy

> Your server URL will be: `https://portifolio-xxxx.onrender.com`

### Step 3 — Update the frontend to use the Render URL

In your frontend `.env` file:
```
VITE_API_URL=https://portifolio-xxxx.onrender.com/api
```

### Step 4 — Build and deploy the frontend

You can deploy the frontend on **Vercel** (free):

1. Run `npm run build` to create the production build
2. Go to **vercel.com**
3. Import your GitHub repository
4. Set the **Root Directory** to the frontend folder (or root if it's separate)
5. Add `VITE_API_URL` as an environment variable
6. Click **Deploy**

### After deploying — checklist

- [ ] Visit `https://your-render-url.onrender.com/api/health` — should return `{"status":"ok"}`
- [ ] Visit your portfolio URL — should load with content
- [ ] Try logging into the admin panel
- [ ] Try uploading a photo — should appear immediately
- [ ] Try editing hero text — should update on the public page

---

## Chapter 14: Common Errors and How to Fix Them

### Error: "Exited with status 1" on Render

**What it means:** The server crashed on startup.

**Most common causes:**
1. `MONGODB_URI` is not set in Render environment variables
2. MongoDB password is wrong

**How to check:** Click on your Render service → **Logs** → read the exact error message.

**Fix:** Go to Render → Environment → make sure all 6 variables are set correctly.

---

### Error: "Could not connect to any servers in MongoDB Atlas"

**What it means:** MongoDB Atlas is blocking the connection by IP.

**Fix:**
1. Go to MongoDB Atlas
2. Click **Database & Network Access**
3. Click **Network Access** tab
4. Click **Add IP Address**
5. Type `0.0.0.0/0`
6. Click **Confirm**
7. Wait 1-2 minutes, then redeploy on Render

---

### Error: "bad auth: authentication failed"

**What it means:** The username or password in `MONGODB_URI` is wrong.

**Fix:**
1. Go to MongoDB Atlas → **Database Users**
2. Click **Edit** on your user
3. Click **Edit Password** and set a new simple password (e.g., `MyPass2026`)
4. Go to Render → Environment → update `MONGODB_URI` with the new password

---

### Error: "Token is not valid"

**What it means:** Your login token has expired or the `JWT_SECRET` changed.

**Fix:** Simply log out of the admin panel and log back in. A fresh token will be created.

---

### Error: "Failed to upload photo"

**What it means:** Cloudinary credentials are not set on Render, or are incorrect.

**Fix:**
1. Go to Render → Environment
2. Verify these 3 keys exist with correct values:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
3. Save and redeploy

---

### Error: "CORS error" in browser console

**What it means:** The backend is not allowing requests from your frontend domain.

**Fix:** Update `server/index.js`:

```javascript
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://your-portfolio.vercel.app'
  ]
}));
```

Or allow all origins during development:
```javascript
app.use(cors()); // Allows all origins
```

---

### Error: Images disappear after Render restarts

**What it means:** You are saving images to local disk instead of Cloudinary.

**Fix:** Make sure you are using the `{ upload }` from `../cloudinary` in all routes, not `multer.diskStorage`. See Chapter 10.

---

### Page shows old content after updating

**Fix:** Hard refresh: press `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac).

---

### The free Render server is slow to respond

**What it means:** Render's free tier spins down the server after 15 minutes of no traffic. The first request after inactivity takes 30-60 seconds to "wake up" the server.

**Fix:** This is normal on the free tier. Paid tiers keep the server always running. For now, just wait for the first request to load — subsequent requests are fast.

---

## Final Project Structure

```
Portifolio/
├── .gitignore                  ← Protects .env and node_modules
│
├── server/                     ← Backend
│   ├── models/
│   │   ├── Content.js
│   │   ├── Project.js
│   │   ├── Experience.js
│   │   └── Message.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── content.js
│   │   ├── projects.js
│   │   ├── experiences.js
│   │   └── contact.js
│   ├── middleware/
│   │   └── auth.js
│   ├── cloudinary.js
│   ├── index.js
│   ├── package.json
│   └── .env                    ← NEVER commit this to GitHub
│
└── src/                        ← Frontend (React)
    ├── pages/
    │   ├── Portfolio.jsx
    │   ├── Admin.jsx
    │   └── Login.jsx
    ├── components/
    │   ├── Hero.jsx
    │   ├── About.jsx
    │   ├── Skills.jsx
    │   ├── Projects.jsx
    │   ├── Experience.jsx
    │   └── Contact.jsx
    ├── api.js
    ├── App.jsx
    └── main.jsx
```

---

## Summary

You have learned how to build a complete full-stack portfolio website:

| What | Technology | Where it runs |
|------|------------|--------------|
| User interface | React + Tailwind CSS | Browser |
| Routing | React Router | Browser |
| API requests | Axios | Browser |
| Web server | Node.js + Express | Render (cloud) |
| Database | MongoDB Atlas | Cloud |
| Authentication | JWT tokens | Server + Browser |
| Image storage | Cloudinary | Cloud |
| Deployment | Render + Vercel | Cloud |

Every time you want to update your portfolio content — just log into the admin panel and change it. No code needed.
