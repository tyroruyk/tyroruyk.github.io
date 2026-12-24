// src/App.tsx  (Apple-style. The previous Swiss version is saved as App.swiss.tsx)
// Setup: no web font needed (uses the system font). Put your cut-out at /public/avishek-hero.png
// and the suit + red-tie photo at /public/avishek-3.jpg. Replace "#" links. Fill [placeholders].
import { useEffect, useRef, useState } from "react";

const BLUE = "#0071e3";
const GREY = "text-[#6e6e73]";
const NAV = [["about","About"],["work","Work"],["background","Background"],["skills","Skills"],["contact","Contact"]] as const;

const CSS = `
html{scroll-behavior:smooth}
[id]{scroll-margin-top:4rem}
a:focus-visible,button:focus-visible{outline:3px solid ${BLUE};outline-offset:3px}
.press{transition:transform 220ms cubic-bezier(.2,.8,.2,1),background-color 150ms,color 150ms}
.press:active{transform:scale(.97);transition-duration:90ms}
.hero-in{animation:heroIn 1100ms cubic-bezier(.16,1,.3,1) both}
@keyframes heroIn{from{opacity:0;transform:translateY(24px)}}
@keyframes fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.hero-in{animation:fade 300ms both}.press:active{transform:none}}
@media (prefers-reduced-transparency:reduce){.glass{background:#fff!important;backdrop-filter:none!important}}
@media (prefers-contrast:more){.glass{background:#fff!important;border-bottom:1px solid #000}}
`;

const links = [
  { label: "LinkedIn", href: "#" },
  { label: "GitHub", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "Facebook", href: "#" },
];

const interests = [
  "Applied AI",
  "Machine Learning",
  "Digital Governance",
  "Human-Computer Interaction",
  "Automation of Complex Workflows",
];

// ---- EDIT ME: everything in [brackets] is a placeholder I couldn't know. ----
type Entry = { title: string; org: string; period: string; points: string[] };

const experience: Entry[] = [
  {
    title: "[Role title]",
    org: "[Organization, e.g. a North South University office or club]",
    period: "[Start] – [Present]",
    points: ["[One sentence on what you built or ran, with a number if you have one.]"],
  },
  {
    title: "[Role title]",
    org: "[Organization]",
    period: "[Start] – [End]",
    points: ["[What you owned and what changed because of it.]"],
  },
];

const education: Entry[] = [
  {
    title: "B.Sc. in [Computer Science / CSE]",
    org: "North South University, Dhaka",
    period: "[Start year] – [Expected year]",
    points: ["CGPA: [x.xx]", "Relevant coursework: [Algorithms, Machine Learning, Databases…]"],
  },
  {
    title: "[Higher Secondary, HSC]",
    org: "[College]",
    period: "[Year]",
    points: ["[GPA / Group]"],
  },
];

const honors: { name: string; issuer: string; year: string }[] = [
  { name: "[Award or scholarship name]", issuer: "[Issuer]", year: "[Year]" },
  { name: "[Award or scholarship name]", issuer: "[Issuer]", year: "[Year]" },
];

const certifications: { name: string; issuer: string; year: string }[] = [
  { name: "[Certification name]", issuer: "[Issuer, e.g. Coursera / Google]", year: "[Year]" },
  { name: "[Certification name]", issuer: "[Issuer]", year: "[Year]" },
];

const projects: { name: string; summary: string; stack: string[]; href?: string }[] = [
  {
    name: "Administrative workflow engine",
    summary:
      "Automates multi-step approval workflows for university administration. [Add: who uses it, how many requests it handles, what it replaced.]",
    stack: ["TypeScript", "Node.js", "PostgreSQL"],
    href: "#",
  },
  {
    name: "Student web platform",
    summary:
      "A web platform actively used by thousands of students at North South University. [Add: what it does and your part.]",
    stack: ["React", "Express.js", "JWT", "Google OAuth"],
    href: "#",
  },
  {
    name: "Machine learning model",
    summary:
      "A model trained to high accuracy on [dataset / task]. [Add: the accuracy figure and how you measured it.]",
    stack: ["Python", "Keras", "Scikit-learn"],
    href: "#",
  },
];

const skills: { title: string; items: string[] }[] = [
  {
    title: "Languages",
    items: ["Python", "TypeScript", "C/C++", "Java", "Rust", "Bash", "PowerShell", "SQL", "Assembly"],
  },
  {
    title: "Frameworks & libraries",
    items: [
      "React", "Next.js", "Express.js", "FastAPI", "Flask", "Node.js", "LangChain", "Tailwind CSS",
      "React Native", "NumPy", "Pandas", "Scikit-learn", "Seaborn", "Keras", "Hugging Face",
    ],
  },
  {
    title: "Data & infrastructure",
    items: ["PostgreSQL", "REST APIs", "Docker", "CI/CD", "Cloud deployment", "System design"],
  },
  {
    title: "Security",
    items: ["JWT", "Google OAuth", "CSRF protection", "Input sanitization", "Rate limiting", "Password hashing"],
  },
  {
    title: "Tools",
    items: ["Git/GitHub", "LaTeX", "Linux", "Figma", "Adobe Illustrator"],
  },
];


