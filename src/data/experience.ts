export type ExperienceEntry = {
  institution: string;
  link?: string;
  title: string;
  start?: string;
  end?: string;
  description?: string;
  bullets?: string[];
  featured?: boolean;
};

export const experience: ExperienceEntry[] = [
  {
    institution: 'Ashen Arc',
    link: 'https://ashenarc.com/',
    title: 'Executive Director',
    start: 'Sep 2026',
    end: 'Present',
    description:
      'Lead an independent creative studio delivering brand identity, visual content, web platforms, and software applications, alongside ongoing client partnerships. Direct Ashen Arc Labs, the engineering arm behind ORBIT, an open-source, local-first desktop AI workspace built with Tauri, Rust, and React.',
    bullets: [
      'Set studio strategy, positioning, and service offerings across design and engineering.',
      'Ship web platforms, creative systems, and custom software for partner brands.',
      'Lead Ashen Arc Labs, publishing ORBIT under an open-source (Apache-2.0) license.',
    ],
    featured: true,
  },
  {
    institution: 'Office of Student Affairs, North South University',
    title: 'Student Worker',
    start: 'May 2026',
    end: 'Present',
    description: 'Provide administrative and operational support, including institutional record-keeping, documentation, and data management. Maintain digital archives for accuracy and accessibility. Assist with website and digital content updates. Support coordination of co-curricular and extracurricular activities.',
    featured: true,
  },
  {
    institution: 'North South University',
    title: 'Research Assistant',
    start: 'Aug 2026',
    end: 'Present',
    description:
      'Contributing to academic research through literature reviews, data collection, analysis, and research project support.',
    featured: true,
  },
  {
    institution: 'NSU Computer & Engineering Club',
    link: 'https://nsucec.com/',
    title: 'In-Charge',
    start: 'Oct 2025',
    end: 'Present',
    description: 'Lead technical operations, launching scalable platforms like GAMEWAVE 2.0 (1,000+ participants) and Cybernauts 2026 (5,000+ participants, 1,000+ teams). Drive Corporate & Outreach by preparing proposals and negotiating partnerships. Support operations across Admin & HR, PR, and Event Logistics.',
    bullets: [
      'Promoted to In-Charge for active contribution and leadership within the club.',
      'Launched platforms serving 5,000+ participants across multiple events.',
      'Drive corporate partnerships and outreach initiatives.',
    ],
    featured: true,
  },
  {
    institution: 'Neune Labs',
    link: 'https://neunelabs.com/',
    title: 'Founder & Managing Director',
    start: 'Dec 2023',
    end: 'Present',
    description: 'Lead the transformation of bold ideas into real-world impact by overseeing strategy, execution, and growth across teams developing cutting-edge AI and robotics solutions.',
    bullets: [
      'Manage cross-functional teams and streamline workflows across engineering, design, and business units.',
      'Drive product roadmap and strategic execution for AI and robotics initiatives.',
      'Research system architecture for AI-driven applications and distributed computing.',
      'Explore optimization techniques for low-resource processing.',
    ],
  },
  {
    institution: 'Encode',
    title: 'Director of Education (Bangladesh)',
    start: 'May 2025',
    end: 'Aug 2025',
    description: 'Led initiatives to make AI education accessible, ethical, and globally inclusive. Designed educational frameworks connecting AI with human rights, democracy, and the Sustainable Development Goals (SDGs).',
  },
  {
    institution: 'Mind Splash Magazine',
    title: 'Executive Designer',
    start: 'Nov 2021',
    end: 'Mar 2022',
    description: 'Created visually compelling layouts and illustrations for articles and features, enhancing visual appeal and reader engagement through innovative design solutions.',
  },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Turn a data label like `'Sep 2026'` (or `'Present'`) into a sortable Date. */
export const parsePoint = (value?: string): Date | null => {
  if (!value) return null;
  if (value === 'Present') return new Date();
  const [month, year] = value.split(' ');
  const monthIndex = MONTHS.indexOf(month);
  const yearNumber = Number(year);
  if (monthIndex < 0 || !Number.isFinite(yearNumber)) return null;
  return new Date(yearNumber, monthIndex, 1);
};

/** Human-readable tenure, e.g. `'1 yr 2 mos'`. Null when either end is unparseable. */
export const formatDuration = (start?: string, end?: string): string | null => {
  const from = parsePoint(start);
  const to = parsePoint(end);
  if (!from || !to) return null;

  let months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  if (months < 0) months = 0;

  const years = Math.floor(months / 12);
  const rest = months % 12;
  const yr = (n: number) => `${n} yr${n === 1 ? '' : 's'}`;
  const mo = (n: number) => `${n} mo${n === 1 ? '' : 's'}`;

  if (years === 0) return mo(rest);
  return rest === 0 ? yr(years) : `${yr(years)} ${mo(rest)}`;
};

/**
 * Reverse-chronological, current roles first. `Array.prototype.sort` is stable,
 * so roles starting the same month keep their authored order.
 */
export const experienceByRecency: ExperienceEntry[] = [...experience].sort((a, b) => {
  const aCurrent = a.end === 'Present' ? 1 : 0;
  const bCurrent = b.end === 'Present' ? 1 : 0;
  if (aCurrent !== bCurrent) return bCurrent - aCurrent;

  const aStart = parsePoint(a.start)?.getTime() ?? 0;
  const bStart = parsePoint(b.start)?.getTime() ?? 0;
  return bStart - aStart;
});
