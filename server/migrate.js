require('dotenv').config();
const mongoose = require('mongoose');
const Content = require('./models/Content');
const Project = require('./models/Project');
const Experience = require('./models/Experience');

async function migrate() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB Atlas');

  // --- Content ---
  await Content.deleteMany({});
  await Content.create({
    favicon: '/uploads/photo-1777813283018-617779094.png',
    hero: {
      name: 'Mukundabantu Mohammed',
      tagline: 'Computer Engineering Student | IoT & Full-Stack Developer',
      subTagline: 'Building for both hardware and the web',
      photo: '/uploads/photo-1777812352292-991092185.png',
      resumeUrl: ''
    },
    about: {
      bio: 'Computer Engineering student at the University of Rwanda, passionate about IoT and software development. Currently mastering C++ and embedded systems while building full-stack web applications.',
      education: 'Computer Engineering — University of Rwanda, Gikondo Campus',
      location: 'Kigali, Rwanda'
    },
    skills: [
      { name: 'React',        level: 'Intermediate', category: 'Frontend' },
      { name: 'Vue.js',       level: 'Beginner',     category: 'Frontend' },
      { name: 'JavaScript',   level: 'Intermediate', category: 'Frontend' },
      { name: 'HTML5',        level: 'Advanced',     category: 'Frontend' },
      { name: 'CSS3',         level: 'Advanced',     category: 'Frontend' },
      { name: 'Tailwind CSS', level: 'Intermediate', category: 'Frontend' },
      { name: 'Node.js',      level: 'Intermediate', category: 'Backend' },
      { name: 'MongoDB',      level: 'Intermediate', category: 'Backend' },
      { name: 'MySQL',        level: 'Beginner',     category: 'Backend' },
      { name: 'C++',          level: 'Intermediate', category: 'Embedded' },
      { name: 'C',            level: 'Intermediate', category: 'Embedded' },
      { name: 'Arduino',      level: 'Beginner',     category: 'Embedded' },
      { name: 'VS Code',      level: 'Advanced',     category: 'Tools' },
      { name: 'GitHub',       level: 'Intermediate', category: 'Tools' },
      { name: 'Vercel',       level: 'Intermediate', category: 'Tools' }
    ],
    social: [
      { platform: 'github',    url: 'https://github.com/mkbantu' },
      { platform: 'linkedin',  url: 'https://linkedin.com/in/mukundabantu-mohammed-186aa8295' },
      { platform: 'instagram', url: 'https://instagram.com/____mk_bantu____' },
      { platform: 'youtube',   url: 'https://youtube.com/@Mukundabantu2023' },
      { platform: 'whatsapp',  url: 'https://wa.me/250793201162' },
      { platform: 'email',     url: 'mailto:mkbantu56@gmail.com' }
    ]
  });
  console.log('Content migrated');

  // --- Projects ---
  await Project.deleteMany({});
  await Project.insertMany([
    {
      title: 'Furaha Shop',
      description: 'A modern e-commerce platform for Kitenge fashion wear built with React and Tailwind CSS. Features WhatsApp-based checkout, product catalog, and responsive design for Rwandan market.',
      detailedDescription: 'Furaha Shop is a full e-commerce platform designed for African Kitenge fashion. It features a product catalog, WhatsApp-based checkout integration, responsive design optimized for mobile users in Rwanda, and a clean shopping cart experience.',
      techStack: ['React', 'Tailwind CSS', 'Vercel', 'WhatsApp Checkout'],
      image: '',
      screenshots: [],
      liveUrl: 'https://kitenge-fashion.vercel.app',
      githubUrl: 'https://github.com/mkbantu',
      featured: true,
      order: 1,
      challenges: 'Integrating WhatsApp as a checkout system in a seamless way required creative API usage and UX design.',
      outcomes: 'Successfully deployed and accessible live. Provided a real shopping experience for Kitenge fashion buyers.',
      duration: '1 month'
    },
    {
      title: 'C++ Internship Projects',
      description: 'A collection of C++ projects developed during internship at Codveda Technology. Includes data structures, algorithm challenges, and system utilities.',
      detailedDescription: 'During my internship at Codveda Technology, I built several C++ projects to deepen my systems programming skills. Projects included a calculator, number guessing game, school management system, data structures implementation, file system simulator, and Tic-Tac-Toe.',
      techStack: ['C++', 'OOP', 'Data Structures'],
      image: '',
      screenshots: [],
      liveUrl: '',
      githubUrl: 'https://github.com/mkbantu',
      featured: false,
      order: 2,
      challenges: 'Mastering memory management and pointer arithmetic in C++ while building real-world applicable projects.',
      outcomes: 'Gained strong fundamentals in C++ systems programming and object-oriented design.',
      duration: '3 months'
    }
  ]);
  console.log('Projects migrated');

  // --- Experiences ---
  await Experience.deleteMany({});
  await Experience.create({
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
    order: 1
  });
  console.log('Experiences migrated');

  console.log('\nMigration complete! All data is now in MongoDB Atlas.');
  await mongoose.disconnect();
}

migrate().catch(err => {
  console.error('Migration failed:', err.message);
  process.exit(1);
});
