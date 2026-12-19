export const PROFILE = {
  name: 'Praveen G',
  firstName: 'Praveen',
  role: 'Aspiring Full Stack Developer',
  tagline:
    'Crafting futuristic, high-performance web experiences from responsive React interfaces to scalable Node.js & database architectures.',
  availability: 'Open to Full Stack Internships & Junior Roles',
  location: 'India',
  email: 'praveenmoorthy812@gmail.com',
  instagramHandle: '@kili_praveen',
  socials: {
    instagram: 'https://www.instagram.com/kili_praveen/',
    github: 'https://github.com/',
    linkedin: 'https://www.linkedin.com/',
    email: 'mailto:praveenmoorthy812@gmail.com',
  },
  profileImage: '/images/profile.png',
};

export const TYPED_ROLES = [
  'Aspiring Full Stack Developer',
  'React & Tailwind UI Crafter',
  'Node.js & Express Builder',
  'Database & API Learner',
];

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'passion',
    title: 'Passion for Code',
    description:
      'Every line of code is an opportunity to turn a complex idea into an intuitive, fast, and memorable digital product.',
    accent: 'from-purple-500/20 to-indigo-500/10',
  },
  {
    id: 'learning',
    title: 'Continuous Learning',
    description:
      'Currently mastering end-to-end Full Stack Development — bridging pixel-accurate frontends with reliable REST APIs and databases.',
    accent: 'from-blue-500/20 to-cyan-500/10',
  },
  {
    id: 'goals',
    title: 'Career Vision',
    description:
      'Aiming to join an engineering team where I can ship production React + Node.js features, collaborate closely, and grow into a versatile full stack engineer.',
    accent: 'from-cyan-500/20 to-purple-500/10',
  },
  {
    id: 'teamwork',
    title: 'Entrepreneurial Mindset',
    description:
      'Awarded 2nd Place at SLA Startup Empire Competition with Team Bridge (Project Talara), blending product thinking with technical execution.',
    accent: 'from-fuchsia-500/20 to-blue-500/10',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend',
    subtitle: 'Interfaces, Motion & Responsive Design',
    accent: 'purple',
    skills: [
      {
        name: 'HTML',
        short: 'HTML5',
        level: 'Core Foundation',
        description: 'Semantic markup, accessible document structure, and SEO-ready layouts.',
        color: '#f97316',
        badge: 'Markup',
      },
      {
        name: 'CSS',
        short: 'CSS3',
        level: 'Core Foundation',
        description: 'Flexbox, Grid, custom properties, keyframe animations, and glassmorphism.',
        color: '#38bdf8',
        badge: 'Styling',
      },
      {
        name: 'JavaScript',
        short: 'JS ES6+',
        level: 'Core Language',
        description: 'Async/await, DOM manipulation, modular architecture, and modern ES6+ patterns.',
        color: '#facc15',
        badge: 'Language',
      },
      {
        name: 'React JS',
        short: 'React',
        level: 'Primary UI',
        description: 'Component-driven UIs, hooks, state management, and smooth SPA navigation.',
        color: '#22d3ee',
        badge: 'Library',
      },
      {
        name: 'Tailwind CSS',
        short: 'Tailwind',
        level: 'Utility First',
        description: 'Rapid design systems, dark themes, responsive breakpoints, and custom tokens.',
        color: '#38bdf8',
        badge: 'Framework',
      },
      {
        name: 'Bootstrap',
        short: 'Bootstrap',
        level: 'Component Kit',
        description: 'Responsive grid systems, rapid prototyping, and cross-browser UI components.',
        color: '#a855f7',
        badge: 'UI Kit',
      },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    subtitle: 'Server Logic, Routing & REST APIs',
    accent: 'blue',
    skills: [
      {
        name: 'Node.js',
        short: 'Node',
        level: 'Runtime',
        description: 'Event-driven server architecture, npm ecosystem, and asynchronous I/O workflows.',
        color: '#4ade80',
        badge: 'Runtime',
      },
      {
        name: 'Express.js',
        short: 'Express',
        level: 'API Framework',
        description: 'RESTful route design, middleware pipelines, validation, and authentication flows.',
        color: '#e2e8f0',
        badge: 'Framework',
      },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    subtitle: 'Structured & Document Data Persistence',
    accent: 'cyan',
    skills: [
      {
        name: 'MySQL',
        short: 'MySQL',
        level: 'Relational SQL',
        description: 'Normalized schemas, joins, indexing, and structured relational queries.',
        color: '#60a5fa',
        badge: 'SQL',
      },
      {
        name: 'MongoDB',
        short: 'MongoDB',
        level: 'NoSQL Document',
        description: 'Flexible document schemas, CRUD aggregations, and MERN-stack data modeling.',
        color: '#34d399',
        badge: 'NoSQL',
      },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'project-talara',
    title: 'Project Talara — Team Bridge',
    category: 'Full Stack Concept',
    featured: true,
    year: '2026',
    description:
      'Award-winning entrepreneurial tech concept presented at the SLA Startup Empire Competition (2nd Place among 25 teams), built to bridge workflows with a clean web experience.',
    highlights: [
      'Secured 2nd Place out of 25 competing teams at Startup Empire Competition.',
      'Designed responsive landing & workflow views using React and Tailwind CSS.',
      'Structured REST API endpoints and MongoDB data models for scalable onboarding.',
    ],
    tags: ['React JS', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    // Replace null with '/images/projects/talara.png' once you add your screenshot
    image: null,
    expectedPath: 'public/images/projects/talara.png',
    previewTheme: 'from-purple-600/30 via-blue-600/20 to-cyan-500/20',
    liveUrl: '#contact',
    githubUrl: 'https://github.com/',
  },
  {
    id: 'devflow-dashboard',
    title: 'DevFlow Task & Sprint Hub',
    category: 'Full Stack App',
    featured: true,
    year: '2026',
    description:
      'A full-stack developer productivity dashboard featuring drag-free status filtering, sprint metrics, and persistent task CRUD backed by Express.js and MongoDB.',
    highlights: [
      'Built modular React components with fluid Framer Motion transitions.',
      'Implemented RESTful Express routes with structured error handling.',
      'Designed dark glassmorphic analytics cards for task velocity tracking.',
    ],
    tags: ['React JS', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    // Replace null with '/images/projects/devflow.png' once you add your screenshot
    image: null,
    expectedPath: 'public/images/projects/devflow.png',
    previewTheme: 'from-blue-600/30 via-indigo-600/20 to-purple-500/20',
    liveUrl: '#contact',
    githubUrl: 'https://github.com/',
  },
  {
    id: 'campus-inventory-sql',
    title: 'Smart Inventory & Billing Portal',
    category: 'Backend & SQL',
    featured: false,
    year: '2026',
    description:
      'Relational inventory and invoice management portal built with a Bootstrap + JavaScript frontend connected to a Node.js, Express, and MySQL database.',
    highlights: [
      'Designed normalized MySQL tables for products, stock logs, and orders.',
      'Created clean search, stock-alert badges, and responsive table views.',
      'Validated API payloads across Express middleware and SQL queries.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Node.js', 'MySQL'],
    // Replace null with '/images/projects/inventory.png' once you add your screenshot
    image: null,
    expectedPath: 'public/images/projects/inventory.png',
    previewTheme: 'from-cyan-600/30 via-blue-600/20 to-emerald-500/20',
    liveUrl: '#contact',
    githubUrl: 'https://github.com/',
  },
  {
    id: 'futuristic-ui-kit',
    title: 'NeonGlass Component Showcase',
    category: 'Frontend UI',
    featured: false,
    year: '2026',
    description:
      'An interactive frontend design system exploring modern glassmorphism, micro-interactions, responsive layouts, and accessible form controls.',
    highlights: [
      'Crafted reusable React cards, modals, and keyboard-accessible drawers.',
      'Optimized CSS & Tailwind utilities for smooth 60fps animations.',
      'Tested layout responsiveness across mobile, tablet, and desktop viewports.',
    ],
    tags: ['React JS', 'Tailwind CSS', 'JavaScript', 'HTML', 'CSS'],
    // Replace null with '/images/projects/neonglass.png' once you add your screenshot
    image: null,
    expectedPath: 'public/images/projects/neonglass.png',
    previewTheme: 'from-fuchsia-600/30 via-purple-600/20 to-blue-500/20',
    liveUrl: '#contact',
    githubUrl: 'https://github.com/',
  },
];

export const CERTIFICATES = [
  {
    id: 'ibm-wd0102en',
    title: 'HTML, CSS, and JavaScript for Beginners',
    issuer: 'IBM Developer Skills Network & SLA Institute',
    badge: 'IBM Certified',
    courseCode: 'WD0102EN',
    date: 'November 26, 2026',
    description:
      'Completed and earned a passing grade in foundational front-end web development powered by IBM Developer Skills Network and issued through SLA Institute.',
    image: '/images/certificates/ibm-certificate.jpeg',
    verifyUrl:
      'https://courses.slainstitute.skillsnetwork.site/certificates/9ee829022adb452e81847a78a1b90c9a',
    accent: 'blue',
  },
  {
    id: 'sla-startup-empire',
    title: 'Startup Empire Competition — 2nd Place',
    issuer: 'SLA Institute (Right Way To IT Job)',
    badge: 'SLA Certificate #1',
    courseCode: 'Team Bridge • Project Talara',
    date: 'September 19, 2026',
    description:
      'Certificate of Achievement in Recognition of Excellence in Entrepreneurship — secured Second Place among 25 competing teams for innovation, visionary thinking, and teamwork.',
    image: '/images/certificates/sla-startup-empire.jpeg',
    verifyUrl: null,
    accent: 'purple',
  },
  {
    id: 'sla-certificate-2',
    title: 'SLA Institute Full Stack Certificate',
    issuer: 'SLA Institute',
    badge: 'SLA Certificate #2',
    courseCode: 'Awaiting Certificate Image',
    date: '2026',
    description:
      'Dedicated slot for your second SLA Institute certificate. Place the image inside public/images/certificates/sla-certificate-2.jpeg and update its image path in src/data/portfolioData.js.',
    // Replace null with '/images/certificates/sla-certificate-2.jpeg' when you add your 2nd SLA certificate image
    image: null,
    expectedPath: 'public/images/certificates/sla-certificate-2.jpeg',
    verifyUrl: null,
    accent: 'cyan',
  },
];

export const JOURNEY_MILESTONES = [
  {
    id: 'web-foundations',
    period: 'Phase 01 • Foundations',
    title: 'HTML, CSS & JavaScript Mastery',
    organization: 'Self-Paced & IBM Skills Network',
    status: 'Completed',
    description:
      'Built strong fundamentals in semantic HTML5, modern CSS layouts (Flexbox & Grid), Bootstrap responsive styling, and core JavaScript programming.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
  },
  {
    id: 'startup-empire',
    period: 'September 2026',
    title: '2nd Place — Startup Empire Competition',
    organization: 'SLA Institute • Team Bridge (Project Talara)',
    status: 'Achievement',
    description:
      'Collaborated with Team Bridge to pitch and build Project Talara, securing Second Place out of 25 competing teams for innovation and product execution.',
    tags: ['Teamwork', 'Product Thinking', 'Innovation'],
  },
  {
    id: 'ibm-cert',
    period: 'November 2026',
    title: 'IBM Web Development Certification',
    organization: 'IBM Developer Skills Network & SLA Institute',
    status: 'Certified',
    description:
      'Earned the verified WD0102EN credential for HTML, CSS, and JavaScript for Beginners, validating core web engineering principles.',
    tags: ['IBM Skills Network', 'WD0102EN', 'Frontend'],
  },
  {
    id: 'react-tailwind',
    period: 'Phase 04 • Modern UI',
    title: 'React JS & Tailwind CSS Architecture',
    organization: 'Full Stack Track',
    status: 'Active',
    description:
      'Transitioned into component-driven UI engineering with React hooks, reusable design systems, Tailwind CSS utilities, and Framer Motion interactivity.',
    tags: ['React JS', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 'backend-databases',
    period: 'Current Focus • Full Stack',
    title: 'Node.js, Express.js, MySQL & MongoDB',
    organization: 'Full Stack Development Journey',
    status: 'Learning Now',
    description:
      'Building end-to-end REST APIs with Node.js & Express.js, connecting relational MySQL schemas and NoSQL MongoDB collections to modern React frontends.',
    tags: ['Node.js', 'Express.js', 'MySQL', 'MongoDB'],
  },
];
