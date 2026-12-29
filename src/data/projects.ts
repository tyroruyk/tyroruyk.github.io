export type Project = {
  name: string;
  desc: string;
  url: string;
  featured?: boolean;
  /** Disciplines used by the /projects filter chips. */
  tags?: string[];
};

/** A project is only "live" when it points at a real destination; '#' is a placeholder. */
export const isLive = (project: Project) => Boolean(project.url) && project.url !== '#';

export const projects: Project[] = [
  {
    name: 'NSU Stall Management System',
    desc: 'Developed a full-stack stall management system for North South University\'s annual cultural festival, "NSU Fest". Features include stall registration, payment processing, and real-time stall availability tracking.',
    url: 'https://stall.nsu.ashenarc.com/',
    tags: ['Full-Stack'],
    featured: true,
  },
  {
    name: 'NSU CEC NeuraHack 2026',
    desc: 'Developed a full-stack platform for NSU CEC\'s national-level AI/ML hackathon, NeuraHack 2026. Features include problem statement management, participant registration, team formation, and real-time leaderboard updates. Integrated with AWS for scalable backend services and DevOps pipelines for continuous deployment.',
    url: 'https://neurahack.nsucec.com/',
    tags: ['Full-Stack', 'Events'],
    featured: true,
  },
  {
    name: 'NSU Sports Facilities Booking & Management System',
    desc: 'Developed a full-stack booking and management system for North South University\'s sports facilities. Features include real-time availability, automated booking confirmation, and admin management tools.',
    url: 'https://sports.nsu.ashenarc.com/',
    tags: ['Full-Stack', 'Automation'],
    featured: true,
  },
  {
    name: 'NSU CEC Cybernauts 2026',
    desc: 'Built a high-performance frontend handling registration and coordination for a national-level event with asynchronous processing, zero downtime, and near-zero infrastructure investment. Multi-role admin panel, Google OAuth secure authentication, dynamic registration forms, and layered security.',
    url: 'https://cybernauts.nsucec.com/',
    tags: ['Full-Stack', 'Events'],
    featured: true,
  },
  {
    name: 'Arrhythmia Detection System',
    desc: 'Trained a CNN on the MIT-BIH Arrhythmia Database to classify cardiac arrhythmias with 98.65% accuracy. Integrated into a mobile app via REST API for real-time inference using Keras, NumPy, and Flask.',
    url: '#',
    tags: ['AI/ML'],
    featured: true,
  },
  {
    name: 'NSU Student Affairs Internal Management System',
    desc: 'Developed an internal platform for the Office of Student Affairs to streamline document/paper tracking, structured volunteer data submission from student clubs, automated ID card generation, and automated document generation.',
    url: '#',
    tags: ['Full-Stack', 'Automation'],
    featured: true,
  },
  {
    name: 'NSU CEC GAMEWAVE 2.0',
    desc: 'Independently built a full-stack event platform for NSU\'s flagship gaming event, engineered for high traffic during peak participation. Handles frontend, backend, registration system, admin panel, and DevOps deployment.',
    url: 'https://gamewave.nsucec.com/',
    tags: ['Full-Stack', 'Events'],
    featured: true,
  },
  {
    name: 'RoktoJog',
    desc: 'Designed system architecture for an end-to-end blood donation platform encompassing donor registration, blood inventory tracking, appointment scheduling, and emergency request handling with secure authentication.',
    url: '#',
    tags: ['Architecture', 'Systems'],
    featured: true,
  },
  {
    name: 'CPawnX',
    desc: 'Built a chess engine from scratch in TypeScript using a magic bitboard architecture for move generation without external chess libraries. Verified correctness via perft testing across multiple search depths.',
    url: 'https://cpawnx-engine.vercel.app/',
    tags: ['Systems', 'Frontend'],
    featured: true,
  },
  {
    name: 'NSU CEC Website & Management System',
    desc: 'Official website and management system for North South University Computer and Engineering Club (NSU CEC). Features event management, member registration, and role-based access control.',
    url: 'https://nsucec.com/',
    tags: ['Full-Stack', 'Events'],
  },
  {
    name: 'CYBER PONG',
    desc: 'A futuristic browser-based Pong game featuring power-ups, particle effects, and fast-paced arcade gameplay. Fully playable with mouse or touch controls.',
    url: 'https://tyroruyk.github.io/pong',
    tags: ['Games', 'Frontend'],
  },
  {
    name: 'NSU Sobers Website',
    desc: 'Official website for NSU Sobers, the Mars Rover team of North South University. Showcasing the team and probable rover design in 3D with technical details.',
    url: 'https://nsu-sobers.pages.dev/',
    tags: ['Frontend'],
  },
  {
    name: 'NSU CGPA Calculator',
    desc: 'A user-friendly CGPA calculator built specifically for North South University students. Track semester-wise progress and calculate cumulative GPA with accuracy.',
    url: 'https://tyroruyk.github.io/nsu-cgpa',
    tags: ['Frontend', 'DevTools'],
  },
  {
    name: 'BanglaCode',
    desc: 'An experimental programming language mimicking C syntax using Bangla characters. Built with a custom lexer, parser, and runtime environment for language design and interpreter construction.',
    url: 'https://banglacode.pages.dev/',
    tags: ['Systems', 'DevTools'],
  },
  {
    name: 'KothonAI',
    desc: 'Bengali Generative AI Tool with novel architecture for morphologically rich languages. Regularly used by students across Bangladesh.',
    url: 'https://ai.pathgriho.com/',
    tags: ['AI/ML'],
  },
  {
    name: 'Everyday One Taka Fund',
    desc: 'A micro donation platform with member management system integrating secure payment gateway processing, automated donation tracking, and a member dashboard with contribution history.',
    url: 'https://everyday1takafund.com/',
    tags: ['Full-Stack'],
  },
  {
    name: 'Basic System Kernel (BSK)',
    desc: 'A basic system kernel using Assembly and C demonstrating fundamental operating system concepts including bootloader implementation, memory management, and interrupt handling.',
    url: 'https://gitlab.com/tyroruyk/bsk',
    tags: ['Systems'],
  },
  {
    name: 'XCalc',
    desc: 'A simple command-line interface calculator using Rust and Bash supporting basic arithmetic operations.',
    url: 'https://github.com/tyroruyk/xcalc',
    tags: ['DevTools'],
  },
  {
    name: 'Ufetch',
    desc: 'A system fetch tool using Rust and Bash displaying detailed hardware and software configuration information.',
    url: 'https://github.com/tyroruyk/ufetch',
    tags: ['DevTools', 'Systems'],
  },
  {
    name: 'BDIX Server Checker',
    desc: 'Server monitoring tool using Python and JavaScript providing real-time status updates for BDIX servers.',
    url: 'https://github.com/tyroruyk/bdix',
    tags: ['DevTools', 'Automation'],
  },
  {
    name: 'DeWin',
    desc: 'Windows debloating utility using PowerShell to remove unnecessary bloatware and optimize system performance.',
    url: 'https://github.com/tyroruyk/dewin',
    tags: ['Automation', 'DevTools'],
  },
];

/** Every discipline used across the portfolio, most-used first (ties alphabetical). */
export const disciplines: { name: string; count: number }[] = (() => {
  const counts = new Map<string, number>();
  for (const project of projects) {
    for (const tag of project.tags ?? []) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name, count]) => ({ name, count }));
})();
