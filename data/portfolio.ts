// All site content lives here. Components only render it.
// Text wrapped in **double stars** is shown highlighted.

export type Experience = {
  tab: string;
  role: string;
  company: string;
  date: string;
  points: string[];
  tags?: string[];
};

export type ProjectLink = { label: string; url: string };

export type Project = {
  title: string;
  desc: string;
  tags: string[];
  github?: string;
  live?: string;
  links?: ProjectLink[];
};

export type FeaturedProject = Project & {
  kicker: string;
  emoji: string;
  bg: string;
  image?: string;
};

export type DesignPiece = { title: string; tag?: string; image?: string };

export type LearningItem = { when: string; title: string; where: string; notes?: string[] };

export type Certification = {
  name: string;
  issuer: string;
  badge: string;
  date?: string;
  credentialId?: string;
  url?: string;
};

export const site = {
  name: "Sasini Namodya",
  logo: "sasini",
  title: "Sasini Namodya — Software Engineer",
  description:
    "Sasini Namodya — full-stack developer and BSc Computing undergraduate from Galle, Sri Lanka.",
  themeColor: "#0d0b1e",
  badge: "Open to SE internships & associate roles",
  email: "sasininamodya@gmail.com",
  resume: "/assets/Sasini_Namodya_CV.pdf",
  socials: {
    github: "https://github.com/sasini02",
    linkedin: "https://www.linkedin.com/in/sasini-namodya/",
  },
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Design", href: "#design" },
    { label: "Contact", href: "#contact" },
  ],
};

export const hero = {
  hi: "hi,",
  name: "sasini",
  here: "here.",
  primary: "Say hi!",
  resume: "Resume",
};

export const heroSub =
  "Part developer, part bug hunter, part doodler. I'm a BSc Computing undergrad who spent a year at **Platform X Global** building full-stack web apps with React, Next.js and Node.js. I'm also an **ISTQB-certified tester**, so my code gets poked before yours does, and when I log off, I'm drawing in Adobe Illustrator.";

export const heroStack = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express",
  "MongoDB",
  "Supabase",
  "PostgreSQL",
  "Tailwind CSS",
  "Redux Toolkit",
  "Playwright",
  "Vitest",
  "PHP",
  "Git",
  "Adobe Illustrator",
];

export const about = {
  paragraphs: [
    "I'm the developer who builds the feature and then immediately tries to break it. I'll graduate with my **BSc (Hons) Computing** in 2027, and I've already spent a year in the real world as a full-stack intern at **Platform X Global**, building features, squashing front-end bugs and shipping with an Agile/Scrum team.",
    "Give me an idea and I'll take it all the way: **API, auth, UI, tests, deploy**. My go-to toolkit:",
  ],
  tech: [
    "JavaScript / TypeScript",
    "React & Next.js",
    "Node.js & REST APIs",
    "MongoDB & Supabase",
    "Playwright & Postman",
    "Git, GitHub & Agile/Scrum",
  ],
  outro:
    "And because I'm an **ISTQB-certified tester**, I don't stop at \"it works on my machine\". I'm looking for a team that cares about building things properly, and I'll bring the curiosity, the energy and the test cases.",
  photo: "/assets/sasini.jpg",
  initials: "SN",
};

export const experience: Experience[] = [
  {
    tab: "Platform X Global",
    role: "Full-Stack Developer Intern",
    company: "Platform X Global",
    date: "Sep 2025 – Sep 2026",
    points: [
      "Developed, tested, debugged and maintained 15+ software features using React, Node.js and modern full-stack technologies across the development lifecycle.",
      "Debugged and resolved 30+ front-end issues, improving application stability, performance and user experience.",
      "Worked in a cross-functional Agile/Scrum team, contributing in sprint planning, brainstorming sessions and daily stand-ups to deliver features on time.",
      "Deployed and maintained web application features on Netlify.",
      "Used Git and GitHub for version control, pull requests and code reviews, giving teammates clear feedback on code.",
    ],
    tags: ["React", "Node.js", "REST APIs", "Netlify", "Git", "Agile/Scrum"],
  },
];

