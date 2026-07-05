/* ===================================================================
   0. Preloader + theme (runs first, before anything else paints)
=================================================================== */
const THEME_KEY = "mandev-theme";
const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
document.body.setAttribute("data-theme", savedTheme);

window.addEventListener("load", () => {
  setTimeout(() => document.getElementById("preloader").classList.add("hidden"), 400);
});

const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  const next = document.body.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.body.setAttribute("data-theme", next);
  localStorage.setItem(THEME_KEY, next);
});


/* ===================================================================
   3. Nav — scroll-spy + mobile toggle + scroll progress + back-to-top
=================================================================== */
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section");
const navLinksContainer = document.getElementById("navLinks");
const navToggle = document.getElementById("navToggle");

navToggle.addEventListener("click", () => navLinksContainer.classList.toggle("open"));
navLinks.forEach((link) => link.addEventListener("click", () => navLinksContainer.classList.remove("open")));

const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${id}`));
      }
    });
  },
  { rootMargin: "-45% 0px -45% 0px" }
);
sections.forEach((s) => spy.observe(s));

const progressBar = document.getElementById("progressBar");
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${(scrollTop / docHeight) * 100}%`;
  backToTop.classList.toggle("visible", scrollTop > 500);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ===================================================================
   4. Reveal-on-scroll
=================================================================== */
const revealTargets = document.querySelectorAll(".reveal, .reveal-stagger");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealTargets.forEach((t) => revealObserver.observe(t));

/* ===================================================================
   5. Typed tagline
=================================================================== */
const TAGLINES = ["Professional Web Developer", "Web Designer", "React & Node.js Developer", "AI-assisted Automation Builder"];
const tagEl = document.getElementById("typedTagline");
let tIndex = 0, cIndex = 0, deleting = false;

function typeLoop() {
  const full = TAGLINES[tIndex];
  cIndex += deleting ? -1 : 1;
  tagEl.innerHTML = full.slice(0, cIndex) + '<span class="cursor-blink">|</span>';

  let delay = deleting ? 35 : 65;
  if (!deleting && cIndex === full.length) { delay = 1400; deleting = true; }
  else if (deleting && cIndex === 0) { deleting = false; tIndex = (tIndex + 1) % TAGLINES.length; delay = 300; }

  setTimeout(typeLoop, delay);
}
typeLoop();

/* ===================================================================
   6. Animated stat counters
=================================================================== */
const counters = document.querySelectorAll(".num[data-count]");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      const isDecimal = target % 1 !== 0;
      const duration = 1400;
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = (isDecimal ? value.toFixed(1) : Math.round(value)) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);
counters.forEach((c) => counterObserver.observe(c));

/* ===================================================================
   7. Skills — render bars + animate fill when About is seen
=================================================================== */
const SKILLS = [
  { label: "HTML & JavaScript", value: 99 },
  { label: "UI/UX Design", value: 97 },
  { label: "React", value: 95 },
  { label: "Node.js", value: 90 },
  { label: "TypeScript", value: 90 },
  { label: "Database", value: 89 },
  { label: "Python", value: 85 },
  { label: "Automation", value: 85 },
  { label: "Chatbot", value: 80 }
];
const skillsList = document.getElementById("skillsList");
SKILLS.forEach((skill) => {
  const row = document.createElement("div");
  row.className = "skill-row";
  row.innerHTML = `
    <span class="skill-label">${skill.label}</span>
    <span class="skill-track"><span class="skill-fill" data-value="${skill.value}"></span></span>
    <span class="skill-value">${skill.value}%</span>
  `;
  skillsList.appendChild(row);
});
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document.querySelectorAll(".skill-fill").forEach((fill) => (fill.style.width = fill.dataset.value + "%"));
        skillObserver.disconnect();
      }
    });
  },
  { threshold: 0.3 }
);
skillObserver.observe(document.getElementById("about"));

