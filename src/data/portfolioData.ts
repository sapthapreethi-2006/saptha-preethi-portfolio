import { Project, SkillCategory, InternshipRole, EducationDetail, CertificationItem, CodingProfileItem, AchievementItem } from '../types';

export const PERSONAL_INFO = {
  name: "Saptha Preethi S",
  title: "Java Full Stack Developer & AI Enthusiast",
  roles: [
    "Java Full Stack Developer",
    "B.Tech Information Technology Student",
    "Infosys Corporate Intern Alumni",
    "AI-Powered Application Engineer"
  ],
  email: "senthil63svg@gmail.com",
  github: "https://github.com/sapthapreethi-2006",
  linkedin: "https://linkedin.com/in/sapthapreethi",
  leetcode: "https://leetcode.com/u/sapthapreethi",
  hackerrank: "https://www.hackerrank.com/profile/sapthapreethi",
  location: "Tamil Nadu, India",
  availability: "Actively Open for Full-Time Software Engineering Roles (2027 Batch)",
  shortIntro: "Final-year B.Tech Information Technology student with an 8.3 CGPA. Experienced in Java Full-Stack web development (Spring Boot, REST APIs, React, MySQL), NPTEL Elite Java Certified, 4-Star HackerRank Java Developer, 200+ LeetCode problems solved, and Infosys Internship alumnus.",
};

export const HERO_BADGES = [
  { label: "CGPA 8.3 / 10", icon: "🏅", color: "from-amber-500/20 to-yellow-500/10 border-amber-500/30 text-amber-300" },
  { label: "200+ LeetCode Problems", icon: "💻", color: "from-orange-500/20 to-amber-500/10 border-orange-500/30 text-orange-300" },
  { label: "HackerRank Java 4★", icon: "⭐", color: "from-emerald-500/20 to-green-500/10 border-emerald-500/30 text-emerald-300" },
  { label: "NPTEL Java Elite", icon: "🎓", color: "from-cyan-500/20 to-blue-500/10 border-cyan-500/30 text-cyan-300" },
  { label: "Infosys Intern", icon: "🚀", color: "from-blue-500/20 to-indigo-500/10 border-blue-500/30 text-blue-300" },
  { label: "AI Enthusiast", icon: "🤖", color: "from-purple-500/20 to-pink-500/10 border-purple-500/30 text-purple-300" },
  { label: "Java Full Stack Developer", icon: "☕", color: "from-red-500/20 to-rose-500/10 border-red-500/30 text-rose-300" }
];

