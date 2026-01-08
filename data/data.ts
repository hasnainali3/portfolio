
export const profile = {
  name: "Hasnain Ali",
  role: "Senior Frontend Engineer",
  location: "Berlin, Germany",
  headline: "I build fast, polished mobile experiences.",
  summary: "Shipping high-quality mobile and web products with a focus on performance, UX, and reliability. 7+ years turning complex problems into simple, elegant interfaces.",
  links: {
    email: "hasnainali555@gmail.com",
    linkedin: "https://linkedin.com/in/alexchen",
    github: "https://github.com/alexchen",
    calendly: "https://calendly.com/alexchen",
  },
  badges: [
    { text: "React Native / React / Next.js", icon: "code" },
    { text: "Product-focused", icon: "target" },
    { text: "Based in Berlin", icon: "mapPin" },
    { text: "Open to opportunities", icon: "sparkles" },
  ],
};

export const projects = [
  {
    id: "featured-1",
    title: "Sonnen",
    description: "At sonnen, we are building the energy system of the future.",
    highlights: [
      "Optimized mobile app performance, scalability, and maintainability using best practices in React Native architecture",
      "Collaborated closely with UI/UX team to implement pixel-perfect, cross-platform React Native interfaces",
      "Built dynamic data visualization modules, charts/graphs using React Native libraries",
      "Diagnosed and resolved mobile production issues, improving reliability and user satisfaction",
      "Lead React Native localization across multilingual applications",
      "Implemented CI/CD pipelines and automated release processes for React Native apps using Fastlane",
      "Integrated GraphQL in React Native for optimized data fetching and state management",
      "Improved product test coverage by implementing unit test cases",
      "Mentored junior developers on React Native best practices and testing frameworks (Jest)"
    ],
    tags: ["React Native", "TypeScript", "GraphQL", "Jest"],
    category: "mobile",
    links: {
      live: "https://apps.apple.com/de/app/sonnen/id6444147829",
      github: null,
    },
    image: require('./sonnen.png'),
    featured: true,
  },
  {
    id: "project-2",
    title: "CircleIt",
    description: "A generational platform for sending messages, gifts, and memories to loved ones in the future.",
    highlights: [
      "Developed and maintained key features in the React Native codebase for real-time messaging, multimedia sharing, and notifications",
      "Used Firebase for authentication, push notifications, and cloud messaging",
      "Implemented back-end services in Node.js and ensured secure, scalable API interactions",
    ],
    tags: ["React Native", "TypeScript", "Firebase", "Node.js"],
    category: "mobile",
    links: {
      live: "https://apps.apple.com/us/app/circleit/id1329263554",
    },
    image: require('./circleit.webp'),
    featured: false,
  },
  {
    id: "project-3",
    title: "LetsRead",
    description: "location-based Book sharing app developed at York Stream Technologies.",
    highlights: [
      "Integrated Apple HealthKit and Google Fit APIs",
      "Achieved 60fps animations with Reanimated 3",
      "Offline-first architecture with background sync",
    ],
    tags: ["React Native", "Expo", "Reanimated", "SQLite"],
    category: "mobile",
    links: {
      live: "https://healthtrack.app",
      github: null,
    },
    featured: false,
  },
  // {
  //   id: "project-4",
  //   title: "react-native-smooth-charts",
  //   description: "High-performance charting library for React Native",
  //   highlights: [
  //     "1.2k GitHub stars, 50k+ weekly downloads",
  //     "Native-level performance with Skia rendering",
  //     "Comprehensive gesture support and accessibility",
  //   ],
  //   tags: ["React Native", "Skia", "TypeScript", "OSS"],
  //   category: "oss",
  //   links: {
  //     live: null,
  //     github: "https://github.com/alexchen/rn-smooth-charts",
  //   },
  //   featured: false,
  // },
  // {
  //   id: "project-5",
  //   title: "Taskly",
  //   description: "Minimalist task management PWA",
  //   highlights: [
  //     "Perfect Lighthouse scores (100/100 across all metrics)",
  //     "Offline-capable with service worker caching",
  //     "Keyboard-first navigation design",
  //   ],
  //   tags: ["Next.js", "PWA", "IndexedDB", "Tailwind"],
  //   category: "web",
  //   links: {
  //     live: "https://taskly.dev",
  //     github: "https://github.com/alexchen/taskly",
  //   },
  //   featured: false,
  // },
];

export const experience = [
  {
    company: "TechBank AG",
    role: "Senior Mobile Engineer",
    dates: "2022 – Present",
    bullets: [
      "Lead mobile team of 5 engineers shipping features to 2M+ users",
      "Reduced CI/CD pipeline time from 45min to 12min through parallelization",
      "Established testing culture: 85% coverage, E2E tests in CI",
    ],
    tags: ["React Native", "TypeScript", "CI/CD", "Leadership"],
  },
  {
    company: "StartupXYZ",
    role: "Frontend Engineer",
    dates: "2020 – 2022",
    bullets: [
      "Built core product from 0 to 1, achieving product-market fit",
      "Implemented design system used across web and mobile platforms",
      "Collaborated directly with designers and PMs on UX decisions",
    ],
    tags: ["React", "React Native", "Design Systems"],
  },
  {
    company: "Agency Digital",
    role: "Junior Developer",
    dates: "2018 – 2020",
    bullets: [
      "Delivered 15+ client projects across various industries",
      "Transitioned team from JavaScript to TypeScript",
    ],
    tags: ["React", "TypeScript", "Node.js"],
  },
];

export const skills = {
  core: [
    "React / React Native",
    "TypeScript",
    "Next.js",
    "JavaScript (ES6+)",
    "Tailwind CSS",
  ],
  engineering: [
    "Testing (Jest, Detox, Cypress)",
    "CI/CD (GitHub Actions, Fastlane)",
    "Performance Optimization",
    "Observability (Sentry, DataDog)",
    "Git / Code Review",
  ],
  product: [
    "UX Collaboration",
    "Analytics (Amplitude, Mixpanel)",
    "A/B Testing",
    "Agile / Scrum",
    "Technical Documentation",
  ],
};

export const about = {
  paragraphs: [
    "I'm a frontend engineer who loves building products people actually enjoy using. Most of my work lives in the mobile space—React Native apps that feel native, perform smoothly, and handle edge cases gracefully.",
    "I care about the craft: clean architecture, thorough testing, and shipping with confidence. I enjoy working closely with designers and PMs to find the right balance between polish and pragmatism.",
    "Looking for a senior IC or tech lead role in a product-focused team where quality and user experience are priorities, not afterthoughts.",
  ],
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
