/* ==========================================================================
   Hamid Shafiq — Cybersecurity Portfolio Runtime
   1. Depth-layered Cybersecurity Falling Text Canvas (#4fe084)
   2. Hero Terminal Role Typewriter
   3. Navbar Scroll Glass & Mobile Drawer
   4. Scroll Reveal Observer
   5. Live GitHub Profile Stats & Remaining Repositories Sync
   6. Certificate Preview Dialog
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Animated Background: Cybersecurity Text Dropping From Back
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("cyber-rain");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = 1;

    const CYBER_TOKENS = [
      "0x90", "NOP", "SYN", "ACK", "RST", "FIN", "ICMP", "ARP",
      "nmap -sV", "0xDEADBEEF", "SHA256", "AES-256", "RSA-4096",
      "CVE-2026", "0UTL4W3D", "root@kali", "chmod +x", "tcp/443",
      "udp/53", "0x7fff", "JMP ESP", "XOR EAX", "01011010",
      "11001001", "00110111", "10101100", "scapy", "burp",
      "osint", "recon", "exploit", "payload", "shell", "sudo",
      "0x41414141", "SQLi", "XSS", "SSRF", "CSRF", "RCE", "LFI",
      "TLS1.3", "DNSSEC", "SSH", "0x00", "0xFF", "HEX", "ELF"
    ];

    const GLYPHS = "0123456789ABCDEF<>/{}[]$#@*&%+-=;:";

    const LAYERS = [
      { fontSize: 11, speedMin: 0.45, speedMax: 0.95, alpha: 0.14, density: 0.55 },
      { fontSize: 13, speedMin: 0.9,  speedMax: 1.65, alpha: 0.24, density: 0.35 },
      { fontSize: 15, speedMin: 1.5,  speedMax: 2.5,  alpha: 0.42, density: 0.16 }
    ];

    let streams = [];

    function randomToken() {
      if (Math.random() < 0.38) {
        return CYBER_TOKENS[Math.floor(Math.random() * CYBER_TOKENS.length)];
      }
      const len = 2 + Math.floor(Math.random() * 5);
      let out = "";
      for (let i = 0; i < len; i++) {
        out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      return out;
    }

    function initStreams() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      streams = [];
      LAYERS.forEach((layer, layerIdx) => {
        const colSpacing = layer.fontSize * 3.4;
        const cols = Math.floor(width / colSpacing);
        for (let c = 0; c < cols; c++) {
          if (Math.random() > layer.density) continue;
          const trailLen = 8 + Math.floor(Math.random() * 14);
          const chars = Array.from({ length: trailLen }, () => randomToken());
          streams.push({
            x: c * colSpacing + (Math.random() * 14 - 7),
            y: Math.random() * (height + 400) - 400,
            speed:
              layer.speedMin +
              Math.random() * (layer.speedMax - layer.speedMin),
            fontSize: layer.fontSize,
            baseAlpha: layer.alpha,
            layerIdx,
            chars,
            tick: Math.floor(Math.random() * 30)
          });
        }
      });
    }

    function renderStaticFrame() {
      ctx.fillStyle = "#06080b";
      ctx.fillRect(0, 0, width, height);
      streams.forEach((s) => {
        ctx.font = `500 ${s.fontSize}px "IBM Plex Mono", monospace`;
        for (let i = 0; i < s.chars.length; i++) {
          const py = s.y - i * (s.fontSize + 6);
          if (py < -30 || py > height + 30) continue;
          const fade = Math.max(0, 1 - i / s.chars.length);
          const alpha = s.baseAlpha * fade;
          ctx.fillStyle =
            i === 0
              ? `rgba(124, 247, 169, ${Math.min(0.75, alpha * 1.8)})`
              : `rgba(79, 224, 132, ${alpha})`;
          ctx.fillText(s.chars[i], s.x, py);
        }
      });
    }

    let animId = null;
    function animateRain() {
      ctx.fillStyle = "rgba(6, 8, 11, 0.28)";
      ctx.fillRect(0, 0, width, height);

      for (let idx = 0; idx < streams.length; idx++) {
        const s = streams[idx];
        s.y += s.speed;
        s.tick++;

        if (s.tick % 14 === 0) {
          const mutatePos = Math.floor(Math.random() * s.chars.length);
          s.chars[mutatePos] = randomToken();
        }

        ctx.font = `500 ${s.fontSize}px "IBM Plex Mono", monospace`;
        const lineHeight = s.fontSize + 7;

        for (let i = 0; i < s.chars.length; i++) {
          const py = s.y - i * lineHeight;
          if (py < -40 || py > height + 40) continue;

          const fade = Math.max(0, 1 - i / s.chars.length);
          const alpha = s.baseAlpha * fade;

          if (i === 0) {
            ctx.fillStyle = `rgba(140, 250, 180, ${Math.min(0.85, alpha * 1.9)})`;
          } else {
            ctx.fillStyle = `rgba(79, 224, 132, ${alpha.toFixed(3)})`;
          }
          ctx.fillText(s.chars[i], s.x, py);
        }

        const totalHeight = s.chars.length * lineHeight;
        if (s.y - totalHeight > height + 40) {
          s.y = -20 - Math.random() * 180;
          s.chars[0] = randomToken();
        }
      }

      animId = window.requestAnimationFrame(animateRain);
    }

    initStreams();
    ctx.fillStyle = "#06080b";
    ctx.fillRect(0, 0, width, height);

    if (prefersReducedMotion) {
      renderStaticFrame();
    } else {
      animateRain();
    }

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (animId) cancelAnimationFrame(animId);
        initStreams();
        ctx.fillStyle = "#06080b";
        ctx.fillRect(0, 0, width, height);
        if (prefersReducedMotion) {
          renderStaticFrame();
        } else {
          animateRain();
        }
      }, 160);
    });
  }

  /* ------------------------------------------------------------------------
     2. Hero Terminal Typewriter
     ------------------------------------------------------------------------ */
  const typedEl = document.getElementById("terminal-typed-text");
  if (typedEl) {
    const roles = [
      "Penetration Tester",
      "CTF Competitor · Team 0UTL4W3D",
      "Network Security Analyst",
      "Malware & Binary Researcher",
      "Hardware Hacker (ESP32 / HID)"
    ];

    if (prefersReducedMotion) {
      typedEl.textContent = roles[0];
    } else {
      let roleIndex = 0;
      let charIndex = 0;
      let deleting = false;

      function typeStep() {
        const current = roles[roleIndex % roles.length];
        if (deleting) {
          charIndex -= 1;
          typedEl.textContent = current.slice(0, charIndex);
          if (charIndex <= 0) {
            deleting = false;
            roleIndex += 1;
            setTimeout(typeStep, 260);
            return;
          }
          setTimeout(typeStep, 28);
        } else {
          charIndex += 1;
          typedEl.textContent = current.slice(0, charIndex);
          if (charIndex >= current.length) {
            deleting = true;
            setTimeout(typeStep, 1400);
            return;
          }
          setTimeout(typeStep, 54);
        }
      }

      setTimeout(typeStep, 450);
    }
  }

  /* ------------------------------------------------------------------------
     3. Navbar Scroll Glass & Mobile Menu Drawer
     ------------------------------------------------------------------------ */
  const navHeader = document.getElementById("navHeader");
  const navBurger = document.getElementById("navBurger");
  const mobileMenu = document.getElementById("mobileMenu");

  if (navHeader) {
    const onScroll = () => {
      if (window.scrollY > 24) {
        navHeader.classList.add("scrolled");
      } else {
        navHeader.classList.remove("scrolled");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (navBurger && mobileMenu) {
    navBurger.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      navBurger.classList.toggle("open", isOpen);
      navBurger.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        navBurger.classList.remove("open");
        navBurger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length > 0) {
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("visible"));
    }
  }

  /* ------------------------------------------------------------------------
     5. Live GitHub Profile Stats & Remaining Repositories Sync
        Non-blocking: falls back cleanly to static cards when offline.
     ------------------------------------------------------------------------ */
  const GH_USERNAME = "HamidShafiq7";
  const INCLUDE_FORKS = false;

  const LANG_COLORS = {
    Python: "#3572A5",
    "C++": "#f34b7d",
    C: "#555555",
    HTML: "#e34c26",
    CSS: "#563d7c",
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
    "Jupyter Notebook": "#DA5B0B",
    Shell: "#89e051",
    Bash: "#89e051"
  };

  function normalizeKey(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  }

  function createRepoCard(repo) {
    const card = document.createElement("a");
    card.href = repo.html_url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.className = "card work-repo";

    const top = document.createElement("div");
    top.className = "work-repo-top";

    const icon = document.createElement("span");
    icon.className = "work-repo-icon";
    icon.textContent = ">_";

    const name = document.createElement("h3");
    name.className = "work-repo-name";
    name.textContent = repo.name;
    name.title = repo.name;

    const arrow = document.createElement("span");
    arrow.className = "work-repo-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";

    top.append(icon, name, arrow);

    const desc = document.createElement("p");
    desc.className = "work-repo-desc";
    desc.textContent = repo.description || "Open-source project on GitHub.";

    const meta = document.createElement("div");
    meta.className = "work-repo-meta";

    const langName = repo.language || "Code";
    const langWrap = document.createElement("span");
    langWrap.className = "work-lang";
    const dot = document.createElement("span");
    dot.className = "work-dot";
    dot.style.background = LANG_COLORS[langName] || "#4fe084";
    langWrap.append(dot, document.createTextNode(langName));
    meta.appendChild(langWrap);

    if (typeof repo.stargazers_count === "number" && repo.stargazers_count > 0) {
      const stars = document.createElement("span");
      stars.textContent = `★ ${repo.stargazers_count}`;
      meta.appendChild(stars);
    }

    if (repo.fork) {
      const forkTag = document.createElement("span");
      forkTag.textContent = "Fork";
      meta.appendChild(forkTag);
    } else if (Array.isArray(repo.topics) && repo.topics.length > 0) {
      const topic = document.createElement("span");
      topic.textContent = repo.topics[0];
      meta.appendChild(topic);
    }

    if (typeof repo.updated_at === "string" && repo.updated_at.length >= 7) {
      const updated = document.createElement("span");
      updated.textContent = repo.updated_at.slice(0, 7);
      meta.appendChild(updated);
    }

    card.append(top, desc, meta);
    return card;
  }

  const repoCountEl = document.getElementById("gh-repo-count");
  const followerCountEl = document.getElementById("gh-follower-count");
  const workGrid = document.getElementById("work-grid");

  if (window.fetch && repoCountEl && followerCountEl) {
    fetch(`https://api.github.com/users/${GH_USERNAME}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        if (typeof data.public_repos === "number" && data.public_repos > 0) {
          repoCountEl.textContent = `${data.public_repos} public repos`;
        }
        if (typeof data.followers === "number") {
          followerCountEl.textContent = `${data.followers} followers`;
        }
      })
      .catch(() => {
        /* Keep clean static defaults on network block */
      });
  }

  if (window.fetch && workGrid) {
    const existingSlugs = new Set();
    const upgradableCards = [];

    workGrid.querySelectorAll("a.work-repo").forEach((card) => {
      try {
        const parsed = new URL(card.getAttribute("href"), window.location.href);
        if (parsed.hostname.toLowerCase() === "github.com") {
          const parts = parsed.pathname.split("/").filter(Boolean);
          if (parts.length >= 2) {
            existingSlugs.add(normalizeKey(parts[1]));
          } else if (parts.length === 1) {
            const keys = (card.dataset.matchKeys || "")
              .split(",")
              .map(normalizeKey)
              .filter(Boolean);
            if (keys.length > 0) {
              upgradableCards.push({ card, keys });
            }
          }
        }
      } catch (_) {
        /* Skip malformed static href */
      }
    });

    const consumedCards = new Set();

    fetch(`https://api.github.com/users/${GH_USERNAME}/repos?sort=updated&per_page=100`)
      .then((res) => (res.ok ? res.json() : null))
      .then((repos) => {
        if (!Array.isArray(repos)) return;

        const selfSiteKey = normalizeKey(`${GH_USERNAME}.github.io`);
        const fragment = document.createDocumentFragment();

        repos.forEach((repo) => {
          if (!repo || typeof repo.name !== "string") return;
          if (typeof repo.html_url !== "string" || !repo.html_url.startsWith("https://github.com/")) return;
          if (!INCLUDE_FORKS && repo.fork) return;

          const repoKey = normalizeKey(repo.name);
          if (repoKey === selfSiteKey || existingSlugs.has(repoKey)) return;

          const matched = upgradableCards.find(
            (entry) =>
              !consumedCards.has(entry.card) &&
              entry.keys.some((k) => repoKey.includes(k))
          );

          if (matched) {
            matched.card.href = repo.html_url;
            consumedCards.add(matched.card);
            existingSlugs.add(repoKey);
            return;
          }

          existingSlugs.add(repoKey);
          fragment.appendChild(createRepoCard(repo));
        });

        workGrid.appendChild(fragment);
      })
      .catch(() => {
        /* Keep clean static cards if GitHub API is unreachable or rate-limited */
      });
  }
})();