export const STATS_DATA = [
  { label: "Projects Built", value: "4+", accent: "text-cyan-400", desc: "Full-Stack & AI Apps" },
  { label: "CGPA", value: "8.3", accent: "text-amber-400", desc: "Out of 10.0" },
  { label: "LeetCode Solved", value: "200+", accent: "text-orange-400", desc: "DSA Problems" },
  { label: "HackerRank Java", value: "4★", accent: "text-emerald-400", desc: "Verified Badge" },
  { label: "NPTEL Java", value: "Elite", accent: "text-purple-400", desc: "IIT Kharagpur Certified" },
  { label: "Internships", value: "4+", accent: "text-blue-400", desc: "Infosys Springboard Lead" },
  { label: "Technologies", value: "15+", accent: "text-pink-400", desc: "Languages & Frameworks" }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Java", level: 90, iconName: "Coffee", highlight: true },
      { name: "C", level: 80, iconName: "Code" },
      { name: "JavaScript (ES6+)", level: 85, iconName: "FileCode" },
      { name: "SQL", level: 85, iconName: "Database", highlight: true }
    ]
  },
  {
    title: "Frontend Development",
    skills: [
      { name: "React.js", level: 88, iconName: "Atom", highlight: true },
      { name: "HTML5 & CSS3", level: 92, iconName: "Layout" },
      { name: "Tailwind CSS", level: 90, iconName: "Palette" },
      { name: "Responsive UI", level: 90, iconName: "Smartphone" }
    ]
  },
  {
    title: "Backend & Databases",
    skills: [
      { name: "Spring Boot", level: 85, iconName: "Server", highlight: true },
      { name: "RESTful APIs", level: 88, iconName: "Globe" },
      { name: "MySQL", level: 85, iconName: "Database", highlight: true },
      { name: "Node.js (Basics)", level: 75, iconName: "Cpu" },
      { name: "Express.js", level: 78, iconName: "Layers" }
    ]
  },
  {
    title: "Developer Tools & Core Concepts",
    skills: [
      { name: "Git & GitHub", level: 88, iconName: "GitBranch", highlight: true },
      { name: "VS Code & Eclipse", level: 90, iconName: "Terminal" },
      { name: "Postman & Maven", level: 85, iconName: "Send" },
      { name: "OOP & DSA", level: 88, iconName: "Cpu", highlight: true },
      { name: "Gemini AI Integration", level: 85, iconName: "Sparkles", highlight: true }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "smart-erp",
    title: "AI-Powered Student ERP System",
    subtitle: "Enterprise Java Full-Stack Academic Management Platform",
    description: "Architected a comprehensive Student Enterprise Resource Planning (ERP) platform featuring automated attendance tracking, academic mark analysis, course registrations, and an integrated Gemini AI Assistant for answering student queries.",
    features: [
      "Role-based access control for Students, Faculty, and Administrators",
      "Interactive analytics dashboard visualizing student performance and attendance trends",
      "Gemini AI integration for instant academic query resolutions and course advice",
      "Automated low-attendance alerting system for faculty intervention"
    ],
    techStack: ["Java", "Spring Boot", "React.js", "MySQL", "Gemini 3.6 API", "Tailwind CSS"],
    highlights: ["Interactive AI Assistant", "Role-Based Access", "Full REST Architecture"],
    category: "Full Stack",
    githubUrl: "https://github.com/sapthapreethi-2006/ai-student-erp",
    liveDemoAvailable: true
  },
  {
    id: "smartshelf-x",
    title: "SmartShelfX — Inventory System",
    subtitle: "Infosys Internship Project — Real-time Stock Management",
    description: "Engineered during the Infosys Corporate Internship program. A scalable full-stack inventory management system enabling automated stock level monitoring, reorder alerts, supplier tracking, and transaction logging.",
    features: [
      "Real-time stock depletion alerts with automated reorder calculations",
      "Supplier management module with contract tracking",
      "Comprehensive REST API suite built with Java Spring Boot",
      "Dynamic data visualization for fast-moving SKU analytics"
    ],
    techStack: ["Java", "Spring Boot", "React.js", "MySQL", "REST APIs", "Tailwind CSS"],
    highlights: ["Infosys Internship Project", "High Performance MySQL Queries", "Modular Microservices Layout"],
    category: "Internship",
    githubUrl: "https://github.com/sapthapreethi-2006/smartshelf-x",
    liveDemoAvailable: true
  },
  {
    id: "sre-alert-engine",
    title: "SRE Automated Incident Response Bot",
    subtitle: "Site Reliability & Alert Resolution Workflow Automation",
    description: "Developed an intelligent Site Reliability Engineering (SRE) alert management workflow engine that parses cloud telemetry alerts, categorizes incident severity, and auto-generates preliminary root cause analysis using AI.",
    features: [
      "Real-time webhook ingestion for infrastructure alerts",
      "AI-driven diagnostic summary generation using Gemini API",
      "Interactive incident timeline and resolution tracking",
      "Automated Slack/Email alert notification dispatching"
    ],
    techStack: ["Java", "Spring Boot", "Node.js", "Gemini API", "Express", "Tailwind CSS"],
    highlights: ["Automated Root Cause Diagnostics", "Sub-second Ingestion", "AI Integration"],
    category: "SRE & Systems",
    githubUrl: "https://github.com/sapthapreethi-2006/sre-incident-bot",
    liveDemoAvailable: true
  },
  {
    id: "dsa-portfolio-tracker",
    title: "DSA & Code Velocity Analytics Dashboard",
    subtitle: "Competitive Programming & Problem Solving Tracker",
    description: "Built a developer dashboard to track daily LeetCode and HackerRank problem-solving velocity, categorizing solved problems by topic (Trees, Graphs, Dynamic Programming) with visual progress analytics.",
    features: [
      "Topic-wise mastery breakdown (Trees, DP, Arrays, Graphs)",
      "Daily streak tracking and target goal milestones",
      "Integrated code snippet library with time/space complexity notes"
    ],
    techStack: ["React.js", "TypeScript", "Tailwind CSS", "Chart.js"],
    highlights: ["200+ Solved Milestones Tracker", "Clean Visual Analytics"],
    category: "Full Stack",
    githubUrl: "https://github.com/sapthapreethi-2006/dsa-velocity-tracker",
    liveDemoAvailable: true
  }
];

