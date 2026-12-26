const badgeData = [
  {
    name: "AWS Academy Cloud Architecting",
    issuer: "Amazon Web Services",
    year: "Aug 2025",
    type: "badge",
    img: "aws-academy-graduate-cloud-architecting-training-ba.png",
    link: "https://www.credly.com/badges/040256b5-1f1d-4f33-a73f-d2669eb37a00/public_url"
  },
  {
    name: "AWS Academy Cloud Foundations",
    issuer: "Amazon Web Services",
    year: "May 2025",
    type: "badge",
    img: "aws-academy-graduate-cloud-foundations-training-bad.png",
    link: "https://www.credly.com/badges/c384d5ad-62c9-4cc9-8f6d-2a51adc96ac9/public_url"
  },
  {
    name: "AWS Academy Generative AI Foundations",
    issuer: "Amazon Web Services",
    year: "Dec 2025",
    type: "badge",
    img: "aws-academy-graduate-generative-ai-foundations-trai (1).png",
    link: "https://www.credly.com/badges/2eabf2e0-da27-454d-9a21-7bd36c8af880/public_url"
  },
  {
    name: "AWS Educate: Intro to Generative AI",
    issuer: "Amazon Web Services",
    year: "Mar 2026",
    type: "badge",
    img: "aws-educate-introduction-to-generative-ai-training-.png",
    link: "https://www.credly.com/badges/6883a841-6f8b-4cda-8954-3633c6b85b63/public_url"
  },
  {
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    year: "2024",
    type: "badge",
    img: "introduction-to-cybersecurity.png",
    link: "https://www.credly.com/badges/92339633-7ffc-4b39-8279-e8eb8ffc944a/public_url"
  },
  {
    name: "Introduction to Internet of Things",
    issuer: "Cisco Networking Academy",
    year: "2024",
    type: "badge",
    img: "introduction-to-iot.png",
    link: "https://www.credly.com/badges/1bffccd3-847e-4ca6-b93a-823611de941e/public_url"
  }
];

const certData = [
  {
    name: "AWS Certified AI Practitioner",
    issuer: "AWS Training & Certification",
    year: "Apr 2026",
    type: "cert",
    img: "AWS Certified AI Practitioner_page-0001.jpg",
    pdf: "AWS Certified AI Practitioner.pdf"
  },
  {
    name: "Microsoft Excel",
    issuer: "Microsoft",
    year: "2026",
    type: "cert",
    img: "Microsoft Excel_page-0001.jpg",
    pdf: "Microsoft Excel.pdf"
  },
  {
    name: "Certificate of Completion, On-the-Job Training",
    issuer: "LTFRB Region XI",
    year: "2026",
    type: "cert",
    img: "OJT Certificate_page-0001.jpeg",
    pdf: "OJT Certificate.pdf",
    label: "OJT"
  }
];

/* ---------- Experience ----------
   One entry per role, newest first. Add or delete entries freely and the
   timeline draws itself. Each highlight becomes one bullet. */
const experienceData = [
  {
    role: "On-the-Job Trainee, Technical Department",
    company: "LTFRB Region XI (Land Transportation Franchising and Regulatory Board)",
    period: "August 2026 – November 2026",
    location: "Davao City, Philippines",
    highlights: [
      "Encoded confirmation papers and Provisional Authority (PA) documents, checking each entry against the source documents for accuracy.",
      "Prepared documents for processing: attached stickers, scanned and printed files, and inserted PA documents into dockets for recordkeeping.",
      "Contributed to a team project: built the login interface (front-end), coded a verification update, and cleaned project data.",
      "Joined field work for OPLAN Byaheng Ayos: Undas 2026 (bus inspections at terminals)."
    ],
    tags: ["OJT", "Data Encoding", "Document Processing", "Front-End", "Data Cleaning"]
  },
  {
    role: "Seminar Assistant",
    company: "Exponentia Konsult Events Specialist",
    period: "2022 – 2023",
    location: "",
    highlights: [
      "Assisted in the conduct of seminars as part of the events team.",
      "Prepared emails to be sent to potential clients."
    ],
    tags: ["Events", "Seminar Support", "Client Emails"]
  },
  
];

