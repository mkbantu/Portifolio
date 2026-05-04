const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const files = {
  content: path.join(DATA_DIR, 'content.json'),
  projects: path.join(DATA_DIR, 'projects.json'),
  messages: path.join(DATA_DIR, 'messages.json'),
  experiences: path.join(DATA_DIR, 'experiences.json'),
  settings: path.join(DATA_DIR, 'settings.json')
};

const defaultContent = {
  favicon: '',
  hero: {
    name: 'Mukundabantu Mohammed',
    tagline: 'Computer Engineering Student | IoT & Full-Stack Developer',
    subTagline: 'Building for both hardware and the web',
    photo: '',
    resumeUrl: ''
  },
  about: {
    bio: 'Computer Engineering student at the University of Rwanda, passionate about IoT and software development. Currently mastering C++ and embedded systems while building full-stack web applications.',
    education: 'Computer Engineering — University of Rwanda, Gikondo Campus',
    location: 'Kigali, Rwanda'
  },
  skills: [
    { name: 'React', level: 'Intermediate', category: 'Frontend' },
    { name: 'Vue.js', level: 'Beginner', category: 'Frontend' },
    { name: 'JavaScript', level: 'Intermediate', category: 'Frontend' },
    { name: 'HTML5', level: 'Advanced', category: 'Frontend' },
    { name: 'CSS3', level: 'Advanced', category: 'Frontend' },
    { name: 'Tailwind CSS', level: 'Intermediate', category: 'Frontend' },
    { name: 'Node.js', level: 'Intermediate', category: 'Backend' },
    { name: 'MongoDB', level: 'Intermediate', category: 'Backend' },
    { name: 'MySQL', level: 'Beginner', category: 'Backend' },
    { name: 'C++', level: 'Intermediate', category: 'Embedded' },
    { name: 'C', level: 'Intermediate', category: 'Embedded' },
    { name: 'Arduino', level: 'Beginner', category: 'Embedded' },
    { name: 'VS Code', level: 'Advanced', category: 'Tools' },
    { name: 'GitHub', level: 'Intermediate', category: 'Tools' },
    { name: 'Vercel', level: 'Intermediate', category: 'Tools' }
  ],
  social: [
    { platform: 'github', url: 'https://github.com/mkbantu' },
    { platform: 'linkedin', url: 'https://linkedin.com/in/mukundabantu-mohammed-186aa8295' },
    { platform: 'instagram', url: 'https://instagram.com/____mk_bantu____' },
    { platform: 'youtube', url: 'https://youtube.com/@Mukundabantu2023' },
    { platform: 'whatsapp', url: 'https://wa.me/250793201162' },
    { platform: 'email', url: 'mailto:mkbantu56@gmail.com' }
  ]
};

const defaultProjects = [
  {
    _id: '1',
    title: 'Furaha Shop',
    description: 'A modern e-commerce platform for Kitenge fashion wear built with React and Tailwind CSS.',
    detailedDescription: 'Furaha Shop is a full e-commerce platform designed for African Kitenge fashion. It features a product catalog, WhatsApp-based checkout integration, responsive design optimized for mobile users in Rwanda, and a clean shopping cart experience.',
    techStack: ['React', 'Tailwind CSS', 'Vercel', 'WhatsApp Checkout'],
    image: '',
    screenshots: [],
    challenges: 'Integrating WhatsApp as a checkout system in a seamless way required creative API usage and UX design.',
    outcomes: 'Successfully deployed and accessible live. Provided a real shopping experience for Kitenge fashion buyers.',
    duration: '1 month',
    liveUrl: 'https://kitenge-fashion.vercel.app',
    githubUrl: 'https://github.com/mkbantu',
    featured: true,
    order: 1,
    createdAt: new Date().toISOString()
  },
  {
    _id: '2',
    title: 'C++ Internship Projects',
    description: 'A collection of C++ projects developed during internship at Codveda Technology.',
    detailedDescription: 'During my internship at Codveda Technology, I built several C++ projects to deepen my systems programming skills. Projects included a calculator, number guessing game, school management system, data structures implementation, file system simulator, and Tic-Tac-Toe.',
    techStack: ['C++', 'OOP', 'Data Structures'],
    image: '',
    screenshots: [],
    challenges: 'Mastering memory management and pointer arithmetic in C++ while building real-world applicable projects.',
    outcomes: 'Gained strong fundamentals in C++ systems programming and object-oriented design.',
    duration: '3 months',
    liveUrl: '',
    githubUrl: 'https://github.com/mkbantu',
    featured: false,
    order: 2,
    createdAt: new Date().toISOString()
  }
];

const defaultExperiences = [
  {
    _id: 'exp1',
    company: 'Codveda Technology',
    role: 'C++ Developer Intern',
    type: 'Internship',
    duration: 'Jan 2024 - Mar 2024',
    location: 'Remote',
    current: false,
    logo: '',
    description: 'Developed multiple C++ projects covering data structures, algorithms, and system design.',
    detailedDescription: 'As a C++ intern at Codveda Technology, I worked on building foundational programming projects that deepened my understanding of systems programming. I implemented data structures from scratch, built small utility applications, and practiced object-oriented design principles in C++.',
    skills: ['C++', 'Data Structures', 'Algorithms', 'OOP'],
    highlights: [
      'Built a school management system with file-based storage',
      'Implemented core data structures: linked lists, stacks, queues, trees',
      'Developed a file system simulator',
      'Created interactive games using C++ console'
    ],
    order: 1,
    createdAt: new Date().toISOString()
  }
];

function read(key) {
  if (!fs.existsSync(files[key])) return null;
  try { return JSON.parse(fs.readFileSync(files[key], 'utf8')); } catch { return null; }
}

function write(key, data) {
  fs.writeFileSync(files[key], JSON.stringify(data, null, 2), 'utf8');
}

function getContent() {
  const data = read('content');
  if (!data) { write('content', defaultContent); return defaultContent; }
  // Migrate old social object format to array
  if (data.social && !Array.isArray(data.social)) {
    data.social = Object.entries(data.social)
      .filter(([, v]) => v)
      .map(([platform, value]) => {
        let url = value;
        if (platform === 'whatsapp' && !value.startsWith('http')) {
          url = `https://wa.me/${value.replace(/\D/g, '')}`;
        } else if (platform === 'email' && !value.startsWith('mailto:')) {
          url = `mailto:${value}`;
        }
        return { platform, url };
      });
    write('content', data);
  }
  return data;
}
function saveContent(data) { write('content', data); return data; }

function getProjects() {
  const data = read('projects');
  if (!data) { write('projects', defaultProjects); return defaultProjects; }
  return data;
}
function saveProjects(data) { write('projects', data); return data; }

function getMessages() { return read('messages') || []; }
function saveMessages(data) { write('messages', data); return data; }

function getExperiences() {
  const data = read('experiences');
  if (!data) { write('experiences', defaultExperiences); return defaultExperiences; }
  return data;
}
function saveExperiences(data) { write('experiences', data); return data; }

function getSettings() { return read('settings') || {}; }
function saveSettings(data) { write('settings', data); return data; }

function newId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

module.exports = {
  getContent, saveContent,
  getProjects, saveProjects,
  getMessages, saveMessages,
  getExperiences, saveExperiences,
  getSettings, saveSettings,
  newId
};
