/**
 * Central portfolio data — generated from Unnati Saxena's resume.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Unnati Saxena',
  displayName: 'Unnati Saxena',
  firstName: 'UNNATI',
  monogram: 'U',
  seriesTag: 'THE SERIES',
  /** Studio card shown at the very start of the opening sequence. */
  originalLabel: 'A SAXENA ORIGINAL',
  role: 'ML & Full-Stack Developer',
  headline: 'Computer Science Engineering Student | Machine Learning & Full-Stack Developer',
  tagline: ['Computer Science Engineering', 'Machine Learning', 'Full-Stack Developer'],
  intro:
    'Computer Science Engineering undergraduate (CGPA 8.6/10) skilled in machine learning, data analytics, and full-stack development — building an AI-powered Instagram trend analysis platform, e-commerce, and ML security systems, with 10+ hackathons as Team CodeHack.',
  location: 'Kanpur, Uttar Pradesh',
  phone: '+91 6306651943',
  email: 'unnati4743@gmail.com',
  /** Add your exact LinkedIn URL below when ready. */
  links: {
    linkedin: '',
    github: 'https://github.com/Unnati1501',
  },
  /** Drop a PDF in public/assets/ and set '/assets/Unnati_Saxena_Resume.pdf' to embed it directly. */
  resumePdf: '',
  /** Optional portrait image — if omitted, the LeadVisual studio monogram centerpiece is shown. */
  portrait: {
    src: '',
    srcSet: '',
    alt: 'Unnati Saxena',
  },
  interests: ['Machine Learning & AI', 'Full-Stack Development', 'Data Analytics', 'Cloud Computing (AWS)'],
  seeking: 'Seeking a Software Development Engineer or Machine Learning Engineer role.',
};

