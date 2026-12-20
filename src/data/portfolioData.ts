export interface SkillCategory {
  id: string;
  label: string;
  title: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  type: string;
  certificateUrl: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  period: string;
  category: string;
  summary: string;
  stack: string[];
  highlights: string[];
  githubUrl: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  boardOrUniversity?: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  badge: string;
}

export const PORTFOLIO_ASSETS = {
  resumePdf: "/assets/Saran_R_Resume.pdf",
  heroVideo: "/assets/hero-right.mp4",
  heroVideoOptMp4: "/assets/hero-right-opt.mp4",
  heroVideoOptWebm: "/assets/hero-right-opt.webm",
  heroPoster: "/assets/hero-poster.webp",
  aboutVideo: "/assets/about-left.mp4",
  aboutVideoOptMp4: "/assets/about-left-opt.mp4",
  aboutVideoOptWebm: "/assets/about-left-opt.webm",
  aboutPoster: "/assets/about-poster.webp",
} as const;

export const PROFILE = {
  name: "Saran R",
  roleTitle: "Software Engineer",
  subtitle: "B.Sc. Computer Science Graduate · Java Full Stack Trainee at QSpiders",
  heroIntro:
    "B.Sc. Computer Science graduate with a strong foundation in programming, software development, and problem-solving. Currently pursuing Java Full Stack Development training at QSpiders and seeking an entry-level Software Engineer role.",
  summary:
    "B.Sc. Computer Science graduate with a strong foundation in programming, software development, and problem-solving. Currently pursuing Java Full Stack Development training at QSpiders, gaining practical experience in programming and database management. Seeking an entry-level Software Engineer role to apply my technical knowledge, contribute to development projects, and grow professionally.",
  aboutParagraphs: [
    "B.Sc. Computer Science graduate with a strong foundation in programming, software development, and problem-solving. Currently pursuing Java Full Stack Development training at QSpiders, with knowledge of programming and database management. Seeking a Software Engineer role to apply my technical skills and contribute to software development.",
    "Completed B.Sc. Computer Science at Kongu Arts and Science College (Autonomous), Erode, under Bharathiar University (2022–2025), with a CGPA of 7.99. Received the Best Outgoing Student Award in 2025.",
    "Gained programming and workplace experience through a Java Programming Internship at VaultofCodes and Graduate Trainee experience at Sakthi Auto Components Ltd. (SACL), alongside academic and IoT software projects.",
  ],
  contact: {
    phone: "+91 9362691406",
    email: "vetrisaran47@gmail.com",
    linkedinLabel: "linkedin.com/in/saran36547",
    linkedinUrl: "https://www.linkedin.com/in/saran36547",
    githubLabel: "github.com/Vetrisaran",
    githubUrl: "https://github.com/Vetrisaran",
  },
} as const;

