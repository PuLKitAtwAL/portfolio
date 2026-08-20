import { useEffect, useRef, useState } from 'react';
import { Menu, X, ExternalLink, Github, Linkedin, Mail, Code2, Download, FileText, ChevronRight } from 'lucide-react';

export default function Portfolio() {

  const [menuOpen, setMenuOpen] = useState(false);

  const [questionsSolved, setQuestionsSolved] = useState(0);

  const problemSolvingRef = useRef(null);

  useEffect(() => {
  const section = problemSolvingRef.current;

  if (!section) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        const target = 234;
        const duration = 1500;
        const startTime = Date.now();

        const timer = setInterval(() => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);

          setQuestionsSolved(Math.floor(progress * target));

          if (progress >= 1) {
            clearInterval(timer);
          }
        }, 30);

        observer.disconnect();
      }
    },
    { threshold: 0.5 }
  );

  observer.observe(section);

  return () => observer.disconnect();
}, []);

  const skills = [
    'C++',
    'DSA',
    'HTML',
    'CSS',
    'JavaScript',
    'SQL',
    'React',
    'GitHub',
    'MySQL',
  ];

  const projects = [
    {
      title: 'Path Master – Visual Maze Solving System',
      description:
      'Built a C++ pathfinding visualizer with SDL3 featuring BFS, Dijkstra, and A* on randomly generated weighted mazes, with animated search and path visualization.',
      tech: 'C++, SDL3, BFS, Dijkstra, A*',
      github: 'https://github.com/PuLKitAtwAL/PathMaster',
    },
    {
      title: 'Blog Web Application',
      description:
        'Developed a blog platform using PHP and MySQL with authentication, CRUD blog posting, image uploads, full post viewing, and a contact form.',
      tech: 'PHP, MySQL, HTML, CSS',
      github: 'https://github.com/PuLKitAtwAL/Blog-app',
      live: '',
    },
  ];

  const certifications = [
      'Cloud Computing – NPTEL (IIT Kharagpur), Jan–Apr 2025',
      'Introduction to Databases – Meta, 2025',
      'IBM SQL: A Practical Introduction for Querying Databases',
  ];

  const codingProfiles = [
    {
      name: 'GitHub',
      link: 'https://github.com/PuLKitAtwAL',
      icon: Github,
    },
    {
      name: 'LeetCode',
      link: 'https://leetcode.com/u/PulkitAtwal/',
      icon: Code2,
    },
    {
      name: 'LinkedIn',
      link: 'https://www.linkedin.com/in/pulkit-atwal-b69561291/',
      icon: Linkedin,
    },
  ];

  const navItems = [
    ['about', 'About'],
    ['skills', 'Skills'],
    ['projects', 'Projects'],
    ['education', 'Education'],
    ['certifications', 'Certifications'],
    ['profiles', 'Profiles'],
    ['contact', 'Contact'],
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-400 selection:text-slate-950">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.12),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.10),transparent_30%)]" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="text-xl font-bold tracking-wide transition hover:text-cyan-400">
            Pulkit Atwal
          </a>

          <nav className="hidden items-center gap-6 text-sm md:flex">
            {navItems.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="transition hover:text-cyan-400">
                {label}
              </a>
            ))}
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl border border-white/10 p-2 transition hover:border-cyan-400/50 hover:text-cyan-400 md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-slate-950/95 px-6 py-4 md:hidden">
            <nav className="flex flex-col gap-4 text-sm">
              {navItems.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className="transition hover:text-cyan-400"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        <section className="mx-auto grid min-h-[92vh] max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2">
          <div className="space-y-7">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Computer Science Undergraduate</p>
            <h1 className="text-4xl font-black leading-tight md:text-6xl">
              Building strong fundamentals, one <span className="text-cyan-400">project</span> at a time.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              I’m a Computer Science student at Chandigarh University with a strong interest in problem-solving and software development. I work with C++, DSA, SQL, and frontend technologies, and enjoy building practical projects that turn concepts into working solutions.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition duration-300 hover:scale-105"
              >
                View Projects <ChevronRight size={18} />
              </a>
              <a
                href="/Pulkit-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 px-5 py-3 font-semibold transition duration-300 hover:border-cyan-400 hover:text-cyan-400"
              >
                <FileText size={18} /> View Resume
              </a>
              <a
                href="/Pulkit-Resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 px-5 py-3 font-semibold transition duration-300 hover:border-cyan-400 hover:text-cyan-400"
              >
                <Download size={18} /> Download Resume
              </a>
            </div>

            <div className="flex flex-wrap gap-4 pt-2 text-sm text-slate-400">
              <span className="rounded-full border border-white/10 px-4 py-2">Open to internships</span>
              <span className="rounded-full border border-white/10 px-4 py-2">Problem Solving</span>
              <span className="rounded-full border border-white/10 px-4 py-2">Frontend Basics</span>
            </div>
          </div>

          <div>
            <div className="relative mx-auto max-w-md rounded-[2rem] border border-cyan-400/20 bg-white/5 p-6 shadow-2xl shadow-cyan-500/10 backdrop-blur">
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-cyan-400/15 blur-2xl" />
              <div className="absolute -bottom-8 -left-6 h-24 w-24 rounded-full bg-blue-500/15 blur-2xl" />

              <div className="relative rounded-[1.5rem] border border-white/10 bg-slate-900 p-8 text-center">
                <>
                  <div
  className="mx-auto h-32 w-32 cursor-pointer overflow-hidden rounded-full border border-cyan-400/30 shadow-lg shadow-cyan-500/10 transition duration-300 hover:scale-105 hover:border-cyan-400"
>
  <img
    src="/profile.jpg"
    alt="Pulkit Atwal"
    className="h-full w-full scale-126 -translate-x-4 object-cover"
  />
</div>

                  <div className="mx-auto hidden h-32 w-32 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-4xl font-bold text-cyan-300 shadow-lg shadow-cyan-500/10">
                    PA
                  </div>
                </>
                <h2 className="mt-6 text-2xl font-bold">Pulkit Atwal</h2>
                <p className="mt-2 text-sm text-slate-400">Aspiring Software Developer</p>
                <p className="mt-5 text-sm leading-7 text-slate-300">
                  Focused on strengthening programming, DSA, and development skills through hands-on projects, coding practice, and continuous learning.
                </p>
                <div className="mt-6 flex justify-center gap-3">
                  <a
                    href="mailto:pulkitatwal99016@gmail.com"
                    className="rounded-xl border border-white/10 p-3 transition hover:border-cyan-400/50 hover:text-cyan-400"
                  >
                    <Mail size={18} />
                  </a>
                  <a
                    href="https://github.com/PuLKitAtwAL"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-white/10 p-3 transition hover:border-cyan-400/50 hover:text-cyan-400"
                  >
                    <Github size={18} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/pulkit-atwal-b69561291/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-white/10 p-3 transition hover:border-cyan-400/50 hover:text-cyan-400"
                  >
                    <Linkedin size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-8 md:grid-cols-[1fr_1.3fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">About</p>
              <h3 className="mt-3 text-3xl font-bold">A little about me</h3>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-300 shadow-xl transition duration-300 hover:border-cyan-400/30">
              <p className="leading-8">
                I enjoy understanding how things work and turning that understanding into practical software. My current focus is on strengthening my problem-solving skills through DSA and C++, while building projects that give me hands-on experience with real development. I’m also exploring frontend technologies and working with SQL to broaden my software development skills.
              </p>
            </div>
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Skills</p>
          <h3 className="mt-3 text-3xl font-bold">Tech I work with</h3>
          <div className="mt-8 flex flex-wrap gap-4">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300 transition duration-300 hover:-translate-y-1 hover:bg-cyan-400/15"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section
  ref={problemSolvingRef}
  className="mx-auto max-w-6xl px-6 py-6"
>
  <p className="text-sm font-medium tracking-[0.35em] text-cyan-400">
    PROBLEM SOLVING
  </p>

  <h2 className="mt-4 text-3xl font-bold text-white">
    Problem Solving Stats
  </h2>

  <div className="mt-8">
    <p className="mb-3 text-sm text-slate-300">
      Questions Solved
    </p>

    <a
      href="https://codolio.com/profile/PxLkiT/problemSolving"
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-36 w-36 flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 text-center shadow-lg transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-cyan-400/5"
    >
      <p className="text-4xl font-black text-cyan-400">
        {questionsSolved}+
      </p>

      <p className="mt-3 text-xs font-medium text-cyan-400">
        View More →
      </p>
    </a>
  </div>
</section>

        <section id="projects" className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Projects</p>
          <h3 className="mt-3 text-3xl font-bold">Things I’ve built</h3>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <div
                key={project.title}
                className="group rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <h4 className="text-xl font-semibold">{project.title}</h4>
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
                    Project
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>
                <p className="mt-4 text-sm text-cyan-300">Tech Stack: {project.tech}</p>
                <div className="mt-6 flex flex-wrap gap-3 text-sm">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 transition hover:bg-slate-800 hover:text-cyan-400"
                  >
                    <Github size={16} /> Code
                  </a>
                  {project.live && (
  <a
    href={project.live}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 transition hover:border-cyan-400 hover:text-cyan-400"
  >
    <ExternalLink size={16} /> Live Demo
  </a>
)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="education" className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Education</p>
          <h3 className="mt-3 text-3xl font-bold">My academic background</h3>
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl text-slate-300 transition duration-300 hover:border-cyan-400/30">
            <h4 className="text-xl font-semibold text-slate-100">Chandigarh University</h4>
            <p className="mt-2">Bachelor of Engineering in Computer Science</p>
            <p className="mt-1 text-sm text-slate-400">2023 – 2027</p>
          </div>
        </section>

        <section id="certifications" className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Certifications</p>
          <h3 className="mt-3 text-3xl font-bold">Learning milestones</h3>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {certifications.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-slate-300 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section id="profiles" className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Profiles</p>
          <h3 className="mt-3 text-3xl font-bold">Find me online</h3>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {codingProfiles.map((profile) => {
              const Icon = profile.icon;
              return (
                <a
                  key={profile.name}
                  href={profile.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-5 text-slate-200 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:text-cyan-400"
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} />
                    <span>{profile.name}</span>
                  </div>
                  <ExternalLink size={16} />
                </a>
              );
            })}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-6 py-16">
          <div className="rounded-3xl border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 to-slate-800 p-8 shadow-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Contact</p>
            <h3 className="mt-3 text-3xl font-bold">Let’s connect</h3>
            <p className="mt-4 max-w-2xl text-slate-300">
              I’m actively looking for internship opportunities, collaborative projects, and chances to learn from real software development environments.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <a href="mailto:pulkitatwal99016@gmail.com" className="rounded-2xl border border-white/10 bg-slate-950/30 p-4 transition hover:border-cyan-400/40">
                <p className="text-sm text-slate-400">Email</p>
                <p className="mt-1 text-slate-100">pulkitatwal99016@gmail.com</p>
              </a>
              <a href="https://github.com/PuLKitAtwAL" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-white/10 bg-slate-950/30 p-4 transition hover:border-cyan-400/40">
                <p className="text-sm text-slate-400">GitHub</p>
                <p className="mt-1 text-slate-100">github.com/PuLKitAtwAL</p>
              </a>
              <a href="https://www.linkedin.com/in/pulkit-atwal-b69561291/" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-white/10 bg-slate-950/30 p-4 transition hover:border-cyan-400/40">
                <p className="text-sm text-slate-400">LinkedIn</p>
                <p className="mt-1 text-slate-100">linkedin.com/in/pulkit-atwal-b69561291</p>
              </a>
              <a href="https://leetcode.com/u/PulkitAtwal/" target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-white/10 bg-slate-950/30 p-4 transition hover:border-cyan-400/40">
                <p className="text-sm text-slate-400">LeetCode</p>
                <p className="mt-1 text-slate-100">leetcode.com/u/PulkitAtwal</p>
              </a>
            </div>
          </div>
        </section>
            </main>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center text-sm text-slate-400 md:flex-row md:text-left">
          <p>© 2026 Pulkit Atwal. Built with React.</p>
          <div className="flex items-center gap-4">
            <a href="https://github.com/PuLKitAtwAL" target="_blank" rel="noopener noreferrer" className="transition hover:text-cyan-400">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/pulkit-atwal-b69561291/" target="_blank" rel="noopener noreferrer" className="transition hover:text-cyan-400">
              LinkedIn
            </a>
            <a href="mailto:pulkitatwal99016@gmail.com" className="transition hover:text-cyan-400">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}