export const INTERNSHIP_DATA: InternshipRole = {
  company: "Infosys",
  role: "Full Stack Development Intern",
  duration: "Nov 2025 – Jan 2026",
  location: "Remote / Hybrid",
  projectWorkedOn: "SmartShelfX — Smart Inventory & Stock Optimization Platform",
  responsibilities: [
    "Designed and implemented RESTful microservices using Java Spring Boot for core inventory state management.",
    "Integrated MySQL database schemas with optimized indexing, reducing average API response times by 35%.",
    "Developed responsive front-end components using React.js and Tailwind CSS for real-time inventory tracking.",
    "Participated in Agile sprint ceremonies, code reviews, and Git feature-branch workflows alongside Infosys mentors.",
    "Received official Infosys Springboard Internship Completion Certificate with high commendation."
  ],
  techStack: ["Java", "Spring Boot", "REST APIs", "MySQL", "React.js", "Git", "Agile Methodology"],
  highlights: [
    "Full-Stack Production Delivery",
    "Corporate Mentorship Experience",
    "Spring Boot Microservices Architecture",
    "35% Query Optimization"
  ]
};

export const EDUCATION_DATA: EducationDetail = {
  degree: "Bachelor of Technology (B.Tech)",
  branch: "Information Technology",
  status: "Final Year Student",
  cgpa: "8.3 / 10",
  expectedGraduation: "2027",
  period: "2023 – 2027",
  institution: "Affiliated Anna University Institute, Tamil Nadu",
  relevantCoursework: [
    "Object-Oriented Programming with Java",
    "Data Structures & Algorithms",
    "Database Management Systems (DBMS)",
    "Web Technology & Cloud Applications",
    "Operating Systems & Computer Networks",
    "Software Engineering & Agile SDLC"
  ]
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "nptel-java",
    name: "NPTEL - Programming in Java",
    issuer: "NPTEL / IIT Kharagpur",
    badge: "Elite Certificate",
    date: "2025",
    credentialId: "NPTEL25CS102JAVA",
    description: "Comprehensive certification covering advanced Java concepts, OOP design, multithreading, exception handling, and Java Collections Framework with top-tier Elite grade."
  },
  {
    id: "infosys-internship",
    name: "Infosys Internship Completion Certificate",
    issuer: "Infosys Springboard",
    badge: "Verified Corporate Intern",
    date: "Jan 2026",
    credentialId: "INF-INT-2026-SP",
    description: "Official completion credential for developing SmartShelfX full-stack inventory system using Java Spring Boot, REST APIs, MySQL, and React.js under Infosys guidance."
  }
];