export const NAV_SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "training", label: "Training" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Awards" },
  { id: "contact", label: "Contact" },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "java",
    label: "Java and OOP",
    title: "Java and OOP",
    description: "Core Java constructs, collections, and exception handling.",
    items: [
      "Encapsulation",
      "Inheritance",
      "Polymorphism",
      "Abstraction",
      "Arrays",
      "Strings",
      "Collections Framework",
      "Exception Handling",
    ],
  },
  {
    id: "sql",
    label: "SQL and Database Management",
    title: "SQL and Database Management",
    description: "Oracle SQL and MySQL querying, aggregations, and window functions.",
    items: [
      "Oracle SQL",
      "MySQL",
      "CRUD Operations",
      "Aggregate Functions",
      "Window Functions",
    ],
  },
  {
    id: "jdbc",
    label: "Frameworks & Connectivity",
    title: "Frameworks & Connectivity",
    description: "Java web frameworks, ORM persistence, and database connectivity.",
    items: [
      "Spring Boot",
      "Servlets",
      "JDBC",
      "Hibernate",
    ],
  },
  {
    id: "web",
    label: "Web Technologies",
    title: "Web Technologies",
    description: "Front-end markup, styling, and client-side scripting.",
    items: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "tools",
    label: "Tools",
    title: "Tools",
    description: "Database tools, IDEs, embedded IDE, and version control.",
    items: [
      "MySQL Workbench",
      "SQL Plus",
      "Eclipse IDE",
      "Arduino IDE",
      "Git",
      "GitHub",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "sacl",
    role: "Graduate Trainee",
    organization: "Sakthi Auto Components Ltd. (SACL)",
    location: "Tiruppur",
    period: "May 2025 – February 2026",
    type: "Trainee Experience",
    certificateUrl:
      "https://drive.google.com/drive/folders/1_RW2UY94R9wDFtAp9EB08iAQKxYD9AxO?usp=drive_link",
    highlights: [
      "Gained experience in quality inspection and verification activities within an automotive manufacturing environment.",
      "Developed practical knowledge of manufacturing operations, product quality standards, inspection procedures, quality control processes and workplace coordination.",
    ],
    tags: ["Quality Inspection", "Verification", "Quality Control", "Workplace Coordination"],
  },
  {
    id: "vaultofcodes",
    role: "Java Programming Intern",
    organization: "VaultofCodes",
    period: "November 2025 – December 2025",
    type: "Internship",
    certificateUrl:
      "https://drive.google.com/drive/folders/11TRktDrYk_TaFtt73syjLvbU7S75eaNv?usp=drive_link",
    highlights: [
      "Built and debugged Java programs using Eclipse IDE, applying Object-Oriented Programming (OOP) concepts and problem-solving skills.",
      "Strengthened practical knowledge of Core Java through hands-on programming tasks and coding exercises.",
    ],
    tags: ["Core Java", "OOP", "Eclipse IDE", "Debugging"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "smart-trolley",
    title: "Smart Trolley with Automated Billing System using IoT",
    period: "Mar – 2025",
    category: "Key Project · IoT",
    summary:
      "Automated retail billing system using IoT and RFID to identify products, retrieve prices, and automate billing, reducing manual effort and checkout time.",
    stack: ["Arduino IDE", "Embedded C", "C++"],
    highlights: [
      "Developed an automated retail billing system using IoT and RFID to identify products, retrieve prices, and automate billing, reducing manual effort and checkout time.",
      "Integrated Arduino, RFID, and LCD to retrieve product details, display scanned items, and calculate the total bill.",
      "Implemented product addition/removal and dynamic bill updates, reducing manual effort, checkout time, and billing errors.",
    ],
    githubUrl: "https://github.com/Vetrisaran",
  },
  {
    id: "student-collaboration",
    title: "Skill-Based Student Collaboration System",
    period: "Sep – 2026",
    category: "Key Project · Web Application",
    summary:
      "Web application that helps college students find teammates for academic projects based on their skills and interests.",
    stack: ["Java", "JDBC", "Servlets", "MySQL", "Web Technologies", "Apache Maven"],
    highlights: [
      "Developed a web application that helps college students find teammates for academic projects based on their skills and interests.",
      "Created student registration and login features to allow students to access the application.",
      "Provided options to search for other students based on their technical skills and project interests.",
      "Added a collaboration request feature that allows students to send requests and accept or reject requests from others.",
      "Used MySQL to store student details, login information, and collaboration request records.",
    ],
    githubUrl: "https://github.com/Vetrisaran",
  },
];

export const TECHNICAL_TRAINING = {
  program: "Java Full Stack Development Training",
  institute: "QSpiders / JSpiders",
  period: "2026 – Present",
  classification: "Technical Training (Non-Employment)",
  description:
    "Pursuing Java Full Stack Development training covering Core Java, OOP, SQL, MySQL, JDBC, HTML, CSS, JavaScript, and Spring Boot. Gaining practical programming and database knowledge while strengthening technical and problem-solving skills.",
} as const;

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: "bsc-cs",
    degree: "B.Sc Computer Science (Bachelor of Science, Computer Science)",
    institution: "Kongu Arts and Science College (Autonomous), Erode, TN",
    boardOrUniversity: "Bharathiar University",
    period: "2022 – 2025",
    scoreLabel: "CGPA",
    scoreValue: "7.99",
  },
  {
    id: "hsc",
    degree: "HSC (12th Grade), State Board",
    institution: "SPB Matric Higher Secondary School, TN",
    period: "2021 – 2022",
    scoreLabel: "Percentage",
    scoreValue: "84.2%",
  },
  {
    id: "sslc",
    degree: "SSLC (10th Grade), State Board",
    institution: "SPB Matric Higher Secondary School, TN",
    period: "2019 – 2020",
    scoreLabel: "Percentage",
    scoreValue: "90%",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "best-outgoing",
    title: "Best Outgoing Student Award",
    issuer: "Computer Science Department",
    year: "2025",
    badge: "Academic Award",
    description:
      "Best Outgoing Student Award of the Computer Science Department.",
  },
  {
    id: "vedic-math",
    title: "Vedic Mathematics Certification",
    issuer: "Course Certification",
    year: "2023",
    badge: "Certification",
    description:
      "Successfully completed a course in Vedic Mathematics and received certification.",
  },
  {
    id: "powerlifting",
    title: "State-Level Powerlifting Gold and Bronze Medals",
    issuer: "Tamil Nadu Powerlifting Association (TNPA)",
    year: "2023",
    badge: "Gold & Bronze Medals",
    description:
      "Achieved Gold and Bronze Medals at the State Level in Sub-Junior and Junior Powerlifting Categories.",
  },
];
