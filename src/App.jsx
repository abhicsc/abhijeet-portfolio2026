import { useEffect } from "react";
import { initializePortfolio } from "./portfolioEffects.js";

export default function App() {
  useEffect(() => {
    initializePortfolio();
  }, []);

  return (
    <>
      <div>
          {/* Top Scroll Progress Bar */}
          <div id="scroll-progress" aria-hidden="true"></div>
      
          {/* Custom Magnetic Cursor */}
          <div id="cursor-glow" aria-hidden="true"></div>
      
          {/* Interactive 3D Background Canvas */}
          <canvas id="bg-canvas" aria-hidden="true"></canvas>
      
          {/* Floating 3D Scene Control Pill (Bottom-Right) */}
          <div
            className="fixed bottom-5 right-5 z-40 glass-card rounded-full px-3 py-2 flex items-center gap-2 border border-white/10 shadow-2xl"
          >
            <span className="text-[11px] font-medium text-slate-400 px-1 hidden sm:inline"
              >Theme</span
            >
            <button
              data-theme-btn="cyan"
              title="Cyber Cyan"
              className="theme-dot w-5 h-5 rounded-full bg-sky-400 ring-2 ring-white/80 transition-transform hover:scale-110"
            ></button>
            <button
              data-theme-btn="violet"
              title="Neon Violet"
              className="theme-dot w-5 h-5 rounded-full bg-violet-400 opacity-70 hover:opacity-100 transition-transform hover:scale-110"
            ></button>
            <button
              data-theme-btn="emerald"
              title="Emerald Matrix"
              className="theme-dot w-5 h-5 rounded-full bg-emerald-400 opacity-70 hover:opacity-100 transition-transform hover:scale-110"
            ></button>
            <span className="w-px h-4 bg-white/15 mx-0.5"></span>
            <button
              id="toggle-3d-btn"
              title="Pause/Play 3D Motion"
              className="p-1.5 rounded-full text-slate-200 hover:bg-white/10 transition-colors"
              aria-label="Pause or play 3D background"
            >
              <svg
                id="icon-pause"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <svg
                id="icon-play"
                className="w-4 h-4 hidden"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </button>
          </div>
      
          {/* Floating Notification Toast */}
          <div
            id="toast"
            className="fixed bottom-20 right-5 z-50 hidden transform transition-all duration-300 translate-y-4 opacity-0"
          >
            <div
              className="glass-card border-emerald-400/50 text-slate-100 px-5 py-3 rounded-xl flex items-center gap-3 shadow-lg"
            >
              <svg
                className="w-5 h-5 text-emerald-400 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span id="toast-message" className="text-sm font-medium"
                >Action completed!</span
              >
            </div>
          </div>
      
          {/* Navigation Bar */}
          <header
            className="fixed top-0 left-0 right-0 z-40 border-b border-white/5 bg-space/75 backdrop-blur-xl"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16 md:h-20">
                <a
                  href="#home"
                  className="font-display font-bold text-xl tracking-tight flex items-center gap-2 group"
                >
                  <span
                    className="w-9 h-9 rounded-lg btn-glow flex items-center justify-center text-space font-bold text-sm group-hover:scale-105 transition-transform"
                  >
                    AS
                  </span>
                  <span className="hidden sm:inline text-slate-100"
                    >Abhijeet<span className="text-accent">.Sharma</span></span
                  >
                </a>
      
                <nav
                  className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300"
                >
                  <a
                    href="#home"
                    className="nav-link relative hover:text-accent transition-colors active"
                    >Home</a
                  >
                  <a
                    href="#about"
                    className="nav-link relative hover:text-accent transition-colors"
                    >About</a
                  >
                  <a
                    href="#experience"
                    className="nav-link relative hover:text-accent transition-colors"
                    >Experience</a
                  >
                  <a
                    href="#skills"
                    className="nav-link relative hover:text-accent transition-colors"
                    >Skills</a
                  >
                  <a
                    href="#projects"
                    className="nav-link relative hover:text-accent transition-colors"
                    >Projects</a
                  >
                  <a
                    href="#contact"
                    className="nav-link relative hover:text-accent transition-colors"
                    >Contact</a
                  >
                </nav>
      
                <button
                  id="mobile-menu-btn"
                  aria-label="Toggle Menu"
                  className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
      
            <div
              id="mobile-menu"
              className="hidden md:hidden border-t border-white/10 bg-space/95 backdrop-blur-xl"
            >
              <nav
                className="flex flex-col px-4 py-4 space-y-2 text-sm font-medium text-slate-300"
              >
                <a
                  href="#home"
                  className="mobile-nav-link px-3 py-2.5 rounded-lg hover:bg-white/5 hover:text-accent transition-colors"
                  >Home</a
                >
                <a
                  href="#about"
                  className="mobile-nav-link px-3 py-2.5 rounded-lg hover:bg-white/5 hover:text-accent transition-colors"
                  >About</a
                >
                <a
                  href="#experience"
                  className="mobile-nav-link px-3 py-2.5 rounded-lg hover:bg-white/5 hover:text-accent transition-colors"
                  >Experience</a
                >
                <a
                  href="#skills"
                  className="mobile-nav-link px-3 py-2.5 rounded-lg hover:bg-white/5 hover:text-accent transition-colors"
                  >Skills</a
                >
                <a
                  href="#projects"
                  className="mobile-nav-link px-3 py-2.5 rounded-lg hover:bg-white/5 hover:text-accent transition-colors"
                  >Projects</a
                >
                <a
                  href="#contact"
                  className="mobile-nav-link px-3 py-2.5 rounded-lg hover:bg-white/5 hover:text-accent transition-colors"
                  >Contact</a
                >
              </nav>
            </div>
          </header>
      
          <main className="relative z-10">
            {/* 1. HERO SECTION */}
            <section
              id="home"
              className="min-h-screen flex items-center pt-24 pb-16 px-4 sm:px-6 lg:px-8"
            >
              <div className="max-w-7xl mx-auto w-full">
                <div className="max-w-3xl">
                  <div
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card text-xs font-medium text-accent mb-6"
                  >
                    <span
                      className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"
                    ></span>
                    <span>Noida, India &bull; Available for Opportunities</span>
                  </div>
      
                  <h1
                    className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-tight text-white mb-4"
                  >
                    Hi, I'm <span className="text-gradient">Abhijeet Sharma</span>
                  </h1>
      
                  <h2
                    className="font-display text-xl sm:text-2xl lg:text-3xl font-medium text-slate-300 mb-6 min-h-[2.25rem]"
                  >
                    <span id="typing-role" className="text-accent"
                      >Frontend Developer</span
                    ><span className="typing-cursor" aria-hidden="true"></span>
                  </h2>
      
                  <p
                    className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl mb-8"
                  >
                    Crafting responsive, accessible, and high-performance web
                    experiences with React.js, Redux, Tailwind CSS, and modern
                    frontend architecture.
                  </p>
      
                  {/* CTA Buttons */}
                  <div className="flex flex-wrap items-center gap-4 mb-12">
                    <a
                      href="#projects"
                      className="btn-glow px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white inline-flex items-center gap-2 interactive-target"
                    >
                      Explore Projects
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </a>
      
                    <button
                      id="open-resume-btn"
                      className="glass-card px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-200 hover:text-accent transition-colors inline-flex items-center gap-2 interactive-target"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      Resume Summary
                    </button>
                    <a
                      href={`${import.meta.env.BASE_URL}abhijeet.pdf`}
                      download="abhijeet.pdf"
                      className="glass-card px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-200 hover:text-accent transition-colors inline-flex items-center gap-2 interactive-target"
                      aria-label="Download Abhijeet Sharma's CV"
                    >
                      Download CV
                    </a>
      
                    <a
                      href="#contact"
                      className="glass-card px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-200 hover:text-accent transition-colors inline-flex items-center gap-2 interactive-target"
                    >
                      Let's Connect
                    </a>
      
                    <div className="flex items-center gap-3 ml-0 sm:ml-1">
                      <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="glass-card p-3 rounded-xl text-slate-300 hover:text-accent transition-all hover:-translate-y-1 interactive-target"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path
                            d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                          />
                        </svg>
                      </a>
                      <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="glass-card p-3 rounded-xl text-slate-300 hover:text-accent transition-all hover:-translate-y-1 interactive-target"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path
                            d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
      
                  {/* Animated Stats Strip */}
                  <div
                    className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl"
                  >
                    <div className="glass-card rounded-2xl p-4 text-center">
                      <div
                        className="font-display font-bold text-2xl sm:text-3xl text-gradient stat-counter"
                        data-target="14"
                        data-suffix="+"
                      >
                        0
                      </div>
                      <div className="text-xs text-slate-400 mt-1">Months Experience</div>
                    </div>
                    <div className="glass-card rounded-2xl p-4 text-center">
                      <div
                        className="font-display font-bold text-2xl sm:text-3xl text-gradient stat-counter"
                        data-target="4"
                        data-suffix="+"
                      >
                        0
                      </div>
                      <div className="text-xs text-slate-400 mt-1">Featured Projects</div>
                    </div>
                    <div className="glass-card rounded-2xl p-4 text-center">
                      <div
                        className="font-display font-bold text-2xl sm:text-3xl text-gradient stat-counter"
                        data-target="15"
                        data-suffix="+"
                      >
                        0
                      </div>
                      <div className="text-xs text-slate-400 mt-1">Technologies</div>
                    </div>
                    <div className="glass-card rounded-2xl p-4 text-center">
                      <div
                        className="font-display font-bold text-2xl sm:text-3xl text-gradient stat-counter"
                        data-target="100"
                        data-suffix="%"
                      >
                        0
                      </div>
                      <div className="text-xs text-slate-400 mt-1">Responsive Focus</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
      
            {/* 2. ABOUT & EDUCATION */}
            <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <div className="reveal mb-12">
                  <p
                    className="text-accent font-medium text-sm uppercase tracking-widest mb-2"
                  >
                    Overview
                  </p>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
                    About &amp; Education
                  </h2>
                </div>
      
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                  <div
                    className="lg:col-span-3 glass-card tilt-card rounded-2xl p-6 sm:p-8 reveal"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                          />
                        </svg>
                      </div>
                      <h3 className="font-display font-semibold text-xl text-white">
                        Professional Summary
                      </h3>
                    </div>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      I am a passionate Frontend &amp; Full-Stack Web Developer
                      specializing in building modern, scalable, and user-centric web
                      applications. With hands-on expertise in{" "}
                      <span className="text-accent font-medium">React.js</span>,{" "}
                      <span className="text-accent font-medium">Redux</span>,{" "}
                      <span className="text-accent font-medium">Tailwind CSS</span>, and{" "}
                      <span className="text-accent font-medium">RESTful APIs</span>, I
                      focus on clean architecture and smooth performance across all
                      devices.
                    </p>
                    <p className="text-slate-400 leading-relaxed">
                      I also leverage AI-assisted development tools like{" "}
                      <span className="text-accent2 font-medium">ChatGPT</span> and{" "}
                      <span className="text-accent2 font-medium">Google Gemini</span> for
                      code optimization and debugging while maintaining high
                      engineering quality.
                    </p>
                  </div>
      
                  <div
                    className="lg:col-span-2 glass-card tilt-card rounded-2xl p-6 sm:p-8 reveal flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-5">
                        <div
                          className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent2"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 14l9-5-9-5-9 5 9 5z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                            />
                          </svg>
                        </div>
                        <h3 className="font-display font-semibold text-xl text-white">
                          Education
                        </h3>
                      </div>
                      <h4 className="font-display font-bold text-lg text-white mb-1">
                        Master of Computer Applications (MCA)
                      </h4>
                      <p className="text-accent font-medium text-sm mb-3">
                        Durga Soren University (DSU)
                      </p>
                      <div className="flex flex-wrap gap-2 text-xs text-slate-300">
                        <span
                          className="px-3 py-1 rounded-full bg-white/5 border border-white/10"
                          >Deoghar, Jharkhand</span
                        >
                        <span
                          className="px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/30 text-emerald-400"
                          >July 2026</span
                        >
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
      
            {/* 3. EXPERIENCE */}
            <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <div className="reveal mb-12">
                  <p
                    className="text-accent font-medium text-sm uppercase tracking-widest mb-2"
                  >
                    Career Journey
                  </p>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
                    Work Experience
                  </h2>
                </div>
      
                <div className="relative pl-6 sm:pl-10 border-l-2 border-white/15">
                  <span
                    className="absolute -left-[11px] top-6 w-5 h-5 rounded-full bg-space border-2 border-accent shadow-[0_0_15px_var(--accent)]"
                  ></span>
      
                  <div className="glass-card tilt-card rounded-2xl p-6 sm:p-8 reveal">
                    <div
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6"
                    >
                      <div>
                        <h3 className="font-display font-bold text-2xl text-white">
                          Frontend Developer Intern
                        </h3>
                        <p className="text-accent font-medium text-lg">Cybite</p>
                      </div>
                      <div className="flex flex-wrap gap-2 text-xs sm:text-sm">
                        <span
                          className="px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-accent2 font-medium"
                          >Sep 2024 – Nov 2025</span
                        >
                        <span
                          className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300"
                          >Remote</span
                        >
                      </div>
                    </div>
      
                    <ul
                      className="space-y-3.5 text-slate-300 text-sm sm:text-base leading-relaxed"
                    >
                      <li className="flex items-start gap-3">
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                        ></span>
                        <span
                          >Engineered responsive and accessible web interfaces using
                          React.js, HTML, CSS, and JavaScript, ensuring cross-browser
                          compatibility and optimal performance across desktop,
                          tablet, and mobile devices.</span
                        >
                      </li>
                      <li className="flex items-start gap-3">
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                        ></span>
                        <span
                          >Implemented modern JavaScript frameworks including React
                          hooks, Redux for state management, and component-based
                          architecture to build scalable and maintainable web
                          applications.</span
                        >
                      </li>
                      <li className="flex items-start gap-3">
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-accent2 shrink-0"
                        ></span>
                        <span
                          >Collaborated with cross-functional teams using Git/GitHub
                          for version control, participating in code reviews and
                          implementing feedback to improve code quality and
                          development workflows.</span
                        >
                      </li>
                      <li className="flex items-start gap-3">
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"
                        ></span>
                        <span
                          >Optimized website performance through code splitting, lazy
                          loading, and efficient DOM manipulation, reducing page load
                          times and improving user experience metrics.</span
                        >
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
      
            {/* 4. INTERACTIVE SKILLS */}
            <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <div
                  className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 reveal"
                >
                  <div>
                    <p
                      className="text-accent font-medium text-sm uppercase tracking-widest mb-2"
                    >
                      Tech Stack
                    </p>
                    <h2
                      className="font-display font-bold text-3xl sm:text-4xl text-white"
                    >
                      Technical Skills
                    </h2>
                  </div>
                  {/* Skill Tabs */}
                  <div className="flex flex-wrap gap-2 text-xs sm:text-sm font-medium">
                    <button
                      data-skill-tab="all"
                      className="skill-tab-btn btn-glow px-4 py-2 rounded-xl text-white"
                    >
                      All
                    </button>
                    <button
                      data-skill-tab="frontend"
                      className="skill-tab-btn glass-card px-4 py-2 rounded-xl text-slate-300 hover:text-white"
                    >
                      Frontend
                    </button>
                    <button
                      data-skill-tab="tools"
                      className="skill-tab-btn glass-card px-4 py-2 rounded-xl text-slate-300 hover:text-white"
                    >
                      Tools &amp; AI
                    </button>
                  </div>
                </div>
      
                <div
                  id="skills-grid"
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {/* Programming Languages */}
                  <div
                    data-skill-group="frontend"
                    className="skill-card glass-card tilt-card rounded-2xl p-6 reveal"
                  >
                    <h3
                      className="font-display font-semibold text-lg text-white mb-4 flex items-center gap-2"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-accent"></span>
                      Programming Languages
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-xs text-slate-300 mb-1">
                          <span>JavaScript</span><span>90%</span>
                        </div>
                        <div
                          className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden"
                        >
                          <div className="skill-bar-fill" data-level="90%"></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-slate-300 mb-1">
                          <span>HTML</span><span>95%</span>
                        </div>
                        <div
                          className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden"
                        >
                          <div className="skill-bar-fill" data-level="95%"></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-slate-300 mb-1">
                          <span>CSS</span><span>92%</span>
                        </div>
                        <div
                          className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden"
                        >
                          <div className="skill-bar-fill" data-level="92%"></div>
                        </div>
                      </div>
                    </div>
                  </div>
      
                  {/* Frameworks & Libraries */}
                  <div
                    data-skill-group="frontend"
                    className="skill-card glass-card tilt-card rounded-2xl p-6 reveal"
                  >
                    <h3
                      className="font-display font-semibold text-lg text-white mb-4 flex items-center gap-2"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-accent2"></span>
                      Frameworks &amp; Libraries
                    </h3>
                    <div className="space-y-3 mb-4">
                      <div>
                        <div className="flex justify-between text-xs text-slate-300 mb-1">
                          <span>ReactJS &amp; Redux</span><span>90%</span>
                        </div>
                        <div
                          className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden"
                        >
                          <div className="skill-bar-fill" data-level="90%"></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-slate-300 mb-1">
                          <span>Tailwind CSS / Bootstrap</span><span>92%</span>
                        </div>
                        <div
                          className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden"
                        >
                          <div className="skill-bar-fill" data-level="92%"></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-slate-300 mb-1">
                          <span>Node.js &amp; Express.js</span><span>76%</span>
                        </div>
                        <div
                          className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden"
                        >
                          <div className="skill-bar-fill" data-level="76%"></div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <span
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200"
                        >ReactJS</span
                      >
                      <span
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200"
                        >Redux</span
                      >
                      <span
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200"
                        >Node.js</span
                      >
                      <span
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200"
                        >Express.js</span
                      >
                      <span
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200"
                        >Bootstrap</span
                      >
                      <span
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200"
                        >Tailwind CSS</span
                      >
                    </div>
                  </div>
      
                  {/* Developer Tools */}
                  <div
                    data-skill-group="tools"
                    className="skill-card glass-card tilt-card rounded-2xl p-6 reveal"
                  >
                    <h3
                      className="font-display font-semibold text-lg text-white mb-4 flex items-center gap-2"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                      Developer Tools
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-5">
                      <span
                        className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-200 hover:border-accent/50 transition-colors"
                        >VS Code</span
                      >
                      <span
                        className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-200 hover:border-accent/50 transition-colors"
                        >Git</span
                      >
                      <span
                        className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-200 hover:border-accent/50 transition-colors"
                        >GitHub</span
                      >
                      <span
                        className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-200 hover:border-accent/50 transition-colors"
                        >npm</span
                      >
                      <span
                        className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-200 hover:border-accent/50 transition-colors"
                        >Webpack</span
                      >
                    </div>
                    <h4 className="font-display font-medium text-sm text-slate-300 mb-2">
                      AI Tools
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <span
                        className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-accent2"
                        >ChatGPT</span
                      >
                      <span
                        className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-accent"
                        >Google Gemini</span
                      >
                    </div>
                  </div>
      
                  {/* Core Competencies */}
                  <div
                    data-skill-group="frontend"
                    className="skill-card glass-card tilt-card rounded-2xl p-6 md:col-span-2 lg:col-span-3 reveal"
                  >
                    <h3
                      className="font-display font-semibold text-lg text-white mb-4 flex items-center gap-2"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-accent"></span> Core
                      Competencies
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div
                        className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-200"
                      >
                        Responsive Web Design
                      </div>
                      <div
                        className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-200"
                      >
                        RESTful APIs
                      </div>
                      <div
                        className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-200"
                      >
                        Frontend Architecture
                      </div>
                      <div
                        className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-200"
                      >
                        UI/UX Implementation
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
      
            {/* 5. PROJECTS WITH CASE-STUDY MODALS */}
            <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <div
                  className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 reveal"
                >
                  <div>
                    <p
                      className="text-accent font-medium text-sm uppercase tracking-widest mb-2"
                    >
                      Featured Work
                    </p>
                    <h2
                      className="font-display font-bold text-3xl sm:text-4xl text-white"
                    >
                      Projects
                    </h2>
                    <p className="text-slate-400 text-sm mt-1">
                      Click any project card to open its interactive case study.
                    </p>
                  </div>
      
                  <div className="flex flex-wrap gap-2 text-xs sm:text-sm font-medium">
                    <button
                      data-filter="all"
                      className="filter-btn btn-glow px-4 py-2 rounded-xl text-white transition-all"
                    >
                      All
                    </button>
                    <button
                      data-filter="react"
                      className="filter-btn glass-card px-4 py-2 rounded-xl text-slate-300 hover:text-white transition-all"
                    >
                      React &amp; State
                    </button>
                    <button
                      data-filter="ui"
                      className="filter-btn glass-card px-4 py-2 rounded-xl text-slate-300 hover:text-white transition-all"
                    >
                      UI/UX &amp; Design
                    </button>
                    <button
                      data-filter="fullstack"
                      className="filter-btn glass-card px-4 py-2 rounded-xl text-slate-300 hover:text-white transition-all"
                    >
                      Full Stack
                    </button>
                  </div>
                </div>
      
                <div id="projects-grid" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Cards populated cleanly via JS so modal data stays single-source-of-truth */}
                </div>
              </div>
            </section>
      
            {/* 6. CONTACT SECTION */}
            <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <div className="reveal mb-12">
                  <p
                    className="text-accent font-medium text-sm uppercase tracking-widest mb-2"
                  >
                    Get In Touch
                  </p>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
                    Contact Me
                  </h2>
                </div>
      
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-4 reveal">
                    <div
                      className="glass-card rounded-2xl p-6 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div
                          className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent shrink-0"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-slate-400">Email</p>
                          <p
                            className="text-sm sm:text-base font-medium text-white truncate"
                          >
                            abhijeetsharma799@gmail.com
                          </p>
                        </div>
                      </div>
                      <button
                        data-copy="abhijeetsharma799@gmail.com"
                        className="copy-btn px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-accent transition-colors shrink-0 interactive-target"
                      >
                        Copy
                      </button>
                    </div>
      
                    <div
                      className="glass-card rounded-2xl p-6 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent2 shrink-0"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                            />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs text-slate-400">Phone</p>
                          <p className="text-sm sm:text-base font-medium text-white">
                            +91-7004923551
                          </p>
                        </div>
                      </div>
                      <button
                        data-copy="+91-7004923551"
                        className="copy-btn px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-accent2 transition-colors shrink-0 interactive-target"
                      >
                        Copy
                      </button>
                    </div>
      
                    <div className="glass-card rounded-2xl p-6 flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400 shrink-0"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Location</p>
                        <p className="text-sm sm:text-base font-medium text-white">
                          Noida, India
                        </p>
                      </div>
                    </div>
                  </div>
      
                  <form
                    id="contact-form"
                    className="glass-card rounded-2xl p-6 sm:p-8 space-y-5 reveal"
                    noValidate
                  >
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-slate-300 mb-1.5"
                        >Your Name</label
                      >
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="Jane Doe"
                        className="w-full px-4 py-3 rounded-xl bg-space/75 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-slate-300 mb-1.5"
                        >Email Address</label
                      >
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="jane@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-space/75 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-slate-300 mb-1.5"
                        >Message</label
                      >
                      <textarea
                        id="message"
                        rows="4"
                        required
                        placeholder="Let's build something awesome together..."
                        className="w-full px-4 py-3 rounded-xl bg-space/75 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-accent transition-colors resize-none"
                      ></textarea>
                    </div>
                    <p id="form-error" className="text-xs text-rose-400 hidden"></p>
                    <button
                      type="submit"
                      className="btn-glow w-full py-3.5 rounded-xl font-semibold text-white text-sm sm:text-base interactive-target"
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </section>
      
            <footer
              className="border-t border-white/10 bg-space/80 backdrop-blur-md py-8 px-4 sm:px-6 lg:px-8"
            >
              <div
                className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400"
              >
                <p>
                  &copy; <span id="year">2026</span>{" "}
                  <span className="text-slate-200 font-medium">Abhijeet Sharma</span>. All
                  rights reserved.
                </p>
                <div className="flex items-center gap-5">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                    >LinkedIn</a
                  >
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                    >GitHub</a
                  >
                </div>
              </div>
            </footer>
          </main>
      
          {/* Project Case-Study Modal */}
          <div
            id="project-modal"
            className="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/70"
          >
            <div
              className="glass-card rounded-2xl max-w-2xl w-full p-6 sm:p-8 border border-white/15 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <button
                id="close-modal-btn"
                aria-label="Close modal"
                className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
              <div
                id="modal-badge"
                className="inline-block text-xs font-medium text-accent bg-white/5 border border-white/10 px-3 py-1 rounded-full mb-3"
              ></div>
              <h3
                id="modal-title"
                className="font-display font-bold text-2xl sm:text-3xl text-white mb-3"
              ></h3>
              <p
                id="modal-summary"
                className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5"
              ></p>
              <a
                id="modal-live-link"
                className="hidden btn-glow px-5 py-2.5 rounded-xl text-sm font-semibold text-white inline-flex items-center gap-2 mb-6"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Live Demo &rarr;
              </a>
              <h4
                className="font-display font-semibold text-sm uppercase tracking-wider text-accent mb-3"
              >
                Key Highlights &amp; Architecture
              </h4>
              <ul
                id="modal-highlights"
                className="space-y-2.5 text-sm text-slate-300 mb-6"
              ></ul>
              <div id="modal-tags" className="flex flex-wrap gap-2 mb-6"></div>
              <div
                className="flex items-center justify-between pt-4 border-t border-white/10"
              >
                <button
                  id="prev-project-btn"
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs sm:text-sm font-medium text-slate-200 transition-colors"
                >
                  &larr; Previous
                </button>
                <button
                  id="next-project-btn"
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs sm:text-sm font-medium text-slate-200 transition-colors"
                >
                  Next &rarr;
                </button>
              </div>
            </div>
          </div>
      
          {/* Quick Resume Summary Modal */}
          <div
            id="resume-modal"
            className="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/70"
          >
            <div
              className="glass-card rounded-2xl max-w-2xl w-full p-6 sm:p-8 border border-white/15 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <button
                id="close-resume-btn"
                aria-label="Close resume summary"
                className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
              <h3 className="font-display font-bold text-2xl text-white mb-1">
                Abhijeet Sharma
              </h3>
              <p className="text-accent text-sm mb-4">
                Frontend Developer Intern &bull; MCA Candidate (July 2026) &bull;
                Noida, India
              </p>
              <div className="space-y-4 text-sm text-slate-300">
                <div>
                  <h4 className="font-semibold text-white mb-1">Experience</h4>
                  <p>
                    <strong>Cybite</strong> (Remote) — Frontend Developer Intern (Sep
                    2024 – Nov 2025)
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Education</h4>
                  <p>
                    <strong>Durga Soren University (DSU)</strong> — Master of Computer
                    Applications (MCA), Deoghar, Jharkhand (July 2026)
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Core Tech Stack</h4>
                  <p>
                    JavaScript, HTML, CSS, ReactJS, Redux, Node.js, Express.js,
                    Tailwind CSS, Bootstrap, Git/GitHub, Webpack, RESTful APIs.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Direct Contact</h4>
                  <p>abhijeetsharma799@gmail.com &bull; +91-7004923551</p>
                </div>
              </div>
            </div>
          </div>
      
          
        </div>
    </>
  );
}