function useSpy() {
  const [a, setA] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setA(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const on = () => { if (scrollY < 300) setA(""); };
    addEventListener("scroll", on, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", on); };
  }, []);
  return a;
}

// The hero card tracks the scroll 1:1 (no easing, no delay): it recedes as you leave it.
function useHeroScroll() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const on = () => el.style.setProperty("--s", String(Math.min(scrollY / (el.offsetHeight || 1), 1)));
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return ref;
}

function Card({ title, children, className = "", dark = false }: { title?: string; children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <div className={`rounded-[28px] p-7 md:p-10 ${dark ? "bg-[#1d1d1f] text-white" : "bg-white"} ${className}`}>
      {title && <h3 className={`mb-6 text-sm font-semibold ${dark ? "text-white/60" : GREY}`}>{title}</h3>}
      {children}
    </div>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-8 mt-24 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:mt-32 md:text-6xl">{children}</h2>;
}

function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <ul className="space-y-7">
      {entries.map((e, i) => (
        <li key={i}>
          <div className="flex items-baseline justify-between gap-4">
            <h4 className="text-xl font-semibold leading-tight tracking-tight">{e.title}</h4>
            <span className={`shrink-0 text-sm ${GREY}`}>{e.period}</span>
          </div>
          <p className={GREY}>{e.org}</p>
          <ul className="mt-2 space-y-1 text-[15px] leading-relaxed">{e.points.map((p, j) => <li key={j}>{p}</li>)}</ul>
        </li>
      ))}
    </ul>
  );
}

