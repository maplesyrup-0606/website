// Site content: the high-level story. The full detail lives in the resume and
// CV PDFs. Wrap a phrase in ==double equals== to highlight it, the same way
// \hl{} works in the CV.

export const PROFILE = {
  name: 'Mercury Mcindoe',
  role: 'Software engineer & ML researcher',
  tagline: 'Computer Engineering at UBC with a minor in Mathematics, graduating 2027.',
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
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'recognition', label: 'Recognition' },
];

export const HERO = {
  statement:
    'I build software that ships, and research ==how machines see==.',
};

export const ABOUT = {
  paragraphs: [
    "I'm a Computer Engineering student at UBC with a minor in Mathematics. I like problems that sit between engineering and research: building systems real people depend on, and asking why models behave the way they do.",
    "Lately that's meant two internships at Amazon, vision-language research with Prof. Leonid Sigal, leading software at [UBC UAS](https://ubcuas.com/), and building a climbing app that people actually use.",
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
    dates: '2025 – now',
    title: 'Deep Learning Research Intern',
    org: 'UBC Vision Group',
    team: 'Prof. Leonid Sigal · NSERC',
    summary:
      'Research on how vision-language models see and reason, from attention and grounding to human perception.',
    stack: ['PyTorch', 'Hugging Face', 'CUDA'],
    link: 'https://github.com/maplesyrup-0606/Human-Like-Attention-in-Vision-Language-Models',
  },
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
  },
];

