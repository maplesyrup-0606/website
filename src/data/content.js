// Site content: the high-level story. The full detail lives in the resume and
// CV PDFs. Wrap a phrase in ==double equals== to highlight it, the same way
// \hl{} works in the CV.

export const PROFILE = {
  name: 'Mercury Mcindoe',
  role: 'Software engineer & ML researcher',
  tagline: 'Computer Engineering at UBC, graduating 2027.',
  location: 'Vancouver, BC',
  email: 'mercurymcindoe@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/maplesyrup-0606' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/maplesyruphg06/' },
    { label: 'Email', href: 'mailto:mercurymcindoe@gmail.com' },
  ],
  documents: {
    resume: { label: 'Resume', href: '/resume.pdf' },
    cv: { label: 'Academic CV', href: '/cv.pdf' },
  },
};

export const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'projects', label: 'Projects' },
  { id: 'recognition', label: 'Recognition' },
];

export const HERO = {
  statement:
    'I build software that ships, and research ==how machines see==.',
  now: 'Fine-tuning vision-language models on Gestalt principles at the UBC Vision Group.',
};

export const ABOUT = {
  paragraphs: [
    "I'm a Computer Engineering student at UBC with a minor in Mathematics. I like problems that sit between engineering and research: building systems real people depend on, and asking why models behave the way they do.",
    "Lately that's meant two internships at Amazon, vision-language research with Prof. Leonid Sigal, running the software team for a wildfire-spotting drone, and building a climbing app that people actually use.",
  ],
  offClock: {
    text: 'In my free time I go bouldering (I know, very stereotypical), snowboarding, and camping (again, stereotypical).',
    // Photos live in public/life/ and public/cats/: 720x960 (3:4), metadata stripped.
    activities: [
      { src: '/life/climbing.jpg', caption: 'Bouldering, kind of', alt: 'Me climbing a pole in a campus atrium' },
      { src: '/life/snowboarding.jpg', caption: 'Snowboarding', alt: 'Me on a snowboard below snowy rock in fog' },
      { src: '/life/camping.jpg', caption: 'Camping', alt: 'Me in a camp chair by the water, mountains behind' },
    ],
    cats: [
      { src: '/cats/rocket.jpg', caption: 'Rocket', alt: 'Rocket, a tabby cat, lying on a bed' },
      { src: '/cats/bullet.jpg', caption: 'Bullet', alt: 'Bullet, a black and white cat, sitting in a box' },
      { src: '/life/c-and-d.jpg', caption: 'C & D', alt: 'C and D, two fluffy cream and orange cats curled up together' },
    ],
    footnote: "Rocket and Bullet are chief morale officers. C and D are my sister's; I catsit them now and then.",
  },
};

export const EXPERIENCE = [
  {
    dates: '2026',
    title: 'Software Engineer Intern',
    org: 'Amazon',
    team: 'Network Topology Evaluation',
    summary:
      'Built a full-stack tool that lets business users and suppliers change shipping policy themselves, with approvals built in, instead of waiting on an engineer.',
    stack: ['React', 'TypeScript', 'Kotlin'],
  },
  {
    dates: '2025',
    title: 'Software Engineer Intern',
    org: 'Amazon',
    team: 'XDI Disruption Management',
    summary:
      "Built an AI voice agent that phones drivers and suppliers to untangle delivery disruptions rule-based automation couldn't, and owned it from infrastructure to monitoring.",
    stack: ['Bedrock', 'Lex', 'Lambda', 'Kotlin', 'CDK'],
  },
  {
    dates: '2023 – 24',
    title: 'Teaching Assistant',
    org: 'UBC Mathematics',
    team: 'First-year calculus',
    summary: 'Ran weekly tutorials walking first-year students through problem sets.',
    stack: [],
  },
];

export const RESEARCH = [
  {
    dates: '2026 – now',
    question: 'Do models that perceive like humans reason better?',
    title: 'Gestalt principles in vision-language models',
    org: 'UBC Vision Group',
    summary:
      'Testing whether teaching VLMs human perceptual grouping, like continuity and closure, makes them better at broader multimodal tasks.',
    stack: ['PyTorch', 'Qwen3-VL', 'InternVL3'],
  },
  {
    dates: '2025',
    question: 'Can human gaze teach a model where to look?',
    title: 'Human-like attention in vision-language models',
    org: 'UBC Vision Group · NSERC USRA',
    summary:
      "Steering LLaVA's attention with maps of where people actually look, to ground its captions in what matters in the image.",
    stack: ['PyTorch', 'LLaVA', 'CUDA'],
    link: 'https://github.com/maplesyrup-0606/Human-Like-Attention-in-Vision-Language-Models',
  },
];

export const PROJECTS = [
  {
    name: 'K2',
    role: 'Founder',
    desc: 'A climbing log that pulls the community’s media into one place. Built as a phone-first web app and self-hosted end to end.',
    stack: ['React', 'Flask', 'Docker'],
    link: 'https://github.com/maplesyrup-0606/K2',
  },
  {
    name: 'Hawkeye-OS',
    role: 'Software lead, UBC UAS',
    desc: 'The brain of an autonomous wildfire-spotting drone. Led the software team, from the onboard autonomy stack to live video for human operators.',
    stack: ['Python', 'ROS 2', 'WebRTC'],
    link: 'https://github.com/ubcuas/Hawkeye-OS',
  },
];

export const RECOGNITION = [
  { name: 'NSERC Undergraduate Student Research Award', year: '2025' },
  { name: 'AML-TN Undergraduate Research Award', year: '2025' },
  { name: '2nd place, AEAC national drone competition', year: '2025' },
  { name: 'Trek Excellence Scholarship (top 5%)', year: '2024' },
  { name: '4.33 / 4.33 GPA', year: 'UBC' },
];
