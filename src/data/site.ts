/** Name, contact details, navigation, education and experience. */
export const site = {
  name: 'Michelle Zuo',
  url: 'https://michellezuo.github.io',
  tagline: 'A collection of things I’ve made, explored, and captured.',
  description:
    'Michelle Zuo studies mathematics and computer science at Duke. Projects, research, photographs and things out of the oven.',
  email: 'michelle.zuo@duke.edu',
  github: 'https://github.com/michellezuo',
  linkedin: 'https://www.linkedin.com/in/michellezuo/',
  /** Replace the file at public/assets/resume.pdf to update it everywhere. */
  resume: 'assets/resume.pdf',
};

export const nav = [
  { label: 'Home', href: 'archive/' },
  { label: 'Projects', href: 'projects/' },
  { label: 'Research', href: 'research/' },
  { label: 'The Roll', href: 'the-roll/' },
  { label: 'From the Oven', href: 'from-the-oven/' },
  { label: 'About', href: 'about/' },
];

export const education = [
  {
    school: 'Duke University',
    place: 'Durham, NC',
    detail: 'Major in Mathematics and Computer Science',
    dates: 'Aug 2026 – May 2029 (expected)',
    notes: ['Coursework: Data Structures and Algorithms, Linear Algebra with Proofs, Advanced Problem Solving Seminar'],
  },
  {
    school: 'Thomas Jefferson High School for Science and Technology',
    place: 'Alexandria, VA',
    detail: 'Weighted GPA 4.589',
    dates: 'Aug 2023 – Jun 2026',
    notes: [
      'AIME Qualifier (4×), AP Scholar with Distinction',
      'Coursework: Artificial Intelligence 1 & 2, Research Statistics, Concrete Math, Multivariable Calculus',
    ],
  },
];

export const experience = [
  {
    role: 'Data Analyst',
    org: 'Duke Impact Investment Group (DIIG)',
    dates: 'Sep 2026 – Present',
    short: 'Analyzing data for ADYN (YC25) with a 5-person team, and building the backend of a dashboard its staff can use themselves.',
    bullets: [
      'Turned 9 research questions into a project roadmap that lines up ADYN’s business and scientific goals.',
      'Delivered an 8-stage customer funnel analysis on read-only Postgres data with a 1,600-line Python package, across 7 datasets.',
      'Kept funnel timing reliable by excluding replacement orders and bulk accounts and flagging bulk-stamped dates.',
    ],
    href: 'projects/adyn-funnel/',
  },
  {
    role: 'Work-Study Tutor',
    org: 'Duke University',
    dates: 'Sep 2026 – Present',
    short: 'Tutoring about 30 middle and high school students in math, computer science and the sciences.',
    bullets: ['Tutor about 30 middle and high school students in math, computer science, biology, physics and chemistry, 4 hours a week.'],
  },
  {
    role: 'Operations Team',
    org: 'HackDuke',
    dates: 'Sep 2026 – Present',
    short: 'Raising sponsorship and running logistics for Duke’s hackathon.',
    bullets: ['Raise sponsorship and run logistics for Duke’s hackathon.'],
  },
];

export const activities = ['Catalyst', 'Duke Quantitative Finance Club', 'HackDuke', 'Asian Students Association', 'DTech'];

export const skills = [
  { label: 'Languages', items: ['Python', 'SQL', 'R', 'Java', 'Swift', 'TypeScript', 'MATLAB', 'C++ (beginner)', 'LaTeX'] },
  { label: 'Tools', items: ['Git', 'GitHub', 'Linux', 'Ansible', 'Qiskit', 'scikit-learn', 'pandas', 'Flask', 'React', 'SwiftUI', 'Supabase', 'GeoDa'] },
  { label: 'Focus areas', items: ['Algorithms', 'Machine learning', 'Statistical modeling', 'Probability', 'Quantum computing', 'Spatial analysis'] },
  { label: 'Speaks', items: ['English', 'Chinese'] },
];

/** Slugs shown in recruiter mode, strongest first. */
export const recruiterProjects = ['kairo', 'purchase-predictor', 'findaqure', 'who-showed-up'];