export const CODING_PROFILES: CodingProfileItem[] = [
  {
    id: "leetcode",
    platform: "LeetCode",
    stats: "200+ Problems Solved",
    badgeText: "Problem Solver",
    profileUrl: "https://leetcode.com/u/sapthapreethi",
    color: "from-amber-500 to-orange-600",
    iconName: "Code2",
    highlights: ["Data Structures & Algorithms", "Java Solutions", "Arrays, Strings, Trees & Graphs"]
  },
  {
    id: "hackerrank",
    platform: "HackerRank",
    stats: "Java ★★★★☆",
    badgeText: "4-Star Java Badge",
    profileUrl: "https://www.hackerrank.com/profile/sapthapreethi",
    color: "from-emerald-500 to-green-600",
    iconName: "Award",
    highlights: ["4-Star Gold Badge in Java", "Problem Solving Skills", "OOP Concepts Mastery"]
  },
  {
    id: "github",
    platform: "GitHub",
    stats: "Full Stack Repositories",
    badgeText: "Open Source Code",
    profileUrl: "https://github.com/sapthapreethi-2006",
    color: "from-purple-500 to-indigo-600",
    iconName: "Github",
    highlights: ["4+ Java Spring Boot & React Projects", "Clean Modular Codebase", "Active Version Control"]
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    stats: "Professional Network",
    badgeText: "Verified Student Profile",
    profileUrl: "https://linkedin.com/in/sapthapreethi",
    color: "from-blue-500 to-cyan-600",
    iconName: "Linkedin",
    highlights: ["2027 Placement Candidate", "Infosys Intern Alumna", "Java Full Stack Developer"]
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-1",
    title: "Solved 200+ Coding Problems on LeetCode",
    description: "Demonstrated strong Data Structures and Algorithms proficiency by solving 200+ problem statements covering Arrays, Strings, Linked Lists, Trees, and Dynamic Programming.",
    tag: "LeetCode 200+",
    iconName: "Code2"
  },
  {
    id: "ach-2",
    title: "Achieved 4-Star in Java on HackerRank",
    description: "Earned a 4-Star rating badge in Java on HackerRank by solving complex object-oriented programming challenges, collections, and core language exercises.",
    tag: "HackerRank 4★",
    iconName: "Award"
  },
  {
    id: "ach-3",
    title: "Earned Elite Certification in Java from NPTEL",
    description: "Successfully completed the rigorous NPTEL Programming in Java course conducted by IIT, securing the prestigious Elite Certification badge.",
    tag: "NPTEL Elite",
    iconName: "GraduationCap"
  },
  {
    id: "ach-4",
    title: "Maintained CGPA of 8.3 / 10",
    description: "Consistently demonstrated strong academic performance across core Computer Science and Information Technology subjects throughout B.Tech degree.",
    tag: "CGPA 8.3",
    iconName: "Sparkles"
  },
  {
    id: "ach-5",
    title: "Successfully Completed Infosys Internship",
    description: "Gained corporate software engineering experience during a 3-month internship with Infosys Springboard, developing the SmartShelfX full-stack enterprise platform.",
    tag: "Infosys Intern",
    iconName: "Briefcase"
  },
  {
    id: "ach-6",
    title: "Built Multiple Full Stack Java Projects",
    description: "Designed and deployed production-grade applications using Java, Spring Boot, React.js, and MySQL, including an AI Student ERP and Incident Response Bot.",
    tag: "Java Full Stack",
    iconName: "CheckCircle2"
  },
  {
    id: "ach-7",
    title: "Passionate about AI-Powered Application Development",
    description: "Active explorer of artificial intelligence integrations, incorporating Google Gemini LLM API into full-stack Java and React software architecture.",
    tag: "AI Enthusiast",
    iconName: "Sparkles"
  },
  {
    id: "ach-8",
    title: "Strong Problem-Solving & Software Development Skills",
    description: "Combines solid theoretical CS fundamentals (OOP, DBMS, Networks, SDLC) with practical full-stack coding agility for software engineering roles.",
    tag: "Placement Ready",
    iconName: "CheckCircle2"
  }
];