function Ledger({ items }: { items: { name: string; issuer: string; year: string }[] }) {
  return (
    <ul className="space-y-5">
      {items.map((a, i) => (
        <li key={i} className="flex justify-between gap-4">
          <span className="font-medium leading-snug">{a.name}<span className={`block text-sm font-normal ${GREY}`}>{a.issuer}</span></span>
          <span className={`text-sm ${GREY}`}>{a.year}</span>
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  const active = useSpy();
  const hero = useHeroScroll();
  const [skill, setSkill] = useState<string | null>(null);
  const [copy, setCopy] = useState<"idle" | "ok" | "fail">("idle");
  const EMAIL = "contact.avishekdutta@gmail.com";
  const usedIn = skill ? projects.filter((p) => p.stack.includes(skill)) : [];
  const copyEmail = () =>
    navigator.clipboard.writeText(EMAIL).then(
      () => { setCopy("ok"); setTimeout(() => setCopy("idle"), 2200); },
      () => { setCopy("fail"); setTimeout(() => setCopy("idle"), 3500); }
    );
  const pill = "press rounded-full px-5 py-2.5 text-[15px] font-medium";

  return (
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f] antialiased selection:bg-[#0071e3] selection:text-white"
      style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', system-ui, sans-serif" }}>
      <style>{CSS}</style>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">Skip to content</a>

      <header className="glass sticky top-0 z-50 border-b border-black/5 bg-white/70 backdrop-blur-xl backdrop-saturate-[1.8]">
        <div className="mx-auto flex h-12 max-w-[1080px] items-center justify-between gap-4 px-6 text-[13px]">
          <a href="#top" className="shrink-0 font-semibold">Avishek Dutta</a>
          <nav aria-label="Sections" className="flex gap-5 overflow-x-auto [scrollbar-width:none]">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}
                className={`shrink-0 transition-colors duration-150 ${active === id ? "text-[#1d1d1f]" : "text-[#1d1d1f]/55 hover:text-[#1d1d1f]"}`}>{label}</a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-[1080px] px-6 pb-16">
        {/* HERO */}
        <section ref={hero} className="pt-16 text-center md:pt-24">
          <div className="hero-in">
            <h1 className="bg-gradient-to-b from-[#1d1d1f] to-[#515154] bg-clip-text pb-2 text-[clamp(3.25rem,10vw,7.5rem)] font-semibold leading-[1] tracking-[-0.05em] text-transparent">
              Avishek Dutta
            </h1>
            <p className="mx-auto mt-5 max-w-[34ch] text-xl leading-snug tracking-[-0.01em] md:text-[28px]">
              Computer Science student building AI and software that thousands already use.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="#work" className={`${pill} bg-[#0071e3] text-white hover:bg-[#0077ed]`}>See my work</a>
              <a href="#contact" className={`${pill} text-[#0071e3] hover:bg-[#0071e3]/10`}>Get in touch</a>
            </div>
          </div>
          <div className="mx-auto mt-14 h-[460px] max-w-[1080px] origin-top overflow-hidden rounded-[36px] bg-gradient-to-b from-[#dfeafb] via-[#eef3fb] to-white md:h-[600px]"
            style={{ transform: "scale(calc(1 - var(--s,0) * 0.08))", opacity: "calc(1 - var(--s,0) * 0.5)" }}>
            <img src="/avishek-hero.png" alt="Portrait of Avishek Dutta in a dark suit, looking to the side" className="hero-in h-full w-full object-contain object-bottom" style={{ animationDelay: "250ms" }} />
          </div>
        </section>

        {/* ABOUT */}
        <section id="about">
          <Heading>Curious about how computing works. Building what people use.</Heading>
          <div className="grid gap-4 md:grid-cols-5">
            <Card className="md:col-span-3">
              <p className="text-xl leading-snug tracking-[-0.01em] md:text-2xl">
                I explore the foundations of computing while building practical systems: machine learning models trained to high accuracy, administrative workflow engines, and web platforms used by thousands of students at North South University.
              </p>
              <p className={`mt-5 max-w-[60ch] leading-relaxed ${GREY}`}>
                Outside of code I stay engaged with music, which sharpens my creativity, discipline, and perspective. I do my best work where research, engineering excellence, and well-rounded innovation are valued.
              </p>
              <p className={`mt-6 text-sm ${GREY}`}>Dhaka, Bangladesh</p>
            </Card>
            <img src="/avishek-3.jpg" alt="Avishek in a suit with a red tie" className="h-full min-h-[320px] w-full rounded-[28px] object-cover object-top md:col-span-2" />
            <Card dark title="Research interests" className="md:col-span-5">
              <ul className="grid gap-x-8 gap-y-3 text-2xl font-semibold tracking-[-0.02em] md:grid-cols-2 md:text-3xl">
                {interests.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </Card>
          </div>
        </section>

        {/* WORK */}
        <section id="work">
          <Heading>Selected projects.</Heading>
          <ul className="grid gap-4 md:grid-cols-3">
            {projects.map((p) => (
              <li key={p.name} className={`transition-opacity duration-200 ${skill && !p.stack.includes(skill) ? "opacity-30" : ""}`}>
                <a href={p.href} target="_blank" rel="noreferrer" className="press flex h-full flex-col justify-between gap-10 rounded-[28px] bg-white p-7 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
                  <div>
                    <h3 className="text-2xl font-semibold leading-tight tracking-[-0.02em]">{p.name}</h3>
                    <p className={`mt-3 text-[15px] leading-relaxed ${GREY}`}>{p.summary}</p>
                  </div>
                  <p className="text-sm font-medium text-[#0071e3]">{p.stack.join(", ")}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* BACKGROUND */}
        <section id="background">
          <Heading>Background.</Heading>
          <div className="grid gap-4 md:grid-cols-2">
            <Card title="Experience"><Timeline entries={experience} /></Card>
            <Card title="Education"><Timeline entries={education} /></Card>
            <Card title="Awards & recognition"><Ledger items={honors} /></Card>
            <Card title="Certifications"><Ledger items={certifications} /></Card>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <Heading>Skills & tools.</Heading>
          <p className={`mb-4 text-[15px] ${GREY}`} aria-live="polite">
            {skill
              ? usedIn.length ? `${skill} is used in: ${usedIn.map((p) => p.name).join(", ")}. See Work.` : `${skill} isn't listed on a project yet.`
              : "Select a skill to see which projects use it."}
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {skills.map((g, i) => (
              <Card key={g.title} title={g.title} className={i === 1 ? "md:row-span-2" : ""}>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <button key={s} type="button" aria-pressed={skill === s} onClick={() => setSkill(skill === s ? null : s)}
                      className={`press rounded-full px-4 py-1.5 text-[15px] ${skill === s ? "bg-[#0071e3] text-white" : "bg-[#f5f5f7] hover:bg-[#e8e8ed]"}`}>{s}</button>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <Heading>Let’s talk.</Heading>
          <Card dark className="text-center md:py-20">
            <a href={`mailto:${EMAIL}`} className="break-all text-2xl font-semibold tracking-[-0.03em] hover:text-[#2997ff] md:text-5xl">{EMAIL}</a>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button type="button" onClick={copyEmail} className={`${pill} bg-white text-[#1d1d1f] hover:bg-white/85`}>Copy email</button>
              {links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={`${pill} bg-white/10 hover:bg-white/20`}>{l.label}</a>
              ))}
            </div>
            <p role="status" className="mt-5 h-5 text-sm text-white/60">
              {copy === "ok" ? "Copied to clipboard." : copy === "fail" ? "Couldn’t copy. Use the link above instead." : ""}
            </p>
          </Card>
        </section>
      </main>

      <footer className={`mx-auto max-w-[1080px] px-6 pb-10 text-xs ${GREY}`}>© {new Date().getFullYear()} Avishek Dutta</footer>
    </div>
  );
}

