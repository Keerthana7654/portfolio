// All portfolio content lives here, so text can be edited without touching components.
const base = import.meta.env.BASE_URL;
export const asset = (p) => `${base}assets/${p}`;
 
export const profile = {
  name: "Keerthana R.",
  first: "Keerthana",
  role: "Java Full Stack Developer",
  email: "keerthi9643@gmail.com",
  location: "Bengaluru, Karnataka, India",
  resume: asset("Keerthana_R_Resume.pdf"),
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/keerthana-r08" },
    { label: "GitHub", href: "https://github.com/Keerthana7654" },
    { label: "LeetCode", href: "https://leetcode.com/u/keerthi9643/" },
    { label: "Instagram", href: "https://www.instagram.com/ll__keerthana__ll" },
  ],
};
 
export const heroStats = [
  { v: 8.92, d: 2, suf: "", label: "BCA CGPA, Bangalore University", cls: "s1" },
  { v: 3, d: 0, suf: "", label: "Full-stack apps designed, built and deployed", cls: "s2" },
  { v: 4, d: 0, suf: " mo", label: "Java Full Stack internship at Nex Fusion Technologies", cls: "s3" },
  { v: 31, d: 0, suf: "/31", label: "Bank-domain tests passing in PhishGuard", cls: "s4" },
];
 
export const projects = [
  {
    id: "phishguard", kind: "Personal project", name: "PhishGuard", area: "Security · Full stack", date: "Nov 2026",
    img: asset("phishguard.webp"),
    tag: "One verdict, whichever door you knock on.",
    desc: "Phishing link analyzer serving a Chrome extension, an Android app and a React dashboard through one Spring Boot endpoint.",
    result: "A single Spring Boot REST endpoint gives identical phishing verdicts to a Chrome extension (MV3), an Android app and a React dashboard.",
    points: [
      "Matching scores on 49 test URLs across all 3 clients.",
      "31/31 bank-domain tests across 19 banks, and SSRF blocked with typosquat matching and server-side redirect resolution.",
      "BCrypt-hashed OTP reset flow with 40 passing checks for expiry, 5-attempt lockout and resend cooldown.",
    ],
    tech: "Java · Spring Boot · Spring Security · JWT · MySQL · React.js · Chrome Extension · Android · Docker",
    demo: "https://phish-guard-link.netlify.app/",
  },
  {
    id: "taskflow", kind: "Personal project", name: "TaskFlow", area: "Full stack · DevOps", date: "Mar 2026",
    img: asset("taskflow.webp"),
    tag: "Every push tested, every route guarded.",
    desc: "Task management platform with JWT-secured Auth, Task and Admin services, shipped through GitHub Actions and Docker Compose.",
    result: "JWT-secured Auth, Task and Admin services, validated by a GitHub Actions pipeline and deployed with Docker Compose.",
    points: [
      "24 JUnit tests run on every push, with Flyway-managed schema migrations.",
      "Fixed recurring pipeline failures (Flyway checksums, Spring Security 401/403s, stale Mockito mocks) with zero repeats.",
      "JWT, BCrypt and RBAC across all services, with zero unauthorized-access defects.",
    ],
    tech: "Java · Spring Boot · Spring Security · JWT · MySQL · Flyway · Hibernate/JPA · React.js · Docker · GitHub Actions",
    demo: "https://task-flow08.netlify.app/",
  },
  {
    id: "moodplay", kind: "Personal project", name: "MoodPlay", area: "AI · Real-time UI", date: "Nov 2025",
    img: asset("moodplay.webp"),
    tag: "An interface that reads the room.",
    desc: "Emotion-adaptive React interface driven by face-api.js, backed by Spring Boot REST APIs and WebSockets.",
    result: "A React.js interface that adapts to your mood using face-api.js (TensorFlow.js) detection, with Spring Boot logging sessions and events.",
    points: [
      "About 40% fewer false-positive emotion classifications than baseline face-api.js, by tuning confidence thresholds and smoothing.",
      "Sub-300ms detection latency end to end.",
      "Sessions secured with JWT and Spring Security, with real-time updates over WebSocket (STOMP).",
    ],
    tech: "React.js · JavaScript · face-api.js · TensorFlow.js · Spring Boot · REST · WebSocket (STOMP) · JWT",
    demo: "https://keerthana7654.github.io/emotion-adaptive-ui/",
    src: "https://github.com/Keerthana7654/AI-Emotion-Adaptive-UI-Dynamic-Frontend-that-changes-based-on-user-mood-",
  },
  {
    id: "nexfusion", kind: "Java Full Stack Developer Intern", name: "Nex Fusion Technologies", img: null,
    desc: "4-month internship in a 3-member Agile team: 10 Spring Boot REST endpoints, Spring Security RBAC for 3 roles, 12+ JUnit/Mockito tests and 4 React.js screens.",
    demo: "#journey",
  },
];
 
export const skills = [
  ["Java", "n", 44], ["SQL", "n", 34], ["JavaScript", "n", 40], ["MySQL", "n", 40], ["HTML5", "n", 32], ["CSS3", "n", 32], ["Android (Java)", "n", 40], ["JSON", "n", 30],
  ["Spring Boot", "b", 48], ["Spring Security", "b", 44], ["React.js", "b", 44], ["Hibernate / JPA", "b", 42], ["JWT", "b", 34], ["Docker", "b", 38], ["Git", "b", 32], ["GitHub Actions", "b", 42], ["JUnit", "b", 34], ["Mockito", "b", 36], ["Maven", "b", 32], ["Flyway", "b", 34], ["GCP", "b", 30], ["face-api.js", "b", 38],
  ["REST APIs", "g", 40], ["RBAC", "g", 30], ["DSA", "g", 30], ["OOP", "g", 28], ["Agile / Scrum", "g", 40], ["CI/CD", "g", 32], ["API Security", "g", 40], ["Query Optimization", "g", 46], ["Linux", "g", 30], ["WebSocket", "g", 36],
];
 