/* ---------- Student org / leadership roles ----------
   Add one entry per role and the "Student org leadership roles" stat
   on the About section will count itself automatically, same as
   the badges/certificates count below. */
const leadershipData = [
  { role: "Officer", org: "Student Organization", year: "" },
  { role: "Officer", org: "Student Organization", year: "" }
];

/* ---------- Tools ----------
   One entry per tool. `key` is used by the Work Samples below to show the
   small logo chips. Logos live in files/tools/. Edit `use` to change the caption. */
const toolsData = [
  { key: "lightroom",    name: "Adobe Lightroom", use: "Photo editing and color correction", img: "tools/lightroom.png" },
  { key: "capcut",       name: "CapCut",          use: "Video editing",                      img: "tools/capcut.png" },
  { key: "canva",        name: "Canva",           use: "Graphics, posts and presentations",  img: "tools/canva.png" },
  { key: "vscode",       name: "VS Code",         use: "Web development",                    img: "tools/vscode.png" },
  { key: "visualstudio", name: "Visual Studio",   use: "Software development",               img: "tools/visualstudio.webp" },
  { key: "excel", name: "Microsoft Excel", use: "Spreadsheets, reports and data", img: "tools/excel.png" },
  { key: "word", name: "Microsoft Word", use: "Documents and written reports", img: "tools/word.jpg" }
];

/* ---------- Work samples ----------
   Samples are split into groups (Photo edits, Video edits, Websites). Each group
   gets its own heading and its own row of cards.
   - To add a website: copy one { ... } block inside the "Websites" group, paste it
     after the last one (add a comma between blocks) and change the title, desc and link.
   - `link`: paste a Google Drive or website link. Leave "" to show "Link coming soon".
   - `img`: optional preview picture saved in files/ (example: "samples/site-2.png").
   - `tools`: keys from toolsData above. */
const workSamples = [
  {
    group: "Photo and video edits",
    items: [
      {
        title: "Edit Works Sample",
        kind: "Photo editing",
        desc: "Before and after photo edits: color correction, retouching and style presets.",
        link: "",
        linkLabel: "View on Google Drive",
        img: "",
        tools: ["lightroom", "canva"]
      },
      {
        title: "Video Edit Sample",
        kind: "Video editing",
        desc: "Short-form video edits with cuts, captions, transitions and music.",
        link: "",
        linkLabel: "Watch on Google Drive",
        img: "",
        tools: ["capcut"]
      }
    ]
  },
  {
    group: "Websites",
    items: [
      {
        title: "Finance Tracker Web App",
        kind: "Website",
        desc: "A personal finance website for tracking income, expenses and savings.",
        link: "https://shxsh2003.github.io/FinanceTracker/",
        linkLabel: "Visit website",
        img: "Finance Tracker.png",
        tools: ["vscode"]
      },
      {
        title: "Website Sample 2",
        kind: "Website",
        desc: "Short description of this website.",
        link: "",
        linkLabel: "Visit website",
        img: "",
        tools: ["vscode"]
      },
      {
        title: "Website Sample 3",
        kind: "Website",
        desc: "Short description of this website.",
        link: "",
        linkLabel: "Visit website",
        img: "",
        tools: ["vscode", "canva"]
      }
    ]
  }
];

function makePlaceholder(label) {
  const ph = document.createElement("div");
  ph.className = "cert-placeholder";
  ph.textContent = label || "CERT";
  return ph;
}