export const education = [
  {
    school: 'Maharana Pratap Engineering College',
    place: 'Kanpur',
    degree: 'Bachelor of Technology (B.Tech.) — Computer Science and Engineering',
    period: 'Expected Graduation: 2028',
    score: 'CGPA 8.6/10 (up to 4th Sem)',
  },
  {
    school: 'Dr. Virendra Swarup Education Centre',
    place: 'Panki, Kanpur',
    degree: 'Senior Secondary (Class XII)',
    period: '2024',
    score: '84.8%',
  },
  {
    school: 'Dr. Virendra Swarup Education Centre',
    place: 'Panki, Kanpur',
    degree: 'Secondary (Class X)',
    period: '2022',
    score: '91.2%',
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  palette: Palette;
  motif: 'pulse' | 'store' | 'shield' | 'bars';
};

export const projects: Project[] = [
  {
    id: 'instagram-trend-analyzer',
    title: 'Instagram Trend Analyzer',
    year: 'Ongoing',
    genre: 'AI • Analytics • Trend Intelligence',
    logline: 'An AI-powered platform that detects emerging Instagram trends and evaluates creator performance.',
    stack: ['Python', 'Machine Learning', 'Data Analytics', 'AI'],
    build: [
      'Building an AI-powered platform that detects emerging Instagram trends and evaluates creator performance.',
      'Developing modules for trend attribution, creator analytics, trend prediction, and rising-creator discovery.',
      'Working toward a scalable social media intelligence platform powered by AI and analytics.',
    ],
    features: [
      'Emerging Instagram trend detection',
      'Trend attribution & prediction modules',
      'Creator performance analytics',
      'Rising-creator discovery engine',
    ],
    metrics: [
      { value: '4', label: 'core intelligence modules' },
      { value: 'AI', label: 'trend prediction & attribution' },
      { value: 'Ongoing', label: 'active development' },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'pulse',
  },
  {
    id: 'glam-shop',
    title: 'Glam Shop',
    year: 'Full-Stack',
    genre: 'E-commerce • React.js • PostgreSQL',
    logline: 'A full-stack beauty and cosmetics e-commerce platform with authentication, business registration, and product catalog.',
    stack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL'],
    build: [
      'Developed a full-stack beauty and cosmetics e-commerce application using React.js, Node.js, Express.js, and PostgreSQL.',
      'Implemented user authentication, business registration, a product catalog, and database integration.',
      'Designed a responsive, user-friendly interface backed by a scalable architecture.',
    ],
    features: [
      'User authentication',
      'Business registration workflow',
      'Beauty & cosmetics product catalog',
      'PostgreSQL database integration',
      'Responsive UI & scalable architecture',
    ],
    metrics: [
      { value: 'PERN', label: 'PostgreSQL · Express · React · Node' },
      { value: 'Auth', label: 'user & business registration' },
      { value: 'Catalog', label: 'full-stack database integration' },
    ],
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'store',
  },
  {
    id: 'phishing-detection-system',
    title: 'Phishing Detection System',
    year: 'ML • Security',
    genre: 'Machine Learning • Cybersecurity',
    logline: 'A supervised machine learning model that classifies phishing websites from extracted website features.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
    build: [
      'Built a supervised machine learning model that classifies phishing websites from extracted website features.',
      'Carried out data preprocessing, feature engineering, model training, and evaluation to improve detection accuracy.',
      'Applied core cybersecurity concepts to a real-world classification problem.',
    ],
    features: [
      'Website feature extraction & preprocessing',
      'Feature engineering pipeline',
      'Supervised ML model training & evaluation',
      'Real-world cybersecurity classification',
    ],
    metrics: [
      { value: 'ML', label: 'supervised classification' },
      { value: 'E2E', label: 'preprocessing to evaluation' },
      { value: 'Cyber', label: 'website feature analysis' },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'shield',
  },
  {
    id: 'social-media-data-analyzer',
    title: 'Social Media Data Analyzer',
    year: 'Analytics',
    genre: 'Data Analytics • Visualization',
    logline: 'An analytics application built to collect, process, and visualize social media data for actionable insights.',
    stack: ['Python', 'Pandas', 'NumPy', 'Data Analysis'],
    build: [
      'Built an analytics application to collect, process, and visualize social media data.',
      'Derived actionable insights through data analysis and visualization techniques.',
      'Gained hands-on experience with large-scale data processing and analytical workflows.',
    ],
    features: [
      'Social media data collection & processing',
      'Data visualization & insight extraction',
      'Large-scale analytical workflows',
    ],
    metrics: [
      { value: 'Data', label: 'collection & processing' },
      { value: 'Viz', label: 'actionable insight generation' },
      { value: 'Scale', label: 'large-scale analytical workflows' },
    ],
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'bars',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'vihaan-x',
    title: 'Offline Round',
    org: 'Vihaan-X · IEEE DTU',
    detail: 'Reached the offline round on the Delhi Technological University campus; received a Certificate of Appreciation for analytical excellence and technical dedication.',
    laurel: 'Certificate of Appreciation',
  },
  {
    id: 'hp-power-lab',
    title: 'Round 1 Cleared',
    org: 'HP Power Lab 2.0 · HPCL',
    detail: 'Completed the Round 1 online assessment in Hindustan Petroleum Corporation Ltd.’s national innovation challenge.',
    laurel: 'National Challenge',
  },
  {
    id: 'adobe-hackathon',
    title: 'Adobe Hackathon',
    org: 'Adobe University',
    detail: 'Participant in the Adobe University Hackathon (9 August 2026) as part of Team CodeHack.',
    laurel: '9 Aug 2026',
  },
  {
    id: 'tata-imagination',
    title: 'Tata Challenge',
    org: 'Tata Group · 2026',
    detail: 'Participated in the Tata Imagination Challenge 2026 Tata Quiz.',
    laurel: 'Corporate Quiz',
  },
  {
    id: 'team-codehack',
    title: '10+ Hackathons',
    org: 'Team CodeHack',
    detail: 'Competed across DTU, GGSIPU, Delhi University, IIMT Meerut, Hack-The-Den, Hack in Hills ’26, and CodersInPune.',
    laurel: 'Active Builder',
  },
];

export type Hackathon = { event: string; host: string; note: string };

export const hackathons: Hackathon[] = [
  { event: 'Vihaan-X', host: 'IEEE DTU (Delhi Technological University)', note: 'Offline round on DTU campus · Certificate of Appreciation' },
  { event: 'Adobe University Hackathon', host: 'Adobe', note: 'Participant (9 August 2026)' },
  { event: 'Hack-The-Den 2026', host: 'Coders Den × IEEE IPEC Student Branch', note: 'Participant (12 June 2026)' },
  { event: 'HP Power Lab 2.0', host: 'Hindustan Petroleum Corporation Ltd.', note: 'Completed Round 1 online assessment' },
  { event: 'Tata Imagination Challenge 2026', host: 'Tata Group', note: 'Participated in the Tata Quiz' },
  { event: 'DevHack 2026', host: 'GDG On Campus IIMT, Meerut', note: 'Participant' },
  { event: "Hack in Hills '26", host: 'Powered by TinyFish', note: 'Participant' },
  { event: 'CodersInPune Hackathon (HackWithPune)', host: 'CodersInPune', note: 'Participant' },
  { event: 'HackXtreme', host: 'Guru Gobind Singh Indraprastha University, Delhi', note: 'Participant' },
  { event: 'CodeBidz', host: 'Neev, Shyam Lal College, University of Delhi', note: 'Participant' },
];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'AWS', name: 'AWS Certified Cloud Practitioner – Beginner' },
  { issuer: 'Generative AI', name: 'Fundamentals of Generative AI' },
  { issuer: 'HP LIFE', name: 'AI for Beginners' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming languages',
    skills: [
      { name: 'Python', mono: 'Py', note: 'ML & Data' },
      { name: 'C++', mono: 'C+' },
      { name: 'JavaScript', mono: 'Js', note: 'Full-Stack' },
    ],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    subtitle: 'Full-stack interfaces & APIs',
    skills: [
      { name: 'React.js', mono: 'Re' },
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
    ],
  },
  {
    id: 'ml',
    title: 'ML & Data AI',
    subtitle: 'Modeling, analytics & pipelines',
    skills: [
      { name: 'Scikit-learn', mono: 'Sk' },
      { name: 'Pandas', mono: 'Pd' },
      { name: 'NumPy', mono: 'Np' },
      { name: 'Data Analysis', mono: 'Da' },
    ],
  },
  {
    id: 'cloud-db',
    title: 'Cloud & Databases',
    subtitle: 'Storage & cloud infrastructure',
    skills: [
      { name: 'AWS', mono: 'Aw' },
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'SQL', mono: 'Sq' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control & collaboration',
    skills: [
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
    ],
  },
  {
    id: 'core',
    title: 'Core Subjects',
    subtitle: 'Computer science foundations',
    skills: [
      { name: 'Data Structures & Algorithms', mono: 'Ds' },
      { name: 'Object-Oriented Programming', mono: 'Oo' },
      { name: 'DBMS', mono: 'Db' },
      { name: 'Operating Systems', mono: 'Os' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or coursework on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  Python: ['Phishing Detection System', 'Social Media Data Analyzer', 'Instagram Trend Analyzer'],
  'C++': ['Core Programming & DSA'],
  JavaScript: ['Glam Shop Full-Stack E-commerce'],
  'React.js': ['Glam Shop — Frontend UI'],
  'Node.js': ['Glam Shop — Backend Server'],
  'Express.js': ['Glam Shop — REST Backend'],
  HTML: ['Responsive Web Interfaces'],
  CSS: ['Responsive Web Interfaces'],
  'Scikit-learn': ['Phishing Detection System'],
  Pandas: ['Phishing Detection System', 'Social Media Data Analyzer'],
  NumPy: ['Phishing Detection System', 'Social Media Data Analyzer'],
  'Data Analysis': ['Instagram Trend Analyzer', 'Social Media Data Analyzer'],
  AWS: ['AWS Certified Cloud Practitioner – Beginner'],
  PostgreSQL: ['Glam Shop — Database Integration'],
  MongoDB: ['Database Systems'],
  SQL: ['Relational Databases & DBMS'],
  Git: ['Team CodeHack & Project Workflows'],
  GitHub: ['Project Versioning & Collaboration'],
  'Data Structures & Algorithms': ['B.Tech. CSE · Team CodeHack Hackathons'],
  'Object-Oriented Programming': ['B.Tech. CSE Core Subject'],
  DBMS: ['B.Tech. CSE Core Subject · PostgreSQL & SQL'],
  'Operating Systems': ['B.Tech. CSE Core Subject'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2022 – 2024',
    synopsis: 'Schooling at Dr. Virendra Swarup Education Centre, Panki, Kanpur — strong academic fundamentals.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Secondary Milestone',
        description: 'Completed Secondary (Class X) at Dr. Virendra Swarup Education Centre, Panki, Kanpur with 91.2%.',
        tags: ['Class X', '91.2%', 'Kanpur'],
        runtime: '2022',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'Senior Secondary',
        description: 'Completed Senior Secondary (Class XII) at Dr. Virendra Swarup Education Centre, Panki, Kanpur with 84.8%.',
        tags: ['Class XII', '84.8%', 'Kanpur'],
        runtime: '2024',
        palette: ocean,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: CSE & AI',
    period: '2024 – 2028',
    synopsis: 'Bachelor of Technology in Computer Science and Engineering at Maharana Pratap Engineering College, Kanpur.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Undergraduate',
        description: 'Pursuing B.Tech. in Computer Science and Engineering with a 8.6/10 CGPA up to the 4th semester.',
        tags: ['B.Tech. CSE', 'CGPA 8.6/10', 'MPEC Kanpur'],
        runtime: 'Expected 2028',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'Cloud & AI Certified',
        description: 'Earned AWS Certified Cloud Practitioner – Beginner, Fundamentals of Generative AI, and HP LIFE – AI for Beginners.',
        tags: ['AWS', 'Generative AI', 'HP LIFE'],
        runtime: '3 Certifications',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'Building Originals',
    period: 'ML & Full-Stack',
    synopsis: 'Four hands-on builds spanning supervised ML security, social analytics, full-stack e-commerce, and AI trend intelligence.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The ML Defender',
        description: 'Phishing Detection System — preprocessed website features, engineered signals, and trained a supervised classifier.',
        tags: ['Python', 'Scikit-learn', 'Cybersecurity'],
        runtime: 'ML Project',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'The Data Storyteller',
        description: 'Social Media Data Analyzer — built an analytics app to collect, process, and visualize social media trends.',
        tags: ['Pandas', 'NumPy', 'Data Analysis'],
        runtime: 'Analytics',
        palette: jade,
      },
      {
        code: 'S03 E03',
        title: 'The Full-Stack Builder',
        description: 'Glam Shop — developed a full-stack beauty & cosmetics e-commerce platform with auth, business registration, and PostgreSQL.',
        tags: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL'],
        runtime: 'E-Commerce',
        palette: amber,
      },
      {
        code: 'S03 E04',
        title: 'The AI Platform',
        description: 'Instagram Trend Analyzer (Ongoing) — detecting emerging trends, creator analytics, trend prediction, and rising-creator discovery.',
        tags: ['AI', 'Trend Attribution', 'Creator Analytics'],
        runtime: 'Ongoing',
        palette: crimson,
      },
    ],
  },
  {
    number: 4,
    title: 'The Hackathon Circuit',
    period: 'Team CodeHack',
    synopsis: 'Participated in 10+ hackathons and national competitions — including reaching the offline round at IEEE DTU.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Vihaan-X at DTU',
        description: 'Reached the offline round on the Delhi Technological University campus and earned a Certificate of Appreciation.',
        tags: ['IEEE DTU', 'Offline Round', 'Team CodeHack'],
        runtime: 'DTU Campus',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'National Challenges',
        description: 'Completed HP Power Lab 2.0 Round 1 assessment, competed in Adobe University Hackathon, and joined Tata Imagination Challenge 2026.',
        tags: ['HPCL', 'Adobe', 'Tata Group'],
        runtime: '2026',
        palette: violet,
      },
      {
        code: 'S04 E03',
        title: 'Across Campuses',
        description: "Built at Hack-The-Den 2026, DevHack 2026, Hack in Hills '26, CodersInPune, HackXtreme (GGSIPU), and CodeBidz (DU).",
        tags: ['10+ Events', 'Rapid Prototyping'],
        runtime: 'Now Streaming',
        palette: ocean,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Ongoing AI Original', title: 'Trend Analyzer', detail: 'Instagram trend prediction & creator analytics', palette: crimson },
  { label: 'DTU Offline Round', title: 'Vihaan-X', detail: 'IEEE DTU • Certificate of Appreciation', palette: amber },
  { label: 'Full-Stack Build', title: 'Glam Shop', detail: 'React.js, Node.js, Express.js & PostgreSQL', palette: ocean },
  { label: 'ML & Cybersecurity', title: 'Phishing Detector', detail: 'Supervised ML website classification', palette: violet },
  { label: 'Hackathon Squad', title: 'Team CodeHack', detail: '10+ hackathons & competitions', palette: jade },
  { label: 'Academic Track', title: '8.6 / 10 CGPA', detail: 'B.Tech. CSE (up to 4th Semester)', palette: amber },
  { label: 'Data Workflows', title: 'Media Analyzer', detail: 'Large-scale social data visualization', palette: jade },
  { label: 'Cloud Credential', title: 'AWS Cloud', detail: 'AWS Certified Cloud Practitioner – Beginner', palette: ocean },
  { label: 'National Assessment', title: 'HP Power Lab 2.0', detail: 'Completed Round 1 online assessment', palette: crimson },
  { label: 'Next Episode', title: 'SDE & ML Roles', detail: 'Ready for software & ML engineering teams', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · CSE',
    lines: ['Maharana Pratap Engineering College, Kanpur', 'Expected Graduation: 2028'],
    chips: ['CGPA 8.6/10'],
  },
  {
    kicker: 'Technical Stack',
    title: 'ML & Full-Stack',
    lines: ['Python, C++, JavaScript · React.js, Node.js, Express.js', 'Scikit-learn, Pandas, NumPy · AWS, PostgreSQL, MongoDB'],
    chips: ['Python', 'React.js', 'Node.js', 'PostgreSQL', 'Scikit-learn', 'AWS'],
  },
  {
    kicker: 'Ongoing Flagship',
    title: 'Instagram Trend Analyzer',
    lines: ['AI-powered platform for emerging trend detection & creator analytics', 'Trend attribution · Trend prediction · Rising-creator discovery'],
  },
  {
    kicker: 'Originals',
    title: 'Four Productions',
    lines: ['Instagram Trend Analyzer — AI & creator intelligence', 'Glam Shop — Full-stack e-commerce (PERN)', 'Phishing Detection & Social Media Data Analyzer'],
  },
  {
    kicker: 'Hackathons',
    title: 'Team CodeHack',
    lines: ['10+ hackathons & national competitions', 'Vihaan-X IEEE DTU Offline Round · Certificate of Appreciation', 'Adobe University Hackathon · HP Power Lab 2.0 · Tata Challenge'],
  },
  {
    kicker: 'Certifications',
    title: 'Cloud & AI Ready',
    lines: ['AWS Certified Cloud Practitioner – Beginner', 'Fundamentals of Generative AI · HP LIFE – AI for Beginners'],
  },
  {
    kicker: 'Next Chapter',
    title: 'Ready to Build',
    lines: ['Seeking Software Development Engineer or Machine Learning Engineer roles'],
  },
];

export type ProfileId = 'unnati' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'unnati',
    name: 'Unnati',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & architecture first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • B.Tech. CSE & Team CodeHack', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • AI & Full-Stack`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'Hackathons & Certs', meta: `${hackathons.length} Hackathons • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & print', palette: violet },
};
