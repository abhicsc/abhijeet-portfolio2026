export function initializePortfolio() {
  // Dynamic copyright year
        document.getElementById("year").textContent = new Date().getFullYear();
  
        // --- Project Data (Single Source of Truth) ---
        const PROJECTS = [
          {
            title: "Professional Portfolio Website",
            liveUrl: "https://abhijeet-portfolio2026.netlify.app/",
            badge: "Featured",
            categories: ["react", "ui"],
            summary:
              "Developed a fully responsive portfolio website with modern UI/UX design principles, smooth scrolling navigation, animated transitions, and optimized performance across all device sizes.",
            highlights: [
              "Developed a fully responsive portfolio website with modern UI/UX design principles, featuring smooth scrolling navigation, animated transitions, and optimized performance across all device sizes.",
              "Implemented reusable React components with props and state management to showcase projects, skills, and work experience in an organized and visually appealing manner.",
              "Utilized Tailwind CSS for rapid UI development and maintained a consistent design system throughout the application.",
            ],
            tags: ["React", "JavaScript", "Tailwind CSS", "Git"],
          },
          {
            title: "E-Commerce Shoes Website",
            liveUrl: "https://abhicsc.github.io/shows-web-js/",
            badge: "UI & Storefront",
            categories: ["react", "ui", "fullstack"],
            summary:
              "Built a dynamic e-commerce platform with product listings, filtering capabilities, and responsive grid layouts optimized for various screen sizes and devices.",
            highlights: [
              "Built a dynamic e-commerce platform with product listings, filtering capabilities, and responsive grid layouts optimized for various screen sizes and devices.",
              "Designed intuitive user interface with focus on user experience, incorporating modern design trends, smooth animations, and interactive elements to enhance customer engagement.",
              "Implemented component-based architecture following React best practices for code reusability and maintainability.",
            ],
            tags: ["React", "JavaScript", "CSS", "Responsive Design"],
          },
          {
            title: "Resume Builder Application",
            liveUrl: "https://abhicsc.github.io/resume-build/",
            badge: "State Management",
            categories: ["react", "fullstack"],
            summary:
              "Created an interactive resume builder tool allowing users to input their information through dynamic forms and generate professionally formatted resumes in real-time.",
            highlights: [
              "Created an interactive resume builder tool allowing users to input their information through dynamic forms and generate professionally formatted resumes in real-time.",
              "Engineered responsive design ensuring seamless functionality across desktop, tablet, and mobile platforms with consistent user experience.",
              "Leveraged React state management and controlled components to handle complex form inputs and real-time preview updates.",
            ],
            tags: ["React", "JavaScript", "HTML", "CSS", "State Management"],
          },
          {
            title: "Authentication Login System",
            liveUrl: "https://login-form-react-n.netlify.app/",
            badge: "Component Design",
            categories: ["react", "fullstack"],
            summary:
              "Developed a secure login form component with email and password input fields, implementing client-side validation and error handling for enhanced user experience.",
            highlights: [
              "Developed secure login form component with email and password input fields, implementing client-side validation and error handling for enhanced user experience.",
              "Integrated form submission handlers and authentication logic using React hooks (useState, useEffect) following modern React patterns.",
            ],
            tags: ["React", "Form Validation", "Component Design"],
          },
        ];
  
        const projectsGrid = document.getElementById("projects-grid");
        let currentProjectIndex = 0;
  
        function renderProjects(filter = "all") {
          projectsGrid.innerHTML = "";
          PROJECTS.forEach((proj, idx) => {
            if (filter !== "all" && !proj.categories.includes(filter)) return;
            const card = document.createElement("article");
            card.className =
              "project-card glass-card tilt-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between cursor-pointer interactive-target reveal visible";
            card.innerHTML = `
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-medium text-accent bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">${proj.badge}</span>
                <span class="text-xs text-slate-400">Case Study &rarr;</span>
              </div>
              <h3 class="font-display font-bold text-xl text-white mb-2">${proj.title}</h3>
              <p class="text-slate-400 text-sm leading-relaxed mb-5">${proj.summary}</p>
            </div>
            <div class="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div class="flex flex-wrap gap-2">
                ${proj.tags.map((tag) => `<span class="text-xs px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200">${tag}</span>`).join("")}
              </div>
              <a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-glow px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-1 interactive-target">
                Live Demo &rarr;
              </a>
            </div>
          `;
            card.addEventListener("click", (event) => {
              if (!event.target.closest("a")) openProjectModal(idx);
            });
            attachTiltAndSpotlight(card);
            projectsGrid.appendChild(card);
          });
        }
  
        // --- Modal Logic ---
        const projectModal = document.getElementById("project-modal");
        function openProjectModal(index) {
          currentProjectIndex = index;
          const proj = PROJECTS[index];
          document.getElementById("modal-badge").textContent = proj.badge;
          document.getElementById("modal-title").textContent = proj.title;
          document.getElementById("modal-summary").textContent = proj.summary;
          const modalLiveLink = document.getElementById("modal-live-link");
          modalLiveLink.href = proj.liveUrl;
          modalLiveLink.classList.remove("hidden");
          document.getElementById("modal-highlights").innerHTML = proj.highlights
            .map(
              (h) =>
                `<li class="flex items-start gap-2.5"><span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0"></span><span>${h}</span></li>`,
            )
            .join("");
          document.getElementById("modal-tags").innerHTML = proj.tags
            .map(
              (t) =>
                `<span class="text-xs px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-accent">${t}</span>`,
            )
            .join("");
          projectModal.classList.remove("hidden");
          projectModal.classList.add("flex");
        }
  
        function closeProjectModal() {
          projectModal.classList.add("hidden");
          projectModal.classList.remove("flex");
        }
  
        document
          .getElementById("close-modal-btn")
          .addEventListener("click", closeProjectModal);
        projectModal.addEventListener("click", (e) => {
          if (e.target === projectModal) closeProjectModal();
        });
        document
          .getElementById("prev-project-btn")
          .addEventListener("click", () =>
            openProjectModal(
              (currentProjectIndex - 1 + PROJECTS.length) % PROJECTS.length,
            ),
          );
        document
          .getElementById("next-project-btn")
          .addEventListener("click", () =>
            openProjectModal((currentProjectIndex + 1) % PROJECTS.length),
          );
  
        // Resume Modal
        const resumeModal = document.getElementById("resume-modal");
        document
          .getElementById("open-resume-btn")
          .addEventListener("click", () => {
            resumeModal.classList.remove("hidden");
            resumeModal.classList.add("flex");
          });
        document
          .getElementById("close-resume-btn")
          .addEventListener("click", () => {
            resumeModal.classList.add("hidden");
            resumeModal.classList.remove("flex");
          });
        resumeModal.addEventListener("click", (e) => {
          if (e.target === resumeModal) {
            resumeModal.classList.add("hidden");
            resumeModal.classList.remove("flex");
          }
        });
  
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape") {
            closeProjectModal();
            resumeModal.classList.add("hidden");
            resumeModal.classList.remove("flex");
          }
        });
  
        // Project Filters
        document.querySelectorAll(".filter-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach((b) => {
              b.classList.remove("btn-glow", "text-white");
              b.classList.add("glass-card", "text-slate-300");
            });
            btn.classList.add("btn-glow", "text-white");
            btn.classList.remove("glass-card", "text-slate-300");
            renderProjects(btn.getAttribute("data-filter"));
          });
        });
  
        // Skill Tabs
        document.querySelectorAll(".skill-tab-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            document.querySelectorAll(".skill-tab-btn").forEach((b) => {
              b.classList.remove("btn-glow", "text-white");
              b.classList.add("glass-card", "text-slate-300");
            });
            btn.classList.add("btn-glow", "text-white");
            btn.classList.remove("glass-card", "text-slate-300");
            const tab = btn.getAttribute("data-skill-tab");
            document.querySelectorAll(".skill-card").forEach((card) => {
              const group = card.getAttribute("data-skill-group");
              card.classList.toggle("hidden", tab !== "all" && group !== tab);
            });
          });
        });
  
        // --- Toast Helper ---
        const toast = document.getElementById("toast");
        const toastMessage = document.getElementById("toast-message");
        let toastTimeout;
        function showToast(msg) {
          toastMessage.textContent = msg;
          toast.classList.remove("hidden");
          requestAnimationFrame(() =>
            toast.classList.remove("translate-y-4", "opacity-0"),
          );
          clearTimeout(toastTimeout);
          toastTimeout = setTimeout(() => {
            toast.classList.add("translate-y-4", "opacity-0");
            setTimeout(() => toast.classList.add("hidden"), 300);
          }, 2800);
        }
  
        // Copy Email / Phone buttons
        document.querySelectorAll(".copy-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const text = btn.getAttribute("data-copy");
            const ta = document.createElement("textarea");
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            try {
              document.execCommand("copy");
              showToast(`Copied: ${text}`);
            } catch (err) {
              showToast("Copy failed. Please select manually.");
            }
            document.body.removeChild(ta);
          });
        });
  
        // Contact Form Validation & Feedback
        document
          .getElementById("contact-form")
          .addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();
            const errorEl = document.getElementById("form-error");
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
            if (!name || !emailRegex.test(email) || message.length < 5) {
              errorEl.textContent =
                "Please enter a valid name, email address, and message (at least 5 characters).";
              errorEl.classList.remove("hidden");
              return;
            }
            errorEl.classList.add("hidden");
            showToast(`Thanks ${name}! Your message has been sent.`);
            e.target.reset();
          });
  
        // Mobile Menu Toggle
        const mobileMenu = document.getElementById("mobile-menu");
        document
          .getElementById("mobile-menu-btn")
          .addEventListener("click", () => mobileMenu.classList.toggle("hidden"));
        document
          .querySelectorAll(".mobile-nav-link")
          .forEach((link) =>
            link.addEventListener("click", () =>
              mobileMenu.classList.add("hidden"),
            ),
          );
  
        // Scroll Progress Bar & Active Nav Link
        const scrollProgress = document.getElementById("scroll-progress");
        const sections = document.querySelectorAll("section[id]");
        const navLinks = document.querySelectorAll(".nav-link");
  
        window.addEventListener(
          "scroll",
          () => {
            const maxScroll =
              document.documentElement.scrollHeight - window.innerHeight;
            const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
            scrollProgress.style.width = `${pct}%`;
  
            let current = "";
            sections.forEach((s) => {
              if (window.scrollY >= s.offsetTop - 160) current = s.id;
            });
            navLinks.forEach((link) =>
              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${current}`,
              ),
            );
          },
          { passive: true },
        );
  
        // Role Typing Effect
        const roles = [
          "Frontend Developer",
          "React.js Specialist",
          "UI/UX Engineer",
          "MCA Candidate '26",
        ];
        const typingEl = document.getElementById("typing-role");
        let roleIdx = 0,
          charIdx = 0,
          deleting = false;
        function typeLoop() {
          const full = roles[roleIdx];
          typingEl.textContent = deleting
            ? full.slice(0, --charIdx)
            : full.slice(0, ++charIdx);
          let speed = deleting ? 45 : 85;
          if (!deleting && charIdx === full.length) {
            deleting = true;
            speed = 1500;
          } else if (deleting && charIdx === 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            speed = 350;
          }
          setTimeout(typeLoop, speed);
        }
        typeLoop();
  
        // Animated Stat Counters
        document.querySelectorAll(".stat-counter").forEach((el) => {
          const target = Number(el.dataset.target);
          const suffix = el.dataset.suffix || "";
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 40));
          const timer = setInterval(() => {
            current = Math.min(target, current + step);
            el.textContent = `${current}${suffix}`;
            if (current >= target) clearInterval(timer);
          }, 30);
        });
  
        // Reveal Observer + Skill Bars Animation
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                entry.target
                  .querySelectorAll(".skill-bar-fill")
                  .forEach((bar) => {
                    bar.style.width = bar.dataset.level;
                  });
              }
            });
          },
          { threshold: 0.12 },
        );
        document
          .querySelectorAll(".reveal")
          .forEach((el) => observer.observe(el));
  
        // Radial Spotlight & 3D Tilt Helper
        function attachTiltAndSpotlight(card) {
          card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
            if (card.classList.contains("tilt-card")) {
              const rx = ((y - rect.height / 2) / (rect.height / 2)) * -5;
              const ry = ((x - rect.width / 2) / (rect.width / 2)) * 5;
              card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.01, 1.01, 1.01)`;
            }
          });
          card.addEventListener("mouseleave", () => {
            if (card.classList.contains("tilt-card")) {
              card.style.transform =
                "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
            }
          });
        }
        document.querySelectorAll(".glass-card").forEach(attachTiltAndSpotlight);
  
        // Custom Magnetic Cursor
        const cursorGlow = document.getElementById("cursor-glow");
        window.addEventListener(
          "mousemove",
          (e) => {
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
            cursorGlow.classList.add("active");
          },
          { passive: true },
        );
        document.addEventListener("mouseover", (e) => {
          if (e.target.closest("a, button, .interactive-target, .project-card"))
            cursorGlow.classList.add("hover");
        });
        document.addEventListener("mouseout", (e) => {
          if (e.target.closest("a, button, .interactive-target, .project-card"))
            cursorGlow.classList.remove("hover");
        });
  
        // Render initial project cards
        renderProjects("all");
  
        // --- Enhanced Multi-Layer Three.js 3D Scene ---
        const THEME_COLORS = {
          cyan: { primary: 0x38bdf8, secondary: 0x8b5cf6, tertiary: 0x10b981 },
          violet: { primary: 0xa78bfa, secondary: 0xec4899, tertiary: 0x38bdf8 },
          emerald: { primary: 0x10b981, secondary: 0x06b6d4, tertiary: 0x84cc16 },
        };
  
        let sceneRefs = null;
        let isPaused = false;
  
        function initThreeJS() {
          import("three").then((THREE) => initThreeJSWithThree(THREE));
        }

        function initThreeJSWithThree(THREE) {
          const canvas = document.getElementById("bg-canvas");
          if (!THREE || !canvas) return;
          let renderer;
          try {
            renderer = new THREE.WebGLRenderer({
              canvas,
              alpha: true,
              antialias: true,
            });
          } catch (e) {
            return; // Graceful CSS gradient fallback
          }
  
          const scene = new THREE.Scene();
          const camera = new THREE.PerspectiveCamera(
            62,
            window.innerWidth / window.innerHeight,
            0.1,
            1000,
          );
          camera.position.z = 30;
          renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
          renderer.setSize(window.innerWidth, window.innerHeight);
  
          const coreGroup = new THREE.Group();
          coreGroup.position.set(10, 0, -6);
          scene.add(coreGroup);
  
          // 1. Glowing Wireframe Torus Knot
          const torusMat = new THREE.MeshBasicMaterial({
            color: THEME_COLORS.cyan.primary,
            wireframe: true,
            transparent: true,
            opacity: 0.22,
          });
          const torusKnot = new THREE.Mesh(
            new THREE.TorusKnotGeometry(7.8, 2.1, 128, 18),
            torusMat,
          );
          coreGroup.add(torusKnot);
  
          // 2. Inner Faceted Icosahedron Core
          const icoMat = new THREE.MeshBasicMaterial({
            color: THEME_COLORS.cyan.secondary,
            wireframe: true,
            transparent: true,
            opacity: 0.4,
          });
          const icosahedron = new THREE.Mesh(
            new THREE.IcosahedronGeometry(4.2, 1),
            icoMat,
          );
          coreGroup.add(icosahedron);
  
          // 3. Orbital Rings + Traveling Node Particles
          const ringMat = new THREE.MeshBasicMaterial({
            color: THEME_COLORS.cyan.tertiary,
            transparent: true,
            opacity: 0.35,
            side: THREE.DoubleSide,
          });
          const ring1 = new THREE.Mesh(
            new THREE.TorusGeometry(11.5, 0.06, 12, 100),
            ringMat,
          );
          ring1.rotation.x = Math.PI / 2.6;
          coreGroup.add(ring1);
  
          const ring2 = new THREE.Mesh(
            new THREE.TorusGeometry(13.2, 0.05, 12, 100),
            ringMat,
          );
          ring2.rotation.y = Math.PI / 3;
          coreGroup.add(ring2);
  
          // 4. Deep Parallax Starfield
          const starCount = 1600;
          const positions = new Float32Array(starCount * 3);
          for (let i = 0; i < starCount * 3; i++)
            positions[i] = (Math.random() - 0.5) * 120;
          const starGeo = new THREE.BufferGeometry();
          starGeo.setAttribute(
            "position",
            new THREE.BufferAttribute(positions, 3),
          );
          const starMat = new THREE.PointsMaterial({
            size: 0.19,
            color: THEME_COLORS.cyan.primary,
            transparent: true,
            opacity: 0.72,
          });
          const starfield = new THREE.Points(starGeo, starMat);
          scene.add(starfield);
  
          sceneRefs = { torusMat, icoMat, ringMat, starMat };
  
          let mouseX = 0,
            mouseY = 0,
            scrollY = window.scrollY;
          window.addEventListener(
            "mousemove",
            (e) => {
              mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
              mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
            },
            { passive: true },
          );
          window.addEventListener(
            "scroll",
            () => {
              scrollY = window.scrollY;
            },
            { passive: true },
          );
  
          window.addEventListener("resize", () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
          });
  
          function animate() {
            requestAnimationFrame(animate);
            if (!isPaused) {
              torusKnot.rotation.x += 0.0022;
              torusKnot.rotation.y += 0.003;
              icosahedron.rotation.x -= 0.004;
              icosahedron.rotation.y -= 0.0035;
              ring1.rotation.z += 0.004;
              ring2.rotation.z -= 0.003;
              starfield.rotation.y +=
                (mouseX * 0.08 - starfield.rotation.y) * 0.02 + 0.0004;
              starfield.rotation.x +=
                (mouseY * 0.08 - starfield.rotation.x) * 0.02;
            }
            // Scroll-driven depth & vertical choreography
            camera.position.z = 30 - Math.min(8, scrollY * 0.003);
            coreGroup.position.y = -scrollY * 0.0045;
            renderer.render(scene, camera);
          }
          animate();
        }
  
        // Dynamic Theme Switcher (updates CSS vars + Three.js colors simultaneously)
        document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const theme = btn.getAttribute("data-theme-btn");
            document.body.setAttribute("data-theme", theme);
            document
              .querySelectorAll(".theme-dot")
              .forEach((d) =>
                d.classList.remove("ring-2", "ring-white/80", "opacity-100"),
              );
            btn.classList.add("ring-2", "ring-white/80", "opacity-100");
            if (sceneRefs && THEME_COLORS[theme]) {
              sceneRefs.torusMat.color.setHex(THEME_COLORS[theme].primary);
              sceneRefs.icoMat.color.setHex(THEME_COLORS[theme].secondary);
              sceneRefs.ringMat.color.setHex(THEME_COLORS[theme].tertiary);
              sceneRefs.starMat.color.setHex(THEME_COLORS[theme].primary);
            }
          });
        });
  
        // Pause / Play 3D Motion Toggle
        document.getElementById("toggle-3d-btn").addEventListener("click", () => {
          isPaused = !isPaused;
          document
            .getElementById("icon-pause")
            .classList.toggle("hidden", isPaused);
          document
            .getElementById("icon-play")
            .classList.toggle("hidden", !isPaused);
        });
  
        initThreeJS();
}