function renderCards(data, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  data.forEach(function(b) {
    const card = document.createElement("div");
    card.className = "cert-card";

    const pending = !!b.pending;
    const href = pending ? "" : (b.pdf ? "files/" + b.pdf : (b.link || ""));
    let media;

    if (pending) {
      media = makePlaceholder(b.label);
    } else {
      const img = document.createElement("img");
      img.className = "cert-badge-img";
      img.src = "files/" + b.img;
      img.alt = b.name + " preview";
      img.addEventListener("error", function() {
        img.replaceWith(makePlaceholder(b.label));
      });
      media = img;

      if (href) {
        const link = document.createElement("a");
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener";
        link.className = "cert-link";
        link.title = b.pdf ? "View certificate PDF" : "View verified badge on Credly";
        link.appendChild(img);
        media = link;
      }
    }

    const pillClass = pending ? "pill-pending" : (b.type === "cert" ? "pill-cert" : "pill-badge");
    const pillText = pending ? "Coming soon" : (b.type === "cert" ? "Certification" : "Training Badge");

    const info = document.createElement("div");
    info.className = "cert-info";
    info.innerHTML =
      '<div class="cert-name">' + b.name + '</div>' +
      '<div class="cert-issuer">' + b.issuer + '</div>' +
      '<div class="cert-year">' + b.year + '</div>' +
      '<span class="cert-pill ' + pillClass + '">' + pillText + '</span>' +
      (href ? '<a class="cert-verify" href="' + href + '" target="_blank" rel="noopener">' +
        (b.pdf ? "View certificate ↗" : "Verify on Credly ↗") + '</a>' : '');

    card.appendChild(media);
    card.appendChild(info);
    container.appendChild(card);
  });
}

function renderTools() {
  const container = document.getElementById("tools-container");
  if (!container) return;

  toolsData.forEach(function(t) {
    const card = document.createElement("div");
    card.className = "tool-card";
    card.innerHTML =
      '<div class="tool-logo"><img src="files/' + t.img + '" alt="' + t.name + ' logo"></div>' +
      '<div class="tool-name">' + t.name + '</div>' +
      '<div class="tool-use">' + t.use + '</div>';
    container.appendChild(card);
  });
}

function renderSamples() {
  const container = document.getElementById("samples-container");
  if (!container) return;

  workSamples.forEach(function(g) {
    const group = document.createElement("div");
    group.className = "sample-group";

    const title = document.createElement("h3");
    title.className = "sample-group-title";
    title.textContent = g.group;
    group.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "samples-grid";

    g.items.forEach(function(w) {
      const hasLink = !!w.link;
      const card = document.createElement(hasLink ? "a" : "div");
      card.className = "sample-card" + (hasLink ? "" : " is-pending");
      if (hasLink) {
        card.href = w.link;
        card.target = "_blank";
        card.rel = "noopener";
      }

      const thumb = w.img
        ? '<img class="sample-img" src="files/' + w.img + '" alt="' + w.title + ' preview">'
        : '<div class="sample-ph"><span>' + w.kind + '</span></div>';

      const chips = (w.tools || []).map(function(k) {
        const t = toolsData.find(function(x) { return x.key === k; });
        return t ? '<span class="sample-chip"><img src="files/' + t.img + '" alt="">' + t.name + '</span>' : "";
      }).join("");

      card.innerHTML =
        '<div class="sample-thumb">' + thumb + '</div>' +
        '<div class="sample-body">' +
          '<div class="sample-kind">' + w.kind + '</div>' +
          '<h3>' + w.title + '</h3>' +
          '<p class="sample-desc">' + w.desc + '</p>' +
          '<div class="sample-chips">' + chips + '</div>' +
          '<span class="sample-cta">' + (hasLink ? (w.linkLabel || "Open sample") + " ↗" : "Link coming soon") + '</span>' +
        '</div>';
      grid.appendChild(card);
    });

    group.appendChild(grid);
    container.appendChild(group);
  });
}

function renderExperience() {
  const container = document.getElementById("experience-container");
  if (!container) return;

  experienceData.forEach(function(e) {
    const bullets = e.highlights.map(function(h) { return "<li>" + h + "</li>"; }).join("");
    const tags = (e.tags || []).map(function(t) { return '<span class="tag">' + t + "</span>"; }).join("");

    const item = document.createElement("div");
    item.className = "edu-item";
    item.innerHTML =
      '<div class="edu-marker-col"><div class="edu-dot"></div><div class="edu-line"></div></div>' +
      '<div class="edu-card">' +
        '<div class="edu-degree">' + e.role + '</div>' +
        '<div class="edu-school">' + e.company + '</div>' +
        '<div class="edu-year">' + [e.period, e.location].filter(Boolean).join(' · ') + '</div>' +
        '<ul class="exp-list">' + bullets + '</ul>' +
        (tags ? '<div class="project-tech">' + tags + '</div>' : '') +
      '</div>';
    container.appendChild(item);
  });
}

