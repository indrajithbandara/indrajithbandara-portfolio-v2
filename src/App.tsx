/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';

const FEATURED_BADGES = [
  {
    id: "5d3f2b7d-d16c-4138-94d5-099418588835",
    name: "Instructor 1 Year of Service",
    issuer: "Cisco",
    image_url: "https://images.credly.com/images/4802acaa-a2f7-49be-9a8e-666fa3f42e41/linkedin_thumb_C05-743250-00_Cisco_Networking_Academy_Badge_Instructor_v4a-01-no-year.png",
    verify_url: "https://www.credly.com/badges/5d3f2b7d-d16c-4138-94d5-099418588835"
  },
  {
    id: "873303f9-176a-48e8-bb9d-a5664aee75ac",
    name: "CCNP: Advanced Routing",
    issuer: "Cisco",
    image_url: "https://images.credly.com/images/3bb1a127-e4e4-47ac-b83f-6a9fbf343f00/linkedin_thumb_CCNP_ENARSI.png",
    verify_url: "https://www.credly.com/badges/873303f9-176a-48e8-bb9d-a5664aee75ac"
  },
  {
    id: "78a3a417-9217-45dd-8919-754853ba6f15",
    name: "Google Cybersecurity Professional Certificate",
    issuer: "Google",
    image_url: "https://images.credly.com/images/0bf0f2da-a699-4c82-82e2-56dcf1f2e1c7/linkedin_thumb_image.png",
    verify_url: "https://www.credly.com/badges/78a3a417-9217-45dd-8919-754853ba6f15"
  },
  {
    id: "60a3e6a2-b322-46e8-9a99-f5ecdb2cd910",
    name: "Microsoft IT Support Specialist Professional Certificate",
    issuer: "Microsoft",
    image_url: "https://images.credly.com/images/3d067b05-426f-4650-ab83-ae3014e7e0c1/linkedin_thumb_blob",
    verify_url: "https://www.credly.com/badges/60a3e6a2-b322-46e8-9a99-f5ecdb2cd910"
  },
  {
    id: "ee279fd4-78e2-493a-ab58-4e8f0e96740f",
    name: "Multicloud Network Associate",
    issuer: "Aviatrix",
    image_url: "https://images.credly.com/images/e3c001fd-161d-433a-a7a4-049556d6112d/linkedin_thumb_blob",
    verify_url: "https://www.credly.com/badges/ee279fd4-78e2-493a-ab58-4e8f0e96740f"
  },
  {
    id: "b89c3626-4b78-4db2-9bd4-9dadc595a83c",
    name: "Google IT Support Certificate",
    issuer: "Google",
    image_url: "https://images.credly.com/images/ae2f5bae-b110-4ea1-8e26-77cf5f76c81e/linkedin_thumb_GCC_badge_IT_Support_1000x1000.png",
    verify_url: "https://www.credly.com/badges/b89c3626-4b78-4db2-9bd4-9dadc595a83c"
  },
  {
    id: "2eeb928f-2880-4618-9618-0c0540278717",
    name: "Fortinet Certified Fundamentals Cybersecurity",
    issuer: "Fortinet",
    image_url: "https://images.credly.com/images/22a0ece5-ff05-4594-8320-25e55e9ae203/linkedin_thumb_image.png",
    verify_url: "https://www.credly.com/badges/2eeb928f-2880-4618-9618-0c0540278717"
  },
  {
    id: "b0013760-4c7f-4320-90ff-42be2f42279d",
    name: "GitOps Fundamentals",
    issuer: "Codefresh",
    image_url: "https://images.credly.com/images/fbd71e9c-07f7-4a8b-a874-2bf5001a6dbf/linkedin_thumb_blob",
    verify_url: "https://www.credly.com/badges/b0013760-4c7f-4320-90ff-42be2f42279d"
  },
  {
    id: "9f7a9b0a-d94a-494c-a4b6-581cc3411f14",
    name: "Getting Ready to Teach Cybersecurity Essentials",
    issuer: "Cisco",
    image_url: "https://images.credly.com/images/4f7b8e9d-bc9f-4041-a75b-e3b4a2b59fed/linkedin_thumb_blob",
    verify_url: "https://www.credly.com/badges/9f7a9b0a-d94a-494c-a4b6-581cc3411f14"
  },
  {
    id: "485f9368-c565-4d7c-b779-04f66c2c2fd9",
    name: "Industrial Cybersecurity Essentials",
    issuer: "Cisco",
    image_url: "https://images.credly.com/images/94557bc5-88cf-4607-a99b-88cb12f387cf/linkedin_thumb_blob",
    verify_url: "https://www.credly.com/badges/485f9368-c565-4d7c-b779-04f66c2c2fd9"
  },
  {
    id: "4c82909b-444a-486b-8b9d-a5664aee75ac",
    name: "Cisco Certified Specialist - Enterprise Core",
    issuer: "Cisco",
    image_url: "https://images.credly.com/images/e544ac8f-cd4e-4262-9de1-1174680b3bb4/blob",
    verify_url: "https://www.credly.com/badges/4c82909b-444a-486b-8b9d-a5664aee75ac"
  },
  {
    id: "f23a378d-bf7c-4279-be78-3a2bfcc2962e",
    name: "Meta Data Analyst Professional Certificate",
    issuer: "Meta",
    image_url: "https://images.credly.com/images/4dd82f2c-e7eb-4b64-bb24-f4351f596220/linkedin_thumb_image.png",
    verify_url: "https://www.credly.com/badges/f23a378d-bf7c-4279-be78-3a2bfcc2962e"
  }
];