export const featured: FeaturedProject[] = [
  {
    title: "Solar Pulse",
    kicker: "Featured · Self-learning",
    emoji: "☀️",
    bg: "linear-gradient(135deg,#1c1838 0%,#a3472f 70%,#ffb38a 120%)",
    image: "/assets/projects/solar-pulse.jpg",
    desc: "A full-stack app for managing and monitoring solar energy production, split into a React front end, an Express back end and a separate data API. It has sign-in with Clerk, Stripe payments, scheduled data jobs and charts of energy output.",
    tags: ["React", "Redux Toolkit", "Tailwind", "Express", "MongoDB", "TypeScript", "Clerk", "Stripe"],
    github: "https://github.com/sasini02/solar-pulse-fed-4-front-end",
    links: [
      { label: "Back end", url: "https://github.com/sasini02/solar-pulse-fed-4-back-end" },
      { label: "Data API", url: "https://github.com/sasini02/solar-pulse-fed-4-data-api" },
    ],
    live: "https://fed-4-front-end-saz.netlify.app/",
  },
  {
    title: "Glowjar",
    kicker: "Featured · Fun project",
    emoji: "🫙",
    bg: "linear-gradient(135deg,#2a2160 0%,#5b3fa0 55%,#f2b35b 120%)",
    image: "/assets/projects/glowjar.jpg",
    desc: "A just-for-fun side project with my team: a calm, anonymous diary of small wins ✨ Keep wins private or share them in a gentle feed, build a daily streak, check in on your mood, write letters to your future self, and get your own wins brought back to you on hard days, with a breathing exercise. Installable as an offline-ready PWA.",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind", "PWA", "Vitest"],
    github: "https://github.com/sasini02/GlowJar",
    live: "https://glow-jar-theta.vercel.app",
  },
];

export const projects: Project[] = [
  {
    title: "Soori Travels",
    desc: "A tour-booking website for exploring Sri Lanka, built as a team final project. Visitors browse packages like Wildlife Paradise and Cinnamon Wellness Retreat, sign up, manage a profile and go through a payment page.",
    tags: ["HTML", "SCSS", "JavaScript"],
    github: "https://github.com/sasini02/Soori-Travels---Final-Project",
  },
  {
    title: "Paws & Claws",
    desc: "A pet care website with a PHP back end. Pet owners can register, log in to a dashboard to book appointments and see past bookings, and reach the clinic through a contact form.",
    tags: ["PHP", "JavaScript", "SCSS", "HTML"],
    github: "https://github.com/sasini02/Paws-and-Claws",
  },
  {
    title: "HelmetDetect",
    desc: "Real-time helmet detection for road safety, built as a team project for the Digital Image Processing module at NIBM. We annotated images with LabelImg and trained a YOLOv5 model in Google Colab.",
    tags: ["YOLOv5", "Computer vision", "Google Colab"],
    // The original team repo (hers is a fork).
    github: "https://github.com/supunsathsara/HelmetDetect",
    links: [{ label: "Demo", url: "https://www.youtube.com/watch?v=xVo9erXTSBQ" }],
  },
];

export const certifications: Certification[] = [
  {
    name: "Certified Tester Foundation Level (CTFL)",
    issuer: "ISTQB",
    badge: "CTFL",
    date: "", // TODO (optional): year
    credentialId: "SL-CTFL-2505-6388",
    url: "", // TODO (optional): verify link
  },
  {
    name: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    badge: "API",
  },
  {
    name: "Introduction to Linux (LFS101)",
    issuer: "The Linux Foundation",
    badge: "LFS101",
    credentialId: "LF-al0efotnf9",
  },
  {
    name: "Database Foundations (DFO)",
    issuer: "Oracle Academy",
    badge: "DFO",
  },
  {
    name: "Introduction to Playwright",
    issuer: "Test Automation University",
    badge: "PW",
  },
  {
    name: "Advanced Playwright",
    issuer: "Test Automation University",
    badge: "PW+",
  },
  {
    name: "Web Element Locator Strategies",
    issuer: "Test Automation University",
    badge: "LOC",
  },
];

export const learning: LearningItem[] = [
  {
    when: "Expected graduation 2027",
    title: "BSc (Hons) Computing",
    where: "National Institute of Business Management (NIBM) · Galle, Sri Lanka",
    notes: ["Completed Higher National Diploma in Software Engineering", "Current GPA: 3.3"],
  },
  {
    when: "2020 (2021)",
    title: "G.C.E A/L Examination",
    where: "Sanghamiththa Balika Vidyalaya · Galle, Sri Lanka",
    notes: ["Mathematics Stream"],
  },
  {
    when: "2017",
    title: "G.C.E O/L Examination",
    where: "Sanghamiththa Balika Vidyalaya · Galle, Sri Lanka",
    notes: ["Results: 8 A passes and 1 B pass"],
  },
];

export const design = {
  intro:
    "When I'm not writing code, I'm in Adobe Illustrator making things just for fun. A few pieces I've made:",
  // TODO: export Illustrator pieces to public/assets/designs/ and fill in titles, tags and images
  pieces: [
    { title: "Design title", tag: "Illustration" },
    { title: "Design title", tag: "Logo" },
    { title: "Design title", tag: "Poster" },
    { title: "Design title", tag: "Illustration" },
    { title: "Design title", tag: "Icon set" },
    { title: "Design title", tag: "Typography" },
  ] as DesignPiece[],
  moreLink: "", // optional: Behance, Dribbble or Instagram
  moreLabel: "Explore more",
};

export const contact = {
  label: "/ what's next?",
  title: "Let's build something.",
  text: "I'm looking for a software engineering internship or associate role. Whether it's an opportunity, a question or just a hello, my inbox is open.",
  button: "Say hello ✦",
  footer: "Designed & built by Sasini Namodya",
};