/* ------------------------------------------------------------------------
   6. Certificate Preview Dialog
   ------------------------------------------------------------------------ */
(function () {
  "use strict";
  const dlg = document.getElementById("cert-dialog");
  if (!dlg) return;
  const img = document.getElementById("cert-dialog-img");
  const title = document.getElementById("cert-dialog-title");
  const verify = document.getElementById("cert-dialog-verify");
  const foot = dlg.querySelector(".cert-dialog-foot");

  function getVerifyLabel(rawUrl) {
    if (!rawUrl) return "Verify certificate";
    try {
      const host = new URL(rawUrl).hostname.toLowerCase();
      if (host.includes("coursera.org")) return "Verify on Coursera";
      if (host.includes("opswatacademy.com")) return "Verify on OPSWAT Academy";
      if (host.includes("redteamleaders.com")) return "Verify on Red Team Leaders";
    } catch (_) {
      /* Fallback label */
    }
    return "Verify certificate";
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-cert-src]");
    if (trigger) {
      const verifyUrl = trigger.dataset.certVerify || "";
      img.src = trigger.dataset.certSrc;
      img.alt = trigger.dataset.certTitle + " certificate";
      title.textContent = trigger.dataset.certTitle;
      verify.href = verifyUrl || "#";
      verify.textContent = getVerifyLabel(verifyUrl);
      verify.hidden = !verifyUrl;
      if (foot) foot.hidden = !verifyUrl;
      if (typeof dlg.showModal === "function") dlg.showModal();
      else window.open(trigger.dataset.certSrc, "_blank", "noopener,noreferrer");
      return;
    }
    if (e.target.closest("[data-cert-close]") || e.target === dlg) dlg.close();
  });

  dlg.addEventListener("close", () => {
    img.src = "";
  });
})();