export default function App() {
  useEffect(() => {
    /* =========================================================
   Indrajith Bandara — Portfolio
   Vanilla JS only. No dependencies.
   ========================================================= */

(function () {
  "use strict";

  init();

  function init() {
    setYear();
    hidePreloader();
    initNav();
    initThemeToggle();
    initBackToTop();
    initTypingEffect();
    initNetworkCanvas();
    initScrollReveal();
    initSkillBars();
    initCounters();
    initLiveGithubStats();
    initContactForm();
  }

  /* ---------- theme toggle (dark default, light optional) ---------- */
  function initThemeToggle() {
    var toggle = document.getElementById("themeToggle");
    var root = document.documentElement;
    if (!toggle) return;

    var saved = null;
    try {
      saved = window.localStorage.getItem("ib-theme");
    } catch (e) {
      saved = null;
    }
    if (saved === "light") root.setAttribute("data-theme", "light");

    toggle.addEventListener("click", function () {
      var isLight = root.getAttribute("data-theme") === "light";
      if (isLight) {
        root.removeAttribute("data-theme");
      } else {
        root.setAttribute("data-theme", "light");
      }
      try {
        window.localStorage.setItem("ib-theme", isLight ? "dark" : "light");
      } catch (e) {
        /* localStorage unavailable — theme just won't persist across reloads */
      }
    });
  }

  /* ---------- live GitHub stats (followers / stars) via public API ---------- */
  function initLiveGithubStats() {
    var followersEl = document.getElementById("ghFollowers");
    var starsEl = document.getElementById("ghStars");
    if (!followersEl && !starsEl) return;

    fetch("https://api.github.com/users/indrajithbandara")
      .then(function (res) {
        return res.ok ? res.json() : null;
      })
      .then(function (data) {
        if (data && followersEl && typeof data.followers === "number") {
          followersEl.setAttribute("data-count", String(data.followers));
        }
      })
      .catch(function () {
        /* network/API unavailable — static fallback count already in data-count stays */
      });

    // Stars require summing across repos; GitHub's API doesn't expose a
    // single "total stars" field, so this stays on the static fallback
    // unless you wire up a aggregator like github-readme-stats (already
    // embedded visually in the GitHub Statistics section above).
  }

  /* ---------- footer year ---------- */
  function setYear() {
    var el = document.getElementById("year");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ---------- preloader ---------- */
  function hidePreloader() {
    var pre = document.getElementById("preloader");
    if (!pre) return;
    if (document.readyState === "complete") {
      setTimeout(function () {
        pre.classList.add("is-hidden");
      }, 400);
    } else {
      window.addEventListener("load", function () {
        setTimeout(function () {
          pre.classList.add("is-hidden");
        }, 400);
      });
    }
  }

  /* ---------- nav: scrolled state + mobile toggle ---------- */
  function initNav() {
    var nav = document.getElementById("nav");
    var toggle = document.getElementById("navToggle");
    var links = document.getElementById("navLinks");

    function onScroll() {
      if (window.scrollY > 12) nav.classList.add("is-scrolled");
      else nav.classList.remove("is-scrolled");
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (toggle && links) {
      toggle.addEventListener("click", function () {
        var isOpen = links.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });

      links.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          links.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  /* ---------- back to top ---------- */
  function initBackToTop() {
    var btn = document.getElementById("backToTop");
    if (!btn) return;
    window.addEventListener(
      "scroll",
      function () {
        if (window.scrollY > 480) btn.classList.add("is-visible");
        else btn.classList.remove("is-visible");
      },
      { passive: true }
    );
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- hero terminal typing effect ---------- */
  function initTypingEffect() {
    var nameEl = document.getElementById("typedName");
    var roleEl = document.getElementById("typedRole");
    if (!nameEl || !roleEl) return;

    var name = "Indrajith Bandara";
    var roles = [
      "Cybersecurity Advisor",
      "Cisco Instructor Trainer",
      "Networking Specialist",
      "Cloud Computing Trainer",
      "Open Source Developer"
    ];

    typeText(nameEl, name, 55, function () {
      cycleRoles(roleEl, roles, 0);
    });
  }

  function typeText(el, text, speed, onDone) {
    var i = 0;
    (function step() {
      if (i <= text.length) {
        el.textContent = text.slice(0, i);
        i++;
        setTimeout(step, speed);
      } else if (onDone) {
        onDone();
      }
    })();
  }

  function cycleRoles(el, roles, index) {
    var current = roles[index % roles.length];
    var i = 0;
    var typing = true;

    (function step() {
      if (typing) {
        el.textContent = current.slice(0, i);
        i++;
        if (i <= current.length) {
          setTimeout(step, 45);
        } else {
          setTimeout(function () {
            typing = false;
            step();
          }, 1400);
        }
      } else {
        el.textContent = current.slice(0, i);
        i--;
        if (i >= 0) {
          setTimeout(step, 25);
        } else {
          setTimeout(function () {
            cycleRoles(el, roles, index + 1);
          }, 200);
        }
      }
    })();
  }

  /* ---------- ambient network-node canvas in hero ---------- */
  function initNetworkCanvas() {
    var canvas = document.getElementById("netCanvas") as HTMLCanvasElement;
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var hero = canvas.closest(".hero") as HTMLElement;
    if (!hero) return;
    var nodes = [];
    var W, H;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      W = canvas.width = hero.offsetWidth;
      H = canvas.height = hero.offsetHeight;
      var count = Math.max(18, Math.floor((W * H) / 60000));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(0, 224, 143, 0.10)";
      ctx.lineWidth = 1;

      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i];
        if (!reduceMotion) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > W) a.vx *= -1;
          if (a.y < 0 || a.y > H) a.vy *= -1;
        }
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j];
          var dx = a.x - b.x,
            dy = a.y - b.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.globalAlpha = 1 - dist / 150;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      ctx.fillStyle = "rgba(0, 224, 143, 0.45)";
      for (var k = 0; k < nodes.length; k++) {
        ctx.beginPath();
        ctx.arc(nodes[k].x, nodes[k].y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  /* ---------- scroll reveal for [data-aos] elements ---------- */
  function initScrollReveal() {
    var items = document.querySelectorAll("[data-aos]");
    if (!("IntersectionObserver" in window) || items.length === 0) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- animated skill progress bars ---------- */
  function initSkillBars() {
    var skills = document.querySelectorAll(".skill");
    if (skills.length === 0 || !("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var fill = entry.target.querySelector(".skill__fill") as HTMLElement;
            var level = entry.target.getAttribute("data-level") || "0";
            if (fill) fill.style.width = level + "%";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    skills.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- animated number counters ---------- */
  function initCounters() {
    var counters = document.querySelectorAll(".stat__num");
    if (counters.length === 0 || !("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach(function (el) {
      observer.observe(el);
    });
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var duration = 1200;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(step);
  }

  function initContactForm() {
    var form = document.getElementById("contactForm") as HTMLFormElement;
    if (!form) return;
    var submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement;
    if (!submitBtn) return;
    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      var formData = new FormData(form);
      var originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = "Sending...";
      try {
        var response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData
        });
        var result = await response.json();
        if (result.success) {
          alert("✅ Message sent successfully!");
          form.reset();
        } else {
          alert("❌ " + result.message);
        }
      } catch (err) {
        alert("❌ Failed to send message.");
      }
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    });
  }
})();
  }, []);

  return (
    <>
      

  {/* ============ PRELOADER ============ */}
  <div className="preloader" id="preloader" aria-hidden="true">
    <span className="preloader__bracket">&lt;</span>
    <span className="preloader__text">IB</span>
    <span className="preloader__bracket">/&gt;</span>
  </div>

  {/* ============ NAV ============ */}
  <header className="nav" id="nav">
    <div className="nav__inner container">
      <a href="#home" className="nav__logo" aria-label="Indrajith Bandara home">
        <span className="nav__logo-bracket">&lt;</span>IB<span className="nav__logo-bracket">/&gt;</span>
      </a>

      <nav className="nav__links" id="navLinks">
        <a href="#about" className="nav__link">about</a>
        <a href="#skills" className="nav__link">skills</a>
        <a href="#experience" className="nav__link">experience</a>
        <a href="#certifications" className="nav__link">certs</a>
        <a href="#projects" className="nav__link">projects</a>
        <a href="#github-stats" className="nav__link">github</a>
        <a href="#badges" className="nav__link">badges</a>
        <a href="#blog" className="nav__link">writing</a>
        <a href="#contact" className="nav__link nav__link--cta">contact</a>
      </nav>

      <div className="nav__actions">
        <button className="theme-toggle" id="themeToggle" aria-label="Toggle light/dark theme" title="Toggle theme">
          <svg className="theme-toggle__sun" width="17" height="17" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.8"/><path d="M12 1v3M12 20v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M1 12h3M20 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
          <svg className="theme-toggle__moon" width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></svg>
        </button>
        <button className="nav__toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <main>
    {/* ============ HERO ============ */}
    <section className="hero" id="home">
      <canvas className="hero__net" id="netCanvas" aria-hidden="true"></canvas>

      <div className="container hero__grid">
        <div className="hero__terminal" data-aos>
          <div className="terminal">
            <div className="terminal__bar">
              <span className="terminal__dot terminal__dot--r"></span>
              <span className="terminal__dot terminal__dot--y"></span>
              <span className="terminal__dot terminal__dot--g"></span>
              <span className="terminal__title">guest@indrajith — zsh</span>
            </div>
            <div className="terminal__body" id="terminalBody">
              <p className="terminal__line"><span className="terminal__prompt">guest@indrajith:~$</span> whoami</p>
              <p className="terminal__out" id="typedName"></p>
              <p className="terminal__line"><span className="terminal__prompt">guest@indrajith:~$</span> cat role.txt</p>
              <p className="terminal__out terminal__out--role" id="typedRole"></p>
              <p className="terminal__line"><span className="terminal__prompt">guest@indrajith:~$</span> <span className="terminal__cursor" id="cmdCursor">_</span></p>
            </div>
          </div>
        </div>

        <div className="hero__content">
          <p className="eyebrow"><span className="eyebrow__dot"></span>$ status --online</p>
          <h1 className="hero__title">
            Indrajith<br />
            <span className="text-accent">Bandara</span>
          </h1>
          <p className="hero__subtitle">
            Advisor (ASC/IT) · Excellence Oriented Support &amp; Training Center<br />
            Acting on behalf of <span className="text-accent-soft">Cisco Networking Academy</span>
          </p>
          <p className="hero__mission">
            Empowering students worldwide through Cybersecurity, Networking, Cloud Computing &amp; Open&nbsp;Source Education.
          </p>

          <div className="hero__cta">
            <a href="assets/cv/Indrajith_Bandara_CV.pdf" className="btn btn--solid" download>
              <span>Download CV</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 4v12m0 0l-5-5m5 5l5-5M4 20h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
            <a href="#projects" className="btn btn--ghost">
              <span>View Projects</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m0 0l-6-6m6 6l-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
          </div>

          <div className="hero__socials">
            <a href="https://github.com/indrajithbandara" target="_blank" rel="noopener" aria-label="GitHub" className="social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.9.57.1.78-.25.78-.55v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.74.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.24 2.75.12 3.04.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.77 1.07.77 2.16v3.2c0 .31.21.65.79.55A10.51 10.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/indrajithbandara" target="_blank" rel="noopener" aria-label="LinkedIn" className="social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>
            </a>
            <a href="mailto:indrajithbandarasl@gmail.com" aria-label="Email" className="social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 5h18v14H3V5Z" stroke="currentColor" strokeWidth="1.6"/><path d="M3 6l9 7 9-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
            <a href="https://x.com/HeyIndrajith" target="_blank" rel="noopener" aria-label="X (Twitter)" className="social-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.4 8.46L23 22h-6.9l-5.4-7.06L4.6 22H1.5l7.9-9.03L1 2h7l4.9 6.43L18.9 2Zm-2.4 18h1.9L7.6 4H5.6l10.9 16Z"/></svg>
            </a>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll down">
        <span></span>
      </a>
    </section>

    {/* ============ ABOUT ============ */}
    <section className="section" id="about">
      <div className="container">
        <p className="eyebrow">$ cat about.md</p>
        <h2 className="section__title">About <span className="text-accent">Me</span></h2>

        <div className="about__grid">
          <div className="about__photo" data-aos>
            <div className="photo-frame">
              <img src="assets/images/profile.jpg?v=2" alt="Portrait of Indrajith Bandara" loading="lazy" />
              <span className="photo-frame__tag">root@academy:~#</span>
            </div>
          </div>

          <div className="about__copy" data-aos>
            <p>
              I'm an Advisor at the Excellence Oriented Support &amp; Training Center, acting on behalf of the
              <strong className="text-accent-soft">Cisco Networking Academy</strong>. My GitHub bio sums it up best:
              <em>networking &amp; cybersecurity professional, Cisco instructor</em>, passionate about making
              technology accessible through teaching and real-world applications.
            </p>
            <p>
              Over the years I've worn many hats: Cisco Instructor Trainer, cloud trainer across AWS and Oracle
              curricula, ethical hacking mentor, and open source contributor — currently shipping
              <a href="https://github.com/indrajithbandara/Privacy-Lock-App" target="_blank" rel="noopener" className="text-accent-soft">Privacy Lock App</a>,
              an Android privacy &amp; app-locking tool built with Kotlin and Jetpack Compose. What ties everything
              together is one belief — technical knowledge only matters when it's passed on.
            </p>
            <p>
              Based in Diyathalawa, Sri Lanka, I partner with global academies including Cisco, Oracle, AWS,
              Red&nbsp;Hat, Palo&nbsp;Alto&nbsp;Networks, Broadcom (VMware), Fortinet, Coursera, and
              LinkedIn&nbsp;Learning to bring industry-grade training to students who wouldn't otherwise have
              access to it.
            </p>

            <div className="about__roles">
              <span className="chip">Cybersecurity Advisor</span>
              <span className="chip">Cisco Instructor Trainer</span>
              <span className="chip">Networking Specialist</span>
              <span className="chip">Cloud Computing Trainer</span>
              <span className="chip">Programming Educator</span>
              <span className="chip">Technical Mentor</span>
              <span className="chip">Open Source Developer</span>
            </div>

            <div className="about__stats">
              <div className="stat">
                <span className="stat__num" data-count="273">0</span><span className="stat__plus">+</span>
                <span className="stat__label">Digital Badges</span>
              </div>
              <div className="stat">
                <span className="stat__num" id="ghFollowers" data-count="1500">0</span><span className="stat__plus">+</span>
                <span className="stat__label">GitHub Followers</span>
              </div>
              <div className="stat">
                <span className="stat__num" id="ghStars" data-count="5000">0</span><span className="stat__plus">+</span>
                <span className="stat__label">GitHub Stars</span>
              </div>
              <div className="stat">
                <span className="stat__num" data-count="9">0</span>
                <span className="stat__label">Academy Partnerships</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ============ SKILLS ============ */}
    <section className="section section--alt" id="skills">
      <div className="container">
        <p className="eyebrow">$ ./scan --skills</p>
        <h2 className="section__title">Technical <span className="text-accent">Skills</span></h2>

        <div className="skills__grid">
          <div className="skills__col" data-aos>
            <h3 className="skills__col-title">Security &amp; Networking</h3>
            <div className="skill" data-level="95">
              <div className="skill__head"><span>Cybersecurity</span><span className="skill__pct">95%</span></div>
              <div className="skill__bar"><span className="skill__fill"></span></div>
            </div>
            <div className="skill" data-level="90">
              <div className="skill__head"><span>Networking</span><span className="skill__pct">90%</span></div>
              <div className="skill__bar"><span className="skill__fill"></span></div>
            </div>
            <div className="skill" data-level="88">
              <div className="skill__head"><span>Ethical Hacking</span><span className="skill__pct">88%</span></div>
              <div className="skill__bar"><span className="skill__fill"></span></div>
            </div>
            <div className="skill" data-level="85">
              <div className="skill__head"><span>Cisco Technologies</span><span className="skill__pct">85%</span></div>
              <div className="skill__bar"><span className="skill__fill"></span></div>
            </div>
            <div className="skill" data-level="80">
              <div className="skill__head"><span>Network Security</span><span className="skill__pct">80%</span></div>
              <div className="skill__bar"><span className="skill__fill"></span></div>
            </div>
            <div className="skill" data-level="78">
              <div className="skill__head"><span>API Security</span><span className="skill__pct">78%</span></div>
              <div className="skill__bar"><span className="skill__fill"></span></div>
            </div>
          </div>

          <div className="skills__col" data-aos>
            <h3 className="skills__col-title">Cloud &amp; Platforms</h3>
            <div className="skill" data-level="86">
              <div className="skill__head"><span>Cloud Computing</span><span className="skill__pct">86%</span></div>
              <div className="skill__bar"><span className="skill__fill"></span></div>
            </div>
            <div className="skill" data-level="82">
              <div className="skill__head"><span>Cisco DevNet</span><span className="skill__pct">82%</span></div>
              <div className="skill__bar"><span className="skill__fill"></span></div>
            </div>
            <div className="skill" data-level="84">
              <div className="skill__head"><span>Linux</span><span className="skill__pct">84%</span></div>
              <div className="skill__bar"><span className="skill__fill"></span></div>
            </div>
            <div className="skill" data-level="70">
              <div className="skill__head"><span>IoT</span><span className="skill__pct">70%</span></div>
              <div className="skill__bar"><span className="skill__fill"></span></div>
            </div>
            <div className="skill" data-level="68">
              <div className="skill__head"><span>Data Analytics</span><span className="skill__pct">68%</span></div>
              <div className="skill__bar"><span className="skill__fill"></span></div>
            </div>
            <div className="skill" data-level="65">
              <div className="skill__head"><span>AI</span><span className="skill__pct">65%</span></div>
              <div className="skill__bar"><span className="skill__fill"></span></div>
            </div>
          </div>

          <div className="skills__col" data-aos>
            <h3 className="skills__col-title">Programming</h3>
            <div className="skill" data-level="88">
              <div className="skill__head"><span>Python</span><span className="skill__pct">88%</span></div>
              <div className="skill__bar"><span className="skill__fill"></span></div>
            </div>
            <div className="skill" data-level="80">
              <div className="skill__head"><span>JavaScript</span><span className="skill__pct">80%</span></div>
              <div className="skill__bar"><span className="skill__fill"></span></div>
            </div>
            <div className="skill" data-level="75">
              <div className="skill__head"><span>C Programming</span><span className="skill__pct">75%</span></div>
              <div className="skill__bar"><span className="skill__fill"></span></div>
            </div>
            <div className="skill" data-level="72">
              <div className="skill__head"><span>C++</span><span className="skill__pct">72%</span></div>
              <div className="skill__bar"><span className="skill__fill"></span></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ============ EXPERIENCE ============ */}
    <section className="section" id="experience">
      <div className="container">
        <p className="eyebrow">$ git log --experience</p>
        <h2 className="section__title">Professional <span className="text-accent">Experience</span></h2>

        <div className="timeline">
          <div className="timeline__item" data-aos>
            <div className="timeline__dot"></div>
            <div className="timeline__card">
              <span className="timeline__date">Present</span>
              <h3>Advisor (ASC/IT)</h3>
              <p className="timeline__org">Excellence Oriented Support &amp; Training Center — on behalf of Cisco Networking Academy</p>
              <p>Leading academy operations, instructor enablement, and curriculum delivery across cybersecurity, networking, and cloud programs.</p>
            </div>
          </div>

          <div className="timeline__item" data-aos>
            <div className="timeline__dot"></div>
            <div className="timeline__card">
              <span className="timeline__date">Ongoing</span>
              <h3>Cisco Instructor Trainer</h3>
              <p className="timeline__org">Cisco Networking Academy</p>
              <p>Training and certifying instructors across networking, cybersecurity, and DevNet curricula for academies worldwide.</p>
            </div>
          </div>

          <div className="timeline__item" data-aos>
            <div className="timeline__dot"></div>
            <div className="timeline__card">
              <span className="timeline__date">Ongoing</span>
              <h3>Cloud Computing Trainer</h3>
              <p className="timeline__org">AWS Academy · Oracle Academy</p>
              <p>Delivering cloud computing programs and mentoring learners toward industry cloud certifications.</p>
            </div>
          </div>

          <div className="timeline__item" data-aos>
            <div className="timeline__dot"></div>
            <div className="timeline__card">
              <span className="timeline__date">Ongoing</span>
              <h3>Technical Mentor &amp; Open Source Developer</h3>
              <p className="timeline__org">CodePath Mentor Network · APIsec University</p>
              <p>Mentoring students in programming and API security, and contributing to open source security tooling.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ============ CERTIFICATIONS ============ */}
    <section className="section section--alt" id="certifications">
      <div className="container">
        <p className="eyebrow">$ ls ./certifications</p>
        <h2 className="section__title">Certifications &amp; <span className="text-accent">Partnerships</span></h2>

        <div className="cert__grid">
          <div className="cert-card" data-aos>
            <span className="cert-card__icon">◆</span>
            <h3>Certified Cybersecurity Educator Professional</h3>
            <p>CCEP — recognised credential for cybersecurity education practice.</p>
          </div>
          <div className="cert-card" data-aos>
            <span className="cert-card__icon">◆</span>
            <h3>Oracle Cloud Foundations</h3>
            <p>Certified in Oracle Cloud Infrastructure fundamentals.</p>
          </div>
          <div className="cert-card" data-aos>
            <span className="cert-card__icon">◆</span>
            <h3>APIsec University Ambassador</h3>
            <p>Advocating API security education within the academy community.</p>
          </div>
          <div className="cert-card" data-aos>
            <span className="cert-card__icon">◆</span>
            <h3>AI Frontier Network Member</h3>
            <p>Active member exploring applied AI in education and security.</p>
          </div>
        </div>

        <div className="partners">
          <p className="partners__label">Trusted training partnerships</p>
          <div className="partners__grid">
            <span className="partner-pill">Cisco Networking Academy</span>
            <span className="partner-pill">Oracle Academy</span>
            <span className="partner-pill">AWS Academy</span>
            <span className="partner-pill">Red Hat Academy</span>
            <span className="partner-pill">Palo Alto Networks</span>
            <span className="partner-pill">Broadcom (VMware)</span>
            <span className="partner-pill">Fortinet</span>
            <span className="partner-pill">Coursera</span>
            <span className="partner-pill">LinkedIn Learning</span>
          </div>
        </div>
      </div>
    </section>

    {/* ============ EDUCATION ============ */}
    <section className="section" id="education">
      <div className="container">
        <p className="eyebrow">$ cat education.log</p>
        <h2 className="section__title"><span className="text-accent">Education</span></h2>

        <div className="timeline timeline--compact">
          <div className="timeline__item" data-aos>
            <div className="timeline__dot"></div>
            <div className="timeline__card">
              <span className="timeline__date">Continuous Learning</span>
              <h3>Cybersecurity &amp; Networking Specialization</h3>
              <p className="timeline__org">Cisco Networking Academy · Oracle Academy · AWS Academy</p>
              <p>Ongoing professional certification across security, networking, and cloud platforms — 273+ digital badges earned to date.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ============ DIGITAL BADGES ============ */}
    <section className="section section--alt" id="badges">
      <div className="container">
        <p className="eyebrow">$ curl badges --count</p>
        <h2 className="section__title">Digital <span className="text-accent">Badges</span></h2>
        <p className="section__lede">A snapshot from a growing collection of <strong className="text-accent-soft">273+</strong> verified digital credentials.</p>

        <div className="badges__grid">
          {FEATURED_BADGES.map((badge) => (
            <div className="badge-card" key={badge.id} data-aos>
              <img src={badge.image_url} alt={badge.name} className="badge-card__img" referrerPolicy="no-referrer" />
              <h3 className="badge-card__title" title={badge.name}>{badge.name}</h3>
              <div className="badge-card__issuer">{badge.issuer}</div>
              <a href={badge.verify_url} target="_blank" rel="noopener noreferrer" className="badge-card__button">
                <span>View Badge</span>
                <span>↗</span>
              </a>
            </div>
          ))}
        </div>

        <div className="badges__actions" data-aos>
          <a href="https://www.credly.com/users/indrajithbandara" target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
            <span>View All 273+ Digital Badges</span>
            <span>↗</span>
          </a>
        </div>
      </div>
    </section>

    {/* ============ GITHUB STATISTICS ============ */}
    <section className="section" id="github-stats">
      <div className="container">
        <p className="eyebrow">$ curl api.github.com/users/indrajithbandara</p>
        <h2 className="section__title">GitHub <span className="text-accent">Statistics</span></h2>
        <p className="section__lede">Live activity, pulled straight from <a href="https://github.com/indrajithbandara" target="_blank" rel="noopener" className="text-accent-soft">github.com/indrajithbandara</a>.</p>

        <div className="ghstats__grid">
          <img src="https://github-readme-stats-eight-theta.vercel.app/api?username=indrajithbandara&show_icons=true&theme=transparent&hide_border=true&title_color=00e08f&icon_color=00e08f&text_color=93a39e" alt="Indrajith Bandara's GitHub stats" loading="lazy" className="ghstats__img" data-aos />
          <img src="https://streak-stats.demolab.com/?user=indrajithbandara&theme=transparent&hide_border=true&ring=00e08f&fire=00e08f&currStreakLabel=00e08f" alt="Indrajith Bandara's GitHub streak" loading="lazy" className="ghstats__img" data-aos />
          <img src="https://github-readme-stats-eight-theta.vercel.app/api/top-langs/?username=indrajithbandara&theme=transparent&hide_border=true&layout=compact&title_color=00e08f&text_color=93a39e" alt="Indrajith Bandara's most used languages" loading="lazy" className="ghstats__img ghstats__img--wide" data-aos />
        </div>
        <p className="ghstats__note">Stats refresh automatically — they're generated live by github-readme-stats, not hard-coded.</p>
      </div>
    </section>

    {/* ============ PROJECTS ============ */}
    <section className="section section--alt" id="projects">
      <div className="container">
        <p className="eyebrow">$ ls ./projects --tree</p>
        <h2 className="section__title">Featured <span className="text-accent">Projects</span></h2>

        <div className="projects__grid">

          <article className="project-card" data-aos>
            <div className="project-card__top">
              <span className="project-card__icon">🔒</span>
              <div className="project-card__links">
                <a href="https://github.com/indrajithbandara/Privacy-Lock-App" target="_blank" rel="noopener" aria-label="Source code">⌥</a>
              </div>
            </div>
            <h3>Privacy Lock App</h3>
            <p>A modern Android privacy app built with Kotlin &amp; Jetpack Compose — secure app locking, biometric authentication, and a premium UX. Pinned on GitHub.</p>
            <div className="project-card__tags"><span>Kotlin</span><span>Jetpack Compose</span><span>Android</span></div>
          </article>

          <article className="project-card" data-aos>
            <div className="project-card__top">
              <span className="project-card__icon">✉</span>
              <div className="project-card__links">
                <a href="#" aria-label="Source code">⌥</a>
                <a href="#" aria-label="Live demo">↗</a>
              </div>
            </div>
            <h3>Origo Mail</h3>
            <p>A lightweight, privacy-first webmail client built with a focus on clean UX and minimal data retention.</p>
            <div className="project-card__tags"><span>Web</span><span>Privacy</span></div>
          </article>

          <article className="project-card" data-aos>
            <div className="project-card__top">
              <span className="project-card__icon">▦</span>
              <div className="project-card__links">
                <a href="#" aria-label="Source code">⌥</a>
                <a href="#" aria-label="Live demo">↗</a>
              </div>
            </div>
            <h3>QR Generator</h3>
            <p>A fast, dependency-light QR code generator supporting custom colors, logos, and batch export.</p>
            <div className="project-card__tags"><span>JavaScript</span><span>Tool</span></div>
          </article>

          <article className="project-card" data-aos>
            <div className="project-card__top">
              <span className="project-card__icon">⚿</span>
              <div className="project-card__links">
                <a href="#" aria-label="Source code">⌥</a>
                <a href="#" aria-label="Live demo">↗</a>
              </div>
            </div>
            <h3>Password Generator</h3>
            <p>A cryptographically sound password generator with entropy scoring and custom policy rules.</p>
            <div className="project-card__tags"><span>Security</span><span>Python</span></div>
          </article>

          <article className="project-card" data-aos>
            <div className="project-card__top">
              <span className="project-card__icon">🛡</span>
              <div className="project-card__links">
                <a href="#" aria-label="Source code">⌥</a>
                <a href="#" aria-label="Live demo">↗</a>
              </div>
            </div>
            <h3>Cybersecurity Dashboard</h3>
            <p>A real-time dashboard visualising network threats, login anomalies, and system health metrics.</p>
            <div className="project-card__tags"><span>Dashboard</span><span>Security</span></div>
          </article>

          <article className="project-card" data-aos>
            <div className="project-card__top">
              <span className="project-card__icon">⌬</span>
              <div className="project-card__links">
                <a href="#" aria-label="Source code">⌥</a>
                <a href="#" aria-label="Live demo">↗</a>
              </div>
            </div>
            <h3>Network Tools</h3>
            <p>A CLI toolkit bundling ping sweeps, port scans, and subnet calculators for everyday network admin.</p>
            <div className="project-card__tags"><span>Networking</span><span>CLI</span></div>
          </article>

          <article className="project-card" data-aos>
            <div className="project-card__top">
              <span className="project-card__icon">🐧</span>
              <div className="project-card__links">
                <a href="#" aria-label="Source code">⌥</a>
                <a href="#" aria-label="Live demo">↗</a>
              </div>
            </div>
            <h3>Linux Utilities</h3>
            <p>A collection of shell scripts for system hardening, log auditing, and routine sysadmin tasks.</p>
            <div className="project-card__tags"><span>Linux</span><span>Bash</span></div>
          </article>

          <article className="project-card" data-aos>
            <div className="project-card__top">
              <span className="project-card__icon">⌥</span>
              <div className="project-card__links">
                <a href="#" aria-label="Source code">⌥</a>
                <a href="#" aria-label="Live demo">↗</a>
              </div>
            </div>
            <h3>GitHub Portfolio</h3>
            <p>This very site — a hand-built, framework-free portfolio focused on performance and accessibility.</p>
            <div className="project-card__tags"><span>HTML/CSS/JS</span><span>Open Source</span></div>
          </article>

        </div>
      </div>
    </section>

    {/* ============ TEACHING & TRAINING ============ */}
    <section className="section" id="teaching">
      <div className="container">
        <p className="eyebrow">$ ./teach --impact</p>
        <h2 className="section__title">Teaching &amp; <span className="text-accent">Training</span></h2>

        <div className="teaching__grid">
          <div className="teaching-card" data-aos>
            <h3>Instructor Training</h3>
            <p>Certifying new Cisco instructors across networking and cybersecurity curricula, ensuring consistent training quality across academies.</p>
          </div>
          <div className="teaching-card" data-aos>
            <h3>Cloud Bootcamps</h3>
            <p>Running AWS and Oracle Cloud bootcamps for students transitioning into cloud and DevOps careers.</p>
          </div>
          <div className="teaching-card" data-aos>
            <h3>Student Mentorship</h3>
            <p>One-on-one mentoring through the CodePath network, guiding learners from first line of code to job-ready engineer.</p>
          </div>
          <div className="teaching-card" data-aos>
            <h3>Security Awareness Workshops</h3>
            <p>Hands-on ethical hacking and API security workshops designed to build practical, lab-first intuition.</p>
          </div>
        </div>
      </div>
    </section>

    {/* ============ ACHIEVEMENTS / OPEN SOURCE ============ */}
    <section className="section section--alt" id="achievements">
      <div className="container">
        <p className="eyebrow">$ git log --achievements -p</p>
        <h2 className="section__title">Achievements &amp; <span className="text-accent">Open Source</span></h2>

        <div className="achieve__grid">
          <div className="achieve-card" data-aos>
            <span className="achieve-card__num">273+</span>
            <p>Digital badges earned across security, cloud, and networking domains</p>
          </div>
          <div className="achieve-card" data-aos>
            <span className="achieve-card__num">CCEP</span>
            <p>Certified Cybersecurity Educator Professional credential holder</p>
          </div>
          <div className="achieve-card" data-aos>
            <span className="achieve-card__num">9</span>
            <p>Active academy &amp; industry training partnerships</p>
          </div>
          <div className="achieve-card" data-aos>
            <span className="achieve-card__num">OSS</span>
            <p>Active contributor to open source security &amp; networking tooling</p>
          </div>
        </div>
      </div>
    </section>

    {/* ============ GALLERY ============ */}
    <section className="section" id="gallery">
      <div className="container">
        <p className="eyebrow">$ ls ./gallery</p>
        <h2 className="section__title">Certificate &amp; Event <span className="text-accent">Gallery</span></h2>
        <p className="section__lede">A visual log of certifications, workshops, and training events — swap these placeholders for real photos and certificate scans.</p>

        <div className="gallery__grid">
          <figure className="gallery-item" data-aos><span>📜</span><figcaption>Certification ceremony</figcaption></figure>
          <figure className="gallery-item" data-aos><span>🎓</span><figcaption>Instructor training</figcaption></figure>
          <figure className="gallery-item" data-aos><span>🖥️</span><figcaption>Cybersecurity workshop</figcaption></figure>
          <figure className="gallery-item" data-aos><span>☁️</span><figcaption>Cloud bootcamp</figcaption></figure>
          <figure className="gallery-item" data-aos><span>🌐</span><figcaption>Networking lab session</figcaption></figure>
          <figure className="gallery-item" data-aos><span>🏆</span><figcaption>Academy recognition</figcaption></figure>
        </div>
      </div>
    </section>

    {/* ============ BLOG (placeholder) ============ */}
    <section className="section" id="blog">
      <div className="container">
        <p className="eyebrow">$ ls ./writing</p>
        <h2 className="section__title">Latest <span className="text-accent">Writing</span></h2>
        <p className="section__lede">Articles on cybersecurity, networking and cloud — connect a real feed from dev.to or Medium to populate this automatically.</p>

        <div className="blog__grid">
          <article className="blog-card" data-aos>
            <span className="blog-card__tag">Cybersecurity</span>
            <h3>Coming soon</h3>
            <p>Replace this card with your latest dev.to or Medium post once your feed is connected.</p>
          </article>
          <article className="blog-card" data-aos>
            <span className="blog-card__tag">Networking</span>
            <h3>Coming soon</h3>
            <p>Replace this card with your latest dev.to or Medium post once your feed is connected.</p>
          </article>
          <article className="blog-card" data-aos>
            <span className="blog-card__tag">Cloud</span>
            <h3>Coming soon</h3>
            <p>Replace this card with your latest dev.to or Medium post once your feed is connected.</p>
          </article>
        </div>
      </div>
    </section>

    {/* ============ TESTIMONIALS ============ */}
    <section className="section section--alt" id="testimonials">
      <div className="container">
        <p className="eyebrow">$ cat testimonials.json</p>
        <h2 className="section__title">What People <span className="text-accent">Say</span></h2>

        <div className="testimonials__grid">
          <blockquote className="testimonial-card" data-aos>
            <p>"Indrajith has a rare gift for making complex networking concepts feel approachable to students at every level."</p>
            <footer>— Academy Colleague, Placeholder Name</footer>
          </blockquote>
          <blockquote className="testimonial-card" data-aos>
            <p>"His cybersecurity workshops are hands-on, sharp, and genuinely change how students think about security."</p>
            <footer>— Program Lead, Placeholder Name</footer>
          </blockquote>
          <blockquote className="testimonial-card" data-aos>
            <p>"A mentor who pushes you technically while always staying generous with his time."</p>
            <footer>— Mentee, Placeholder Name</footer>
          </blockquote>
        </div>
      </div>
    </section>

    {/* ============ CONTACT ============ */}
    <section className="section" id="contact">
      <div className="container">
        <p className="eyebrow">$ ./connect --with-me</p>
        <h2 className="section__title">Get In <span className="text-accent">Touch</span></h2>
        <p className="section__lede">Open to training collaborations, mentorship, speaking, and open source work.</p>

        <div className="contact__grid">
          <form className="contact-form" id="contactForm" action="https://api.web3forms.com/submit" method="POST">
            <input type="hidden" name="access_key" defaultValue="03c845d8-3bfb-4593-a1f4-23de6f854dfe" />
            <div className="form-row">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" placeholder="Your name" required />
            </div>
            <div className="form-row">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" placeholder="you@example.com" required />
            </div>
            <div className="form-row">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" placeholder="Tell me about your project or question..." required></textarea>
            </div>
            <button type="submit" className="btn btn--solid btn--full">
              <span>Send Message</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M3 11l18-8-8 18-2-8-8-2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>
            </button>
            <p className="form-note" id="formNote" role="status"></p>
          </form>

          <div className="contact-info" data-aos>
            <a href="https://github.com/indrajithbandara" target="_blank" rel="noopener" className="contact-link">
              <span className="contact-link__icon">⌥</span>
              <span><strong>GitHub</strong><br />github.com/indrajithbandara</span>
            </a>
            <a href="https://www.linkedin.com/in/indrajithbandara" target="_blank" rel="noopener" className="contact-link">
              <span className="contact-link__icon">in</span>
              <span><strong>LinkedIn</strong><br />linkedin.com/in/indrajithbandara</span>
            </a>
            <a href="mailto:indrajithbandarasl@gmail.com" className="contact-link">
              <span className="contact-link__icon">✉</span>
              <span><strong>Email</strong><br />indrajithbandarasl@gmail.com</span>
            </a>
            <a href="https://wa.me/00000000000" target="_blank" rel="noopener" className="contact-link">
              <span className="contact-link__icon">☏</span>
              <span><strong>WhatsApp</strong><br />Add your number in index.html</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </main>

  {/* ============ FOOTER ============ */}
  <footer className="footer">
    <div className="container footer__inner">
      <a href="#home" className="nav__logo">
        <span className="nav__logo-bracket">&lt;</span>IB<span className="nav__logo-bracket">/&gt;</span>
      </a>
      <p className="footer__tagline">Empowering students worldwide through Cybersecurity, Networking, Cloud Computing &amp; Open Source Education.</p>
      <div className="footer__socials">
        <a href="https://github.com/indrajithbandara" target="_blank" rel="noopener" aria-label="GitHub" className="social-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.9.57.1.78-.25.78-.55v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.74.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.24 2.75.12 3.04.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.77 1.07.77 2.16v3.2c0 .31.21.65.79.55A10.51 10.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z"/></svg>
        </a>
        <a href="https://www.linkedin.com/in/indrajithbandara" target="_blank" rel="noopener" aria-label="LinkedIn" className="social-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>
        </a>
        <a href="mailto:indrajithbandarasl@gmail.com" aria-label="Email" className="social-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 5h18v14H3V5Z" stroke="currentColor" strokeWidth="1.6"/><path d="M3 6l9 7 9-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </a>
      </div>
      <p className="footer__copy">© <span id="year"></span> Indrajith Bandara. Built with HTML, CSS &amp; JavaScript. No frameworks, no trackers.</p>
    </div>
  </footer>

  <button className="back-to-top" id="backToTop" aria-label="Back to top">↑</button>

  

    </>
  );
}