// A project with a `slug` gets its own page at /projects/<slug>/, filled from
// `about`, `highlights` and `screenshots`; its card opens that page. A project
// without a slug links its card straight to `link`.
// `device: 'phone'` lays screenshots out side by side. `site` (optional) links to the live app. `motivation` is the "Why I built it" paragraph. `logo` (optional) shows beside the title on the project page.
// To add a screenshot, put the image in public/projects/<slug>/ and list it as
// { src: '/projects/<slug>/file.png', alt: '...', caption: '...' }.
export const PROJECTS = [
  {
    slug: 'k2',
    logo: '/projects/k2/logo.png',
    name: 'K2',
    role: 'Founder',
    desc: 'A climbing log that pulls the community’s media into one place. Built as a phone-first web app and self-hosted end to end.',
    motivation:
      "Our climbing crew was spread across several group chats, and I didn't want to make a separate social media account just for climbing. So I built a self-hosted app, starting with a group of friends, where we can log climbs and plan sessions together in one place.",
    about: [
      'K2 is a climbing log for indoor boulderers. You log each climb with a photo, grade, outcome and number of attempts, and every climb from the same day becomes a session, so a profile reads as a history of days at the gym rather than a pile of posts.',
      'Around that sits the social side: follow other climbers, react and comment, plan gym trips together, and watch your grade pyramid fill in over time. It installs as an app on iOS, Android and desktop, and I run the whole thing myself, from the Flask API to the nginx box it sits behind.',
    ],
    highlights: [
      'Grew from a group of friends to 100+ climbers.',
      'Logging a climb takes seconds: snap a photo, pick the grade and outcome, done. Each day at the gym becomes a session you can look back on.',
      'Grade pyramids and stats show how your climbing is progressing over time.',
      'Plan gym trips together, react and comment on each other’s sends, and get notified when friends post.',
      'Installs like an app on any phone, and runs on my own hardware at no cloud cost.',
    ],
    stack: ['React', 'Flask', 'SQLAlchemy', 'Docker', 'PWA'],
    link: 'https://github.com/maplesyrup-0606/K2',
    site: 'https://k2bouldering.com',
    device: 'phone',
    screenshots: [
      {
        src: "/projects/k2/feed.webp",
        alt: "K2 home feed showing a friend's session card: a V4 flash at Bouldering Project, with thumbnails of the day's seven sends",
        caption: "The feed: each card is one climber's day at the gym.",
      },
      {
        src: "/projects/k2/profile.webp",
        alt: "K2 profile with a grid of session tiles, each showing the hardest grade, date and gym",
        caption: "A profile: one tile per session.",
      },
      {
        src: "/projects/k2/progress.webp",
        alt: "K2 Progress tab with totals for sessions, sends and flashes, and bars of sends per V grade",
        caption: "Progress: totals and sends by grade.",
      },
    ],
  },
  {
    slug: 'helios',
    logo: '/projects/helios/logo.png',
    name: 'Helios',
    role: 'Personal project',
    desc: 'A macOS workspace for research: Claude Code in your project on one side, a persistent SSH session to the cluster on the other, with git and SLURM jobs at a glance.',
    motivation:
      "I kept ending up with several windows per project: Claude Code in one, a terminal on the machine I was working on in another. I built Helios to manage all my projects in one window, then added the SLURM and git views I reach for most.",
    about: [
      'Research work means bouncing between a local checkout, an SSH session on a cluster, a job queue and a pile of notes, usually spread across several desktops. Helios puts each of those research contexts in one window.',
      'Each context pairs a local terminal, usually Claude Code in the project directory, with an SSH session to a cluster or VM. Git status, SLURM jobs, remote files and notes sit one click away, and switching contexts is a keystroke.',
    ],
    highlights: [
      "Every project in one window: Claude Code on the left, the cluster on the right, and ⌘1–⌘9 to jump between them.",
      "Nothing gets lost when you switch: terminals keep running in the background, even after Helios quits.",
      "SLURM jobs show up with live training progress, next to git status, remote files and notes for each project.",
      "SSH reconnects on its own and 2FA is approved once per cluster, not once per window.",
      "A badge tells you when Claude finishes in a project you're not looking at.",
    ],
    stack: ['Swift', 'SwiftUI', 'tmux', 'SSH'],
    link: 'https://github.com/maplesyrup-0606/helios',
    screenshots: [
      {
        src: '/projects/helios/screenshot.png',
        alt: 'Helios window: a sidebar of research contexts, Claude Code and an SSH session side by side, and a drawer listing SLURM jobs with progress bars',
        caption: 'One context: Claude Code locally, an SSH session on the cluster, and SLURM jobs with live progress below.',
      },
    ],
  },
  {
    slug: 'hogwartz',
    logo: '/projects/hogwartz/logo.png',
    name: 'Hogwartz',
    role: 'Personal project',
    desc: 'A private reading app that hands me about a dozen AI/ML papers a day, each with a one-line summary, and never shows the same paper twice.',
    motivation:
      "Mostly to make myself actually read papers in the areas I care about, a few every day instead of a pile I never get to.",
    about: [
      'Keeping up with ML papers is a firehose. Hogwartz turns it into a daily habit: every morning it picks about twelve papers, the hottest on Hugging Face plus the best matches for topics I care about, and gives each a one-line summary.',
      'It is an iPhone-first web app that runs on my own machine and is reachable only over Tailscale. All the AI runs locally through Ollama, so nothing leaves the box.',
    ],
    highlights: [
      "Every morning, about a dozen papers: the most talked-about on Hugging Face plus the best matches for my topics.",
      "Each paper comes with a one-line summary, so I can decide in seconds what's worth reading.",
      "A paper is never shown twice, and anything older than yesterday drops off, so the list stays finishable.",
      "Rating papers shapes future picks, and streaks and a saved list keep the habit going.",
      "All the AI runs on my own machine, so there are no API costs and nothing leaves home.",
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'Ollama', 'Docker'],
    link: 'https://github.com/maplesyrup-0606/Hogwartz',
    device: 'phone',
    screenshots: [
      {
        src: "/projects/hogwartz/today.webp",
        alt: "Hogwartz Today screen listing the day's papers, each with authors, title, a one-line summary and topic tags",
        caption: "Today: the day's picks, each with a one-line summary.",
      },
      {
        src: "/projects/hogwartz/saved.webp",
        alt: "Hogwartz Saved screen listing papers marked read with star ratings",
        caption: "Saved: papers to keep, with ratings.",
      },
      {
        src: "/projects/hogwartz/progress.webp",
        alt: "Hogwartz Progress screen with a day-streak ring, a daily goal and a box to log a paper read elsewhere",
        caption: "Progress: streaks and a daily or weekly goal.",
      },
    ],
  },
  {
    name: 'Hawkeye-OS',
    role: 'Software lead, UBC UAS',
    desc: 'Onboard software for the UBC UAS drone. As software lead, I led the team from the autonomy stack to live video for human operators.',
    stack: ['Python', 'ROS 2', 'WebRTC'],
    link: 'https://github.com/ubcuas/Hawkeye-OS',
  },
];

export const RECOGNITION = [
  { name: 'Martin Sikes Memorial Service Award in Electrical and Computer Engineering', year: '2026' },
  { name: 'Novarc Technologies Award in Engineering', year: '2026' },
  { name: 'NSERC Undergraduate Student Research Award', year: '2025' },
  { name: 'AML-TN Undergraduate Research Award', year: '2025' },
  { name: '2nd place, AEAC national drone competition', year: '2025' },
  { name: 'Trek Excellence Scholarship (top 5%)', year: '2024' },
  { name: '4.33 / 4.33 GPA', year: 'UBC' },
];
