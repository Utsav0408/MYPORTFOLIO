/* ===== Blackhole Portfolio — JS ===== */

// ---- Content data (edit to personalize) ----
const DATA = {
  name: "Utsav Rai",
  role: "Software Engineer",
  tagline: "I build robust, user‑centric applications.",
  email: "Utsav0408@gmail.com",
  socials: {
    github: "#",
    linkedin: "#",
    twitter: "#"
  },
  projects: [
    {
      title: "Personalized Learning Assistant",
      desc: "An AI‑powered study planner with progress analytics and spaced repetition.",
      tags: ["web", "ml", "react", "python"],
      link: "#",
      repo: "#"
    },
    {
      title: "Java DSA Toolkit",
      desc: "A library of well‑tested data structures and algorithms with benchmarks.",
      tags: ["system", "java"],
      link: "#",
      repo: "#"
    },
    {
      title: "Spring Boot REST API",
      desc: "Production‑ready API template with JWT auth, rate‑limits, and docs.",
      tags: ["web", "spring-boot", "java"],
      link: "#",
      repo: "#"
    },
    {
      title: "Vision Classifier",
      desc: "Image classifier with transfer learning; 92% accuracy on custom dataset.",
      tags: ["ml", "python"],
      link: "#",
      repo: "#"
    }
  ],
  experience: [
    { title: "Software Engineer Intern", org: "Acme Tech", time: "Jan 2025 – Jun 2025", details: "Built internal dashboards and optimized API latency by 35%." },
    { title: "Open Source Contributor", org: "Various", time: "2024 – Present", details: "Contributed bug fixes and docs to popular repos." }
  ],
  education: [
    { title: "B.Tech — Computer Science & Engineering", org: "Maulana Abul Kalam Azad University of Technology", time: "2022 – 2026", details: "GPA: 7.5" }
  ]
};

// ---- Helpers ----
const $ = (sel, el=document) => el.querySelector(sel);
const $$ = (sel, el=document) => [...el.querySelectorAll(sel)];

// ---- Populate content ----
function hydrate(){
  $(".brand-text").textContent = DATA.name;
  $("#year").textContent = new Date().getFullYear();
  $(".hero .glow").innerHTML = `Hi, I'm <span class="accent">${DATA.name}</span>`;
  $(".lede").textContent = `${DATA.role} — ${DATA.tagline}`;
  $("form[action^='mailto:']").setAttribute("action", `mailto:${DATA.email}`);

  const socialEls = $$(".socials a");
  socialEls[0].href = DATA.socials.github;
  socialEls[1].href = DATA.socials.linkedin;
  socialEls[2].href = DATA.socials.twitter;

  // Projects
  const grid = $("#projectsGrid");
  grid.innerHTML = "";
  DATA.projects.forEach(p => {
    const card = document.createElement("article");
    card.className = "project card";
    card.dataset.tags = p.tags.join(" ");
    card.innerHTML = `
      <h3>${p.title}</h3>
      <p class="muted">${p.desc}</p>
      <div class="meta">
        ${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}
      </div>
      <div class="cta">
        <a class="btn" href="${p.link}" target="_blank" rel="noreferrer">Live</a>
        <a class="btn ghost" href="${p.repo}" target="_blank" rel="noreferrer">Code</a>
      </div>
    `;
    grid.appendChild(card);
  });

  // Experience
  const exp = $("#expTimeline");
  exp.innerHTML = "";
  DATA.experience.forEach(e => {
    const item = document.createElement("div");
    item.className = "tl-item card";
    item.innerHTML = `<div class="tl-title">${e.title} — ${e.org}</div><div class="tl-meta">${e.time}</div><div class="muted">${e.details}</div>`;
    exp.appendChild(item);
  });

  // Education
  const edu = $("#eduTimeline");
  edu.innerHTML = "";
  DATA.education.forEach(e => {
    const item = document.createElement("div");
    item.className = "tl-item card";
    item.innerHTML = `<div class="tl-title">${e.title}</div><div class="tl-meta">${e.org} • ${e.time}</div><div class="muted">${e.details}</div>`;
    edu.appendChild(item);
  });
}

// ---- Filters ----
function setupFilters(){
  const chips = $$(".chip");
  chips.forEach(ch => ch.addEventListener("click", () => {
    chips.forEach(c => c.classList.remove("active"));
    ch.classList.add("active");
    const val = ch.dataset.filter;
    $$(".project").forEach(card => {
      if(val === "all") { card.style.display = ""; return; }
      card.style.display = card.dataset.tags.includes(val) ? "" : "none";
    });
  }));
}

// ---- Theme toggle ----
function setupTheme(){
  const key = "bh-theme";
  const apply = (t) => document.documentElement.setAttribute("data-theme", t);
  const saved = localStorage.getItem(key) || "dark";
  apply(saved);
  $("#themeToggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    const next = cur === "dark" ? "darker" : "dark";
    apply(next);
    localStorage.setItem(key, next);
  });
}

// ---- Print to PDF ----
function setupPrint(){
  $("#printBtn").addEventListener("click", () => window.print());
}

// ---- Intersection fade-in ----
function setupFadeIn(){
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){ e.target.style.transform = "translateY(0)"; e.target.style.opacity = "1"; io.unobserve(e.target); }
    });
  }, { threshold:.08 });
  $$(".card, .tl-item").forEach(el => {
    el.style.opacity = ".0";
    el.style.transform = "translateY(8px)";
    el.style.transition = "all .5s ease";
    io.observe(el);
  });
}

// ---- Blackhole Canvas Animation ----
function blackholeCanvas(){
  const canvas = document.getElementById("blackhole-canvas");
  const ctx = canvas.getContext("2d");
  let W, H, cx, cy, particles;

  function resize(){
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    cx = W/2; cy = H/2;
    spawn();
  }

  function spawn(){
    const count = Math.min(700, Math.floor((W*H)/2500));
    particles = new Array(count).fill(0).map(() => ({
      a: Math.random()*Math.PI*2,       // angle
      r: Math.random()*Math.max(W,H),   // radius
      s: .002 + Math.random()*.004,     // spiral speed
      v: .2 + Math.random()*.6,         // radial fall speed
      w: .002 + Math.random()*.004,     // angular velocity
      o: .15 + Math.random()*.25        // opacity
    }));
  }

  function tick(){
    ctx.clearRect(0,0,W,H);
    // vignette
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W,H)/1.2);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(1, "rgba(0,0,0,0.6)");
    ctx.fillStyle = g;
    ctx.fillRect(0,0,W,H);

    // particles
    ctx.globalCompositeOperation = "lighter";
    particles.forEach(p => {
      p.a += p.w;
      p.r = Math.max(2, p.r - p.v - p.s*20);
      const x = cx + Math.cos(p.a)*p.r;
      const y = cy + Math.sin(p.a)*p.r;
      ctx.globalAlpha = p.o;
      ctx.beginPath();
      ctx.arc(x, y, 1.2, 0, Math.PI*2);
      ctx.fillStyle = "rgba(150,170,255,1)";
      ctx.fill();
      // respawn
      if(p.r <= 2){
        p.r = Math.random()*Math.max(W,H);
        p.a = Math.random()*Math.PI*2;
      }
    });
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";

    requestAnimationFrame(tick);
  }

  window.addEventListener("resize", resize);
  resize();
  tick();
}

// ---- Init ----
window.addEventListener("DOMContentLoaded", () => {
  hydrate();
  setupFilters();
  setupTheme();
  setupPrint();
  setupFadeIn();
  blackholeCanvas();
});