export const achievements = [
  { v: "31", sup: "/31", c: "bank-domain tests passing", s: "PhishGuard · 19 banks" },
  { v: "49", sup: "", c: "test URLs with identical verdicts on 3 clients", s: "PhishGuard · Spring Boot" },
  { v: "40", sup: "", c: "OTP security checks passing", s: "PhishGuard · BCrypt reset flow" },
  { v: "24", sup: "", c: "JUnit tests on every push", s: "TaskFlow · GitHub Actions" },
  { v: "40", sup: "%", c: "fewer false-positive emotion reads", s: "MoodPlay · face-api.js" },
  { v: "300", sup: "ms", c: "or less detection latency, end to end", s: "MoodPlay · WebSocket" },
];
 
const skillsProfile = "https://www.skills.google/public_profiles/a75e9a2a-ca91-4a1a-9ee4-995094e77ac0";
 
export const certs = [
  { t: "Google Cloud Skill Badges ×4", s: "GDG Google Cloud Learn With Communities 2026 · UVCE", href: skillsProfile },
  { t: "Oracle Java Foundations & Learning Explorer", s: "Oracle badges" },
  { t: "LeetCode 50 Days", s: "Solved problems on 50+ days · 2026" },
  { t: "AI Quiz Off 2026", s: "Certificate of achievement · Rank 11" },
  { t: "DSA in Java · Elite Quiz Series", s: "Scored 90% · Aug 2026" },
  { t: "HackDavengers 1.0", s: "8-hour online hackathon · Devengers × Unstop" },
  { t: "Executive Committee Head, Academics", s: "Cohort of 40+ students · 2023–24" },
  { t: "Full Stack Java Development", s: "JSpiders · Jan 2023 – Jan 2024" },
  { t: "Runner-up, Crackathon", s: "Inter-college technical competition, Surana College" },
];
 
/** The certificate wall: images live in public/assets/certs/. */
export const certWall = [
  { img: "google-agent-skills.webp", t: "Use Agent Skills with Multi-Agent Systems", k: "Google Cloud · Skill badge", href: skillsProfile },
  { img: "google-iam.webp", t: "Configure Service Accounts and IAM Roles", k: "Google Cloud · Skill badge", href: skillsProfile },
  { img: "google-data.webp", t: "Store, Process, and Manage Data on Google Cloud", k: "Google Cloud · Skill badge", href: skillsProfile },
  { img: "google-website.webp", t: "Build a Website on Google Cloud", k: "Google Cloud · Skill badge", href: skillsProfile },
  { img: "oracle-java-foundations.webp", t: "Java Foundations", k: "Oracle · Badge", dark: true },
  { img: "oracle-learning-explorer.webp", t: "Learning Explorer", k: "Oracle · Badge", dark: true },
  { img: "leetcode-50.webp", t: "50 Days Badge 2026", k: "LeetCode", tall: true },
  { img: "ai-quiz-off.webp", t: "AI Quiz Off 2026 · Rank 11", k: "Certificate of achievement" },
  { img: "elite-quiz-dsa.webp", t: "DSA in Java · Scored 90%", k: "Elite Quiz Series · Aug 2026" },
  { img: "hackdavengers.webp", t: "HackDavengers 1.0", k: "Devengers × Unstop" },
  { img: "exec-head.webp", t: "Executive Committee Head, Academics", k: "Vasavi Jnana Peetha · 2023–24" },
];
 
export const timeline = [
  { when: "Jan 2022 – Nov 2024", t: "BCA", s: "Vasavi Jnana Peetha First Grade College · CGPA 8.92" },
  { when: "Jan 2023 – Jan 2024", t: "Full Stack Java", s: "JSpiders certification" },
  { when: "Jan 2025 – Nov 2026", t: "MCA", s: "G.T. College, Bangalore University · CGPA 8.04" },
  { when: "Jun – Sep 2026", t: "Internship", s: "Java Full Stack Developer Intern, Nex Fusion Technologies" },
  { when: "Now", t: "Open to roles", s: "Software Engineer · Java Full Stack Developer", now: true },
];
 
export const job = {
  role: "Java Full Stack Developer Intern",
  company: "Nex Fusion Technologies",
  when: "Jun 2026 – Sep 2026",
  team: "4 months · 3-member Agile team",
  points: [
    "Built the backend of a Customer Support & Ticket Management platform: 10 REST API endpoints covering tickets, assignment, status and comments, with JSON validation, as clean, documented Spring Boot services.",
    "Secured three user roles (Admin, Agent, Customer) by implementing Spring Security RBAC with Hibernate/JPA: 5 protected auth endpoints across 6 MySQL tables.",
    "Wrote 12+ passing JUnit/Mockito tests and integrated 4 React.js screens with the REST APIs via JavaScript (AJAX/Fetch).",
  ],
  nums: [["10", "REST endpoints"], ["3", "Secured roles"], ["12+", "JUnit tests"], ["4", "React screens"]],
};