/* ===================================================================
   8. Tech stack icons
=================================================================== */
const TECH = [
  { label: "HTML5", color: "#e34f26", path: "M3 2h18l-1.6 18L12 22l-7.4-2Zm14.9 4.2H7.3l.2 2.3h9.7l-.6 6.5-4.6 1.3-4.6-1.3-.3-3.2h2.1l.15 1.6 2.65.7 2.65-.7.3-3H7.5L6.9 4h10.5Z" },
  { label: "CSS3", color: "#1572b6", path: "M3 2h18l-1.6 18L12 22l-7.4-2Zm3.8 3.8.5 5.8h9.4l-.3 3.2-3.4 1-3.4-1-.2-2h-2.1l.3 3.6L12 18l5.4-1.6.8-8.6H6.9Z" },
  { label: "JavaScript", color: "#f7df1e", path: "M2 2h20v20H2Zm14.5 15.3c.4.7 1 1.2 2 1.2.9 0 1.4-.4 1.4-1 0-.7-.6-1-1.5-1.4l-.5-.2c-1.5-.6-2.5-1.4-2.5-3.1 0-1.5 1.2-2.7 3-2.7 1.3 0 2.2.5 2.9 1.6l-1.6 1c-.3-.6-.7-.8-1.3-.8-.6 0-1 .4-1 .8 0 .6.4.8 1.3 1.2l.5.2c1.8.8 2.8 1.5 2.8 3.3 0 1.8-1.4 2.8-3.3 2.8-1.8 0-3-.9-3.6-2Zm-7 .2c.3.6.7 1 1.4 1 .7 0 1.1-.3 1.1-1.3V9h2v8.2c0 2-1.2 3-2.9 3-1.6 0-2.5-.8-3-1.8Z" },
  { label: "React", color: "#61dafb", path: "M12 9.9a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2Zm0-6.2c2.3 0 4.6.5 6.3 1.4 1.9 1 3 2.3 3 3.9 0 1.5-1 2.9-2.8 3.9 1.8 1 2.8 2.4 2.8 3.9 0 1.6-1.1 2.9-3 3.9-1.7.9-4 1.4-6.3 1.4s-4.6-.5-6.3-1.4c-1.9-1-3-2.3-3-3.9 0-1.5 1-2.9 2.8-3.9C3.7 11.8 2.7 10.4 2.7 8.9c0-1.6 1.1-2.9 3-3.9 1.7-.9 4-1.3 6.3-1.3ZM8.4 12c-1 1.6-1.6 3.2-1.8 4.5 1.3.8 3.2 1.3 5.4 1.3s4.1-.5 5.4-1.3c-.2-1.3-.8-2.9-1.8-4.5-1 .1-2.3.2-3.6.2s-2.6-.1-3.6-.2Zm0-4c1-.1 2.3-.2 3.6-.2s2.6.1 3.6.2c1-1.6 1.6-3.2 1.8-4.5-1.3-.8-3.2-1.3-5.4-1.3S7.9 4 6.6 4.8c.2 1.2.8 2.8 1.8 4.5Z" },
  { label: "Node.js", color: "#3c873a", path: "M12 2 3 6.5v11L12 22l9-4.5v-11ZM8.6 15.9V8.4h1.2l3 4.6V8.4h1.4v7.5h-1.3l-3-4.6v4.6Z" },
  { label: "TypeScript", color: "#3178c6", path: "M2 2h20v20H2Zm9.3 12.4H13v-1.5H8.6v1.5h1.7v5.9h1.9Zm5.2-1.6c-.6 0-1.1.1-1.5.4-.4.3-.7.6-.9 1.1-.2.5-.3 1-.3 1.7 0 .6.1 1.2.3 1.6.2.5.5.8.9 1.1.4.2.9.4 1.5.4.5 0 .9-.1 1.3-.3.4-.2.7-.5.9-.9l-1-.6c-.1.2-.3.4-.5.5-.2.1-.4.2-.7.2-.4 0-.7-.1-.9-.4-.2-.3-.3-.6-.3-1.1h3.5v-.5c0-.6-.1-1.1-.3-1.6-.2-.4-.5-.8-.9-1-.4-.2-.8-.3-1.1-.3Zm-.1 1.1c.3 0 .5.1.7.3.2.2.3.5.3.8h-2.1c0-.3.2-.6.4-.8.2-.2.4-.3.7-.3Z" },
  { label: "Python", color: "#ffd43b", path: "M12 2c-2.5 0-3.3.9-3.3 2.4v1.8H12v.7H6.7C5.2 6.9 4 8 4 10.5v3c0 2.5 1.1 3.5 2.7 3.5h1v-2c0-1.7 1.3-2.9 3-2.9h4c1.5 0 2.6-1.2 2.6-2.7V4.4C17.3 2.9 16.4 2 14 2Zm-1.9 1.6a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6ZM17 8.5v2c0 2.5-1.1 3.5-2.7 3.5H10c-1.5 0-2.6 1.2-2.6 2.7v3.4c0 1.5.9 2.4 3.3 2.4h.3c2.4 0 3.3-.9 3.3-2.4v-1.8H10.7v-.7H16c1.5 0 2.7-1.1 2.7-3.6v-3C18.7 9.5 17.6 8.5 16 8.5Zm-3.1 9.9a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z" },
  { label: "Git", color: "#f05032", path: "M21.6 11.1 12.9 2.4a1.4 1.4 0 0 0-2 0l-1.8 1.8 2.3 2.3a1.7 1.7 0 0 1 2.1 2.1l2.2 2.2a1.7 1.7 0 1 1-1 1l-2.1-2.1v5.4a1.7 1.7 0 1 1-1.4 0V9.5a1.7 1.7 0 0 1-.9-2.2L7.9 4.9l-5.5 5.5a1.4 1.4 0 0 0 0 2l8.7 8.7a1.4 1.4 0 0 0 2 0l8.5-8.5a1.4 1.4 0 0 0 0-2Z" },
  { label: "Figma", color: "#a259ff", path: "M8 2h4v5H8a2.5 2.5 0 0 1 0-5Zm4 5H8.2A2.5 2.5 0 0 0 8 12h4Zm0 0h3.8a2.5 2.5 0 1 0-2.5-2.5V7Zm0 5h4a2.5 2.5 0 1 1-2.5 2.5V12Zm-4 0a2.5 2.5 0 1 0 2.5 2.5V12H8Z" },
  { label: "GitHub", color: "#94a3b8", path: "M12 .5C5.73.5.9 5.34.9 11.6c0 4.96 3.22 9.17 7.68 10.66.56.1.77-.24.77-.54v-1.9c-3.13.68-3.79-1.5-3.79-1.5-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.44.11-3 0 0 .95-.3 3.12 1.16a10.8 10.8 0 0 1 5.68 0c2.16-1.46 3.11-1.16 3.11-1.16.62 1.56.23 2.71.11 3 .73.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.04.76 2.1v3.11c0 .3.2.65.78.54A11.1 11.1 0 0 0 23.1 11.6C23.1 5.34 18.27.5 12 .5Z" },
  { label: "Vercel", color: "#a1a1aa", path: "M12 2 22 20H2Z" },
  { label: "Netlify", color: "#14b8a6", path: "M7 18a4.5 4.5 0 0 1-.3-9 5.5 5.5 0 0 1 10.6-1.7A4.5 4.5 0 0 1 17 18Z" },
  { label: "Supabase", color: "#3ecf8e", path: "M13 2 3 14h7l-1 8 10-14h-7Z" },
  { label: "Tailwind CSS", color: "#38bdf8", path: "M6 12c1.5-4 4-6 7-6 4 0 5 3 8 3-1.5 4-4 6-7 6-4 0-5-3-8-3Zm-3 6c1.5-4 4-6 7-6 4 0 5 3 8 3-1.5 4-4 6-7 6-4 0-5-3-8-3Z" },
  { label: "Dialogflow", color: "#4285f4", path: "M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" }
];
const techGrid = document.getElementById("techGrid");
TECH.forEach((t) => {
  const div = document.createElement("div");
  div.className = "glass tech-item";
  div.innerHTML = `<svg viewBox="0 0 24 24" fill="${t.color}"><path d="${t.path}"/></svg><span>${t.label}</span>`;
  techGrid.appendChild(div);
});