function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll(".nav-links a");

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        links.forEach(function(link) {
          link.style.color = "";
        });
        const active = document.querySelector('.nav-links a[href="#' + entry.target.id + '"]');
        if (active) active.style.color = "var(--text)";
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(function(s) {
    observer.observe(s);
  });
}

/* ---------- Theme toggle ---------- */
function initThemeToggle() {
  const toggle = document.getElementById("theme-toggle");
  if (!toggle) return;

  const stored = localStorage.getItem("portfolio-theme");
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  const initial = stored || (prefersLight ? "light" : "dark");

  if (initial === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  }

  toggle.addEventListener("click", function() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    if (isLight) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("portfolio-theme", "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("portfolio-theme", "light");
    }
  });
}

/* ---------- Copy email buttons ---------- */
function initCopyEmail() {
  document.querySelectorAll(".copy-email-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
      const email = btn.getAttribute("data-email");
      const done = function() {
        const original = btn.textContent;
        btn.textContent = "✓";
        btn.classList.add("copied");
        btn.title = "Copied!";
        setTimeout(function() {
          btn.textContent = original;
          btn.classList.remove("copied");
          btn.title = "Copy email";
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done).catch(function() {
          fallbackCopy(email, done);
        });
      } else {
        fallbackCopy(email, done);
      }
    });
  });
}

function fallbackCopy(text, cb) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
  if (cb) cb();
}

/* ---------- Lightbox ---------- */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  if (!lightbox || !lightboxImg) return;

  function open(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || "";
    lightboxCaption.textContent = caption || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function close() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lightboxImg.src = "";
  }

  document.querySelectorAll("[data-lightbox]").forEach(function(el) {
    el.addEventListener("click", function(e) {
      e.preventDefault();
      const img = el.querySelector("img");
      const src = el.getAttribute("href") || (img ? img.src : "");
      const caption = el.getAttribute("data-caption") || (img ? img.alt : "");
      open(src, caption);
    });
  });

  closeBtn.addEventListener("click", close);
  lightbox.addEventListener("click", function(e) {
    if (e.target === lightbox) close();
  });
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") close();
  });
}

/* ---------- Back to top ---------- */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", function() {
    if (window.scrollY > 480) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  });

  btn.addEventListener("click", function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- Scroll reveal ---------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(function(el) { observer.observe(el); });
}

/* ---------- Auto-counting About stats ---------- */
function initStatCounters() {
  const projectsEl = document.getElementById("stat-projects");
  const badgesEl = document.getElementById("stat-badges");
  const leadershipEl = document.getElementById("stat-leadership");

  if (projectsEl) {
    projectsEl.dataset.target = document.querySelectorAll(".project-card").length;
  }
  if (badgesEl) {
    badgesEl.dataset.target = badgeData.length + certData.filter(function(c) { return !c.pending; }).length;
  }
  if (leadershipEl) {
    leadershipEl.dataset.target = leadershipData.length;
  }

  const counters = document.querySelectorAll(".stat-number[data-target]");
  if (!counters.length) return;

  function animateCount(el) {
    const target = parseInt(el.dataset.target, 10) || 0;
    const duration = 900;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function(el) { observer.observe(el); });
}

document.addEventListener("DOMContentLoaded", function() {
  renderCards(badgeData, "badges-container");
  renderCards(certData, "certs-container");
  renderExperience();
  renderTools();
  renderSamples();
  initScrollSpy();
  initThemeToggle();
  initCopyEmail();
  initLightbox();
  initBackToTop();
  initScrollReveal();
  initStatCounters();
});