/* ===================================================================
   9. Projects carousel — built dynamically with icons + tags
=================================================================== */
const PROJECTS = [
  {
    title: "Business Websites",
    desc: "Conversion-focused sites for local & national brands — fast, on-brand, and built to turn visits into leads.",
    tags: ["React", "SEO", "Responsive"],
    icon: "M3 21V9l9-6 9 6v12h-6v-7H9v7Z"
  },
  {
    title: "Work Portals",
    desc: "Internal dashboards and staff management systems that keep teams organized and processes moving.",
    tags: ["Node.js", "Database", "Auth"],
    icon: "M4 4h16v4H4Zm0 6h7v10H4Zm9 0h7v10h-7Z"
  },
  {
    title: "Student Systems",
    desc: "Enrollment, grading, and campus portal platforms built for real academic workflows.",
    tags: ["React", "TypeScript", "Reporting"],
    icon: "M12 3 2 8l10 5 8-4v6h2V8Zm-6 9.2V16l6 3 6-3v-3.8l-6 3Z"
  },
  {
    title: "Creative Portfolios",
    desc: "Motion-driven showcases for designers & artists who need their work to do the talking.",
    tags: ["Animation", "UI/UX", "Figma"],
    icon: "M12 2 2 7l10 5 10-5Zm-10 7 10 5 10-5M2 16l10 5 10-5"
  }
];

const track = document.getElementById("carouselTrack");
PROJECTS.forEach((p, i) => {
  const slide = document.createElement("article");
  slide.className = "slide";
  slide.innerHTML = `
    <div class="slide-top">
      <div class="slide-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="${p.icon}"/></svg></div>
      <div>
        <span class="slide-index">0${i + 1}</span>
        <h3>${p.title}</h3>
      </div>
    </div>
    <p>${p.desc}</p>
    <div class="slide-tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
  `;
  track.appendChild(slide);
});

const slides = track.children;
const dotsContainer = document.getElementById("carouselDots");
let current = 0;

for (let i = 0; i < slides.length; i++) {
  const dot = document.createElement("span");
  dot.className = "dot" + (i === 0 ? " active" : "");
  dot.addEventListener("click", () => goTo(i));
  dotsContainer.appendChild(dot);
}

function goTo(index) {
  current = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${current * 100}%)`;
  [...dotsContainer.children].forEach((d, i) => d.classList.toggle("active", i === current));
}

document.getElementById("prevSlide").addEventListener("click", () => goTo(current - 1));
document.getElementById("nextSlide").addEventListener("click", () => goTo(current + 1));

let touchStartX = null;
track.parentElement.addEventListener("touchstart", (e) => (touchStartX = e.touches[0].clientX));
track.parentElement.addEventListener("touchend", (e) => {
  if (touchStartX === null) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 40) goTo(current + (dx < 0 ? 1 : -1));
  touchStartX = null;
});

let autoplay = setInterval(() => goTo(current + 1), 6000);
track.parentElement.addEventListener("mouseenter", () => clearInterval(autoplay));
track.parentElement.addEventListener("mouseleave", () => (autoplay = setInterval(() => goTo(current + 1), 6000)));

/* ===================================================================
   10. Social icons
=================================================================== */
const SOCIALS = [
  { label: "GitHub", url: "https://github.com/", path: "M12 .5C5.73.5.9 5.34.9 11.6c0 4.96 3.22 9.17 7.68 10.66.56.1.77-.24.77-.54v-1.9c-3.13.68-3.79-1.5-3.79-1.5-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.44.11-3 0 0 .95-.3 3.12 1.16a10.8 10.8 0 0 1 5.68 0c2.16-1.46 3.11-1.16 3.11-1.16.62 1.56.23 2.71.11 3 .73.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.04.76 2.1v3.11c0 .3.2.65.78.54A11.1 11.1 0 0 0 23.1 11.6C23.1 5.34 18.27.5 12 .5Z" },
  { label: "Instagram", url: "https://instagram.com/", path: "M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.97.24 2.43.4.6.24 1.04.51 1.5.97.46.46.73.9.97 1.5.16.46.35 1.26.4 2.43.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.97-.4 2.43a4.15 4.15 0 0 1-.97 1.5 4.15 4.15 0 0 1-1.5.97c-.46.16-1.26.35-2.43.4-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.24-2.43-.4a4.15 4.15 0 0 1-1.5-.97 4.15 4.15 0 0 1-.97-1.5c-.16-.46-.35-1.26-.4-2.43C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.24-1.97.4-2.43.24-.6.51-1.04.97-1.5.46-.46.9-.73 1.5-.97.46-.16 1.26-.35 2.43-.4C8.42 2.21 8.8 2.2 12 2.2Zm0 1.8c-3.14 0-3.5.01-4.73.07-.96.04-1.48.2-1.83.34-.46.18-.79.4-1.13.74-.34.34-.56.67-.74 1.13-.14.35-.3.87-.34 1.83C3.17 8.5 3.16 8.86 3.16 12s.01 3.5.07 4.73c.04.96.2 1.48.34 1.83.18.46.4.79.74 1.13.34.34.67.56 1.13.74.35.14.87.3 1.83.34 1.23.06 1.59.07 4.73.07s3.5-.01 4.73-.07c.96-.04 1.48-.2 1.83-.34.46-.18.79-.4 1.13-.74.34-.34.56-.67.74-1.13.14-.35.3-.87.34-1.83.06-1.23.07-1.59.07-4.73s-.01-3.5-.07-4.73c-.04-.96-.2-1.48-.34-1.83a3.04 3.04 0 0 0-.74-1.13 3.04 3.04 0 0 0-1.13-.74c-.35-.14-.87-.3-1.83-.34C15.5 4.01 15.14 4 12 4Zm0 3.38a4.62 4.62 0 1 1 0 9.24 4.62 4.62 0 0 1 0-9.24Zm0 1.8a2.82 2.82 0 1 0 0 5.64 2.82 2.82 0 0 0 0-5.64Zm4.8-1.98a1.08 1.08 0 1 1 0 2.16 1.08 1.08 0 0 1 0-2.16Z" },
  { label: "Facebook", url: "https://facebook.com/", path: "M13.4 22v-8.4h2.8l.4-3.3h-3.2V8c0-.95.27-1.6 1.63-1.6H16.7V3.4C16.4 3.37 15.44 3.28 14.3 3.28c-2.3 0-3.9 1.4-3.9 4V10.3H7.6v3.3h2.8V22h3Z" },
  { label: "Reddit", url: "https://reddit.com/", path: "M22 12.14a2.1 2.1 0 0 0-3.55-1.5 9.9 9.9 0 0 0-5.1-1.6l.87-4.1 2.86.6a1.5 1.5 0 1 0 .15-.9l-3.2-.68a.45.45 0 0 0-.53.35l-.97 4.6a9.9 9.9 0 0 0-5.2 1.6 2.1 2.1 0 1 0-2.55 3.3 3.8 3.8 0 0 0-.06.68c0 2.9 3.4 5.26 7.6 5.26s7.6-2.36 7.6-5.26c0-.23-.02-.46-.06-.68A2.1 2.1 0 0 0 22 12.14Zm-14.1 1.4a1.3 1.3 0 1 1 2.6 0 1.3 1.3 0 0 1-2.6 0Zm7.5 3.5a4.9 4.9 0 0 1-3.4 1.1 4.9 4.9 0 0 1-3.4-1.1.4.4 0 0 1 .55-.6 4.1 4.1 0 0 0 2.85.9c1.03 0 2-.3 2.85-.9a.4.4 0 1 1 .55.6Zm-.2-2.2a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Z" },
  { label: "LinkedIn", url: "https://linkedin.com/", path: "M4.98 3.5a2.5 2.5 0 1 1 0 5.001 2.5 2.5 0 0 1 0-5.001ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21h-4V9Z" },
  { label: "Fiverr", url: "https://fiverr.com/", path: "M14.5 3h5v3.6h-3c-.83 0-1.4.56-1.4 1.4v1h4.4v3.6h-4.4V21h-4v-8.4H9V9h2.1V7.9C11.1 5 12.6 3 14.5 3ZM4.5 9h4v12h-4V9Zm2-6a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" }
];
const socialRow = document.getElementById("socialRow");
SOCIALS.forEach((s) => {
  const a = document.createElement("a");
  a.href = s.url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.className = "glass social-btn";
  a.setAttribute("aria-label", s.label);
  a.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="${s.path}"/></svg>`;
  socialRow.appendChild(a);
});

/* ===================================================================
   11. Contact form — posts to Supabase's REST API once configured.
=================================================================== */
const SUPABASE_URL = ""; // e.g. "https://your-project.supabase.co"
const SUPABASE_ANON_KEY = ""; // your anon/public key

const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());

  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    status.textContent = "Form is ready — add your Supabase URL & key in script.js to go live.";
    status.classList.remove("error");
    return;
  }

  status.textContent = "Sending…";
  status.classList.remove("error");

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Prefer: "return=minimal"
      },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error("Request failed");
    status.textContent = "Message received — thank you!";
    form.reset();
  } catch (err) {
    status.textContent = "Couldn't send — please try again or email directly.";
    status.classList.add("error");
  }
});
