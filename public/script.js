// =========================================================
// Portfolio interactions
// 1. Sample case-study content. Replace with your own work.
// =========================================================
const projects = {
  atlas: {
    kicker: "Project 01 / 06 — Web + Mobile · Enterprise · 2026",
    title: "Atlas Audit Platform",
    summary: "A planning dashboard and field app that guide multi-site audits from the first schedule to a signed-off report.",
    challenge: "Auditors juggled spreadsheets, photos and chat threads. Managers could not see progress until a report landed days later.",
    approach: "I mapped the end-to-end audit, designed a planning console and built a simple mobile flow for on-site checks, photos and sign-off.",
    outcome: "The concept links every field check to a live plan, so managers can see gaps early and teams leave the site with a complete record."
  },
  field: {
    kicker: "Project 02 / 06 — Mobile · Android · 2025",
    title: "Fieldflow Service App",
    summary: "A mobile workspace for field technicians: jobs, routes, assets and reports in one hand.",
    challenge: "Technicians had to switch between several tools to find a job, check an asset and file a report.",
    approach: "I ran shadowing sessions, then redesigned dispatch, job details and reporting around the tasks technicians do with one hand.",
    outcome: "A single mobile flow keeps the next job, site history and evidence in reach, with fewer taps and less re-entry."
  },
  fleet: {
    kicker: "Project 03 / 06 — Web · Enterprise SaaS · 2026",
    title: "Fleetbase Operations",
    summary: "A live command centre for dispatchers to track vehicles, loads and exceptions across every depot.",
    challenge: "Dispatchers watched several screens at once and often learned about delays from phone calls.",
    approach: "I created an exception-first dashboard: a live map, depot health and a prioritised list of loads that need attention.",
    outcome: "The design puts the next decision first, with clear ownership and status at a glance across the network."
  },
  signal: {
    kicker: "Project 04 / 06 — Discovery · AI product · 2026",
    title: "Catalyst Decision Briefs",
    summary: "A product discovery study that turns raw fleet data into short, useful briefs for operations teams.",
    challenge: "Fleet data was plentiful, but busy managers had no quick way to turn it into a decision.",
    approach: "I interviewed operations leads, tested brief formats and shaped a weekly AI summary that always shows its evidence.",
    outcome: "A short brief pairs each insight with a suggested action and the source behind it, so teams can trust and act on it."
  },
  tabby: {
    kicker: "Project 05 / 06 — Concept · Mobile · Fintech · 2026",
    title: "Tabby — Split & Settle",
    summary: "A self-initiated concept for shared expenses: keep one running tab and settle up in fewer payments.",
    challenge: "Shared costs get messy fast. People forget who paid, avoid asking and settle with too many tiny transfers.",
    approach: "I designed a shared tab, a balance view and a netting engine concept that suggests the smallest set of payments.",
    outcome: "Users see one clear number, one suggested settlement and a simple pay flow, with no awkward maths in the group chat."
  },
  trail: {
    kicker: "Project 06 / 06 — Concept · Brand website · 2026",
    title: "Northtrail — Trail Booking",
    summary: "A responsive brand and booking concept for weekend trails, built around one question: is it a good weekend to go?",
    challenge: "Small outdoor brands need a booking site that answers the real question before a trip: is this weekend a good time to go?",
    approach: "I built the brand, page structure and booking flow around weather windows, trail difficulty and clear go / no-go guidance.",
    outcome: "The concept pairs an editorial brand feel with practical trip cards and a short booking path that works on any screen."
  }
};

let lenis = null;

// =========================================================
// 2. Mobile menu
// =========================================================
const header = document.getElementById("site-header");
const menuButton = document.querySelector(".nav__menu");
const mobileMenu = document.getElementById("menu");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  mobileMenu.classList.toggle("is-open", open);
  mobileMenu.setAttribute("aria-hidden", String(!open));
  header.classList.toggle("is-menu-open", open);
  menuButton.textContent = open ? "Close" : "Menu";
  document.body.classList.toggle("modal-open", open);
  if (lenis) { if (open) lenis.stop(); else lenis.start(); }

  if (open) {
    header.classList.remove("is-hidden");
    const firstLink = mobileMenu.querySelector("a");
    if (firstLink) firstLink.focus({ preventScroll: true });
  }
}

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
    setMenu(false);
    menuButton.focus();
  }
});

// Local time in the mobile menu (India Standard Time).
const clockFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false
});
const clocks = document.querySelectorAll("[data-clock]");

function updateClock() {
  const time = clockFormat.format(new Date()) + " IST";
  clocks.forEach((clock) => { clock.textContent = time; });
}
updateClock();
window.setInterval(updateClock, 15000);

// =========================================================
// 2b. Hero: letter intro, drifting name, crosshair readout
// =========================================================
const hero = document.querySelector(".hero");
const heroName = document.querySelector(".hero__name");
const reduceHeroMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (heroName) {
  // Split each name word into letters so it can rise into place.
  let letterIndex = 0;
  heroName.querySelectorAll(".wd").forEach((word) => {
    const letters = word.textContent;
    word.textContent = "";
    [...letters].forEach((letter) => {
      const span = document.createElement("span");
      span.className = "ci";
      span.textContent = letter;
      span.style.setProperty("--i", letterIndex);
      letterIndex += 1;
      word.appendChild(span);
    });
  });

  // Start the letter rise only after the loading screen begins to open.
  const startHeroIntro = () => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (hero) hero.classList.add("is-ready");
      });
    });
  };
  if (window.preloader && window.preloader.reveal) window.preloader.reveal.then(startHeroIntro);
  else startHeroIntro();
}

const crosshair = hero ? hero.querySelector(".crosshair") : null;
if (crosshair && window.matchMedia("(pointer: fine)").matches && !reduceHeroMotion) {
  const crosshairTag = crosshair.querySelector(".crosshair__tag");
  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
    crosshair.style.setProperty("--x", x + "px");
    crosshair.style.setProperty("--y", y + "px");
    if (crosshairTag) {
      const lat = (28.664 - (y / Math.max(rect.height, 1)) * 0.1).toFixed(4);
      const lon = (77.16 + (x / Math.max(rect.width, 1)) * 0.1).toFixed(4);
      crosshairTag.textContent = "N " + lat + "° · E " + lon + "°";
      const dx = x > rect.width - 170 ? x - 14 : x + 14;
      const dy = y > rect.height - 60 ? y - 38 : y + 14;
      crosshairTag.style.transform = "translate3d(" + dx + "px, " + dy + "px, 0)";
    }
    crosshair.classList.add("is-on");
  });
  hero.addEventListener("pointerleave", () => crosshair.classList.remove("is-on"));
}

// =========================================================
// 3. Theme switch (saved for the next visit)
// =========================================================
const themeButton = document.querySelector(".theme-toggle");
let savedTheme = null;

try {
  savedTheme = window.localStorage.getItem("portfolio-theme");
} catch (error) {
  // Storage can be blocked in some browsers. The switch still works for this visit.
}

if (savedTheme === "dark" || savedTheme === "light") {
  document.documentElement.dataset.theme = savedTheme;
}

function updateThemeLabel() {
  const isDark = document.documentElement.dataset.theme === "dark";
  themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeButton.setAttribute("aria-pressed", String(isDark));
  document.querySelector('meta[name="theme-color"]').setAttribute("content", isDark ? "#1C1C19" : "#ECE9E1");
}
updateThemeLabel();

themeButton.addEventListener("click", (event) => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  const commit = () => {
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("portfolio-theme", next);
    } catch (error) {
      // Ignore storage errors.
    }
    updateThemeLabel();
    window.dispatchEvent(new CustomEvent("themechange"));
  };
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // The new mode spreads from the mode button as a growing wobbly contour shape.
  if (!document.startViewTransition || reduced || !event || event.detail === 0) { commit(); return; }
  const root = document.documentElement;
  const rect = themeButton.getBoundingClientRect();
  const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
  const far = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy)) * 1.3;
  const N = 72, phase = Math.random() * 6.28;
  const shape = (k) => "polygon(" + Array.from({ length: N }, (_, i) => {
    const a = (i / N) * Math.PI * 2;
    const wobble = 1 + 0.1 * Math.sin(3 * a + phase) + 0.06 * Math.sin(5 * a + phase * 2) + 0.035 * Math.sin(8 * a - phase);
    return (cx + Math.cos(a) * far * wobble * k).toFixed(1) + "px " + (cy + Math.sin(a) * far * wobble * k).toFixed(1) + "px";
  }).join(",") + ")";
  root.classList.add("mode-switch");
  const transition = document.startViewTransition(commit);
  transition.ready.then(() => {
    root.animate(
      { clipPath: [shape(0.01), shape(1)] },
      { duration: 900, easing: "cubic-bezier(.65, 0, .35, 1)", pseudoElement: "::view-transition-new(root)" }
    );
  }).catch(() => {});
  transition.finished.finally(() => root.classList.remove("mode-switch"));
});

// =========================================================
// 4. Header color follows the section behind it
// =========================================================
const navZones = Array.from(document.querySelectorAll("[data-nav]"));
const headerThemeMap = { paper: "paper", dark: "dark", signal: "signal" };

let lastScrollY = window.scrollY;

function updateHeader() {
  const y = window.scrollY;
  const marker = y + header.offsetHeight * 0.65;
  let current = navZones[0];

  navZones.forEach((zone) => {
    if (zone.offsetTop <= marker) current = zone;
  });

  header.dataset.theme = headerThemeMap[current.dataset.nav] || "paper";
  header.classList.toggle("is-solid", y > 40);

  if (hero && heroName && !reduceHeroMotion) {
    const travel = Math.min(1, Math.max(0, y / Math.max(hero.offsetHeight, 1)));
    heroName.style.transform = `translate3d(0, ${(travel * 18).toFixed(2)}%, 0)`;
  }

  if (Math.abs(y - lastScrollY) > 6) {
    const hide = y > lastScrollY && y > window.innerHeight * 0.6 && !mobileMenu.classList.contains("is-open");
    header.classList.toggle("is-hidden", hide);
    lastScrollY = y;
  }
}

let headerTicking = false;
window.addEventListener("scroll", () => {
  if (headerTicking) return;
  headerTicking = true;
  window.requestAnimationFrame(() => {
    updateHeader();
    headerTicking = false;
  });
}, { passive: true });
window.addEventListener("resize", updateHeader);
updateHeader();

// =========================================================
// 5. Scroll reveal
// =========================================================
const revealItems = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// With GSAP available, section 8 handles reveals so the motion matches the reference.
if (reduceMotion || !("IntersectionObserver" in window) || !window.gsap || !window.ScrollTrigger) {
  revealItems.forEach((item) => item.classList.add("is-in"));
}

// =========================================================
// 6. Case-study dialog
// =========================================================
const dialog = document.getElementById("case-dialog");
const caseFields = {
  kicker: document.getElementById("case-kicker"),
  title: document.getElementById("case-title"),
  summary: document.getElementById("case-summary"),
  challenge: document.getElementById("case-challenge"),
  approach: document.getElementById("case-approach"),
  outcome: document.getElementById("case-outcome")
};

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    if (!project) return;

    Object.keys(caseFields).forEach((key) => {
      caseFields[key].textContent = project[key];
    });

    dialog.showModal();
    dialog.querySelector(".case-dialog__inner").scrollTop = 0;
    document.body.classList.add("modal-open");
    if (lenis) lenis.stop();
  });
});

function closeDialog() {
  if (dialog.open) dialog.close();
}

dialog.querySelector(".case-dialog__close").addEventListener("click", closeDialog);

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});

dialog.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
  if (lenis && !mobileMenu.classList.contains("is-open")) lenis.start();
});

document.getElementById("case-contact").addEventListener("click", (event) => {
  event.preventDefault();
  closeDialog();
  const target = document.querySelector("#contact");
  window.setTimeout(() => {
    document.body.classList.remove("modal-open");
    if (lenis) lenis.start();
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { duration: 1.4 });
    else target.scrollIntoView({ behavior: "smooth" });
  }, 80);
});

// =========================================================
// 7. Copy email + placeholder links
// =========================================================
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.dataset.copy;
    const label = button.querySelector(".copy-btn__label");
    let copied = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        copied = true;
      }
    } catch (error) {
      copied = false;
    }

    if (!copied) {
      const helper = document.createElement("textarea");
      helper.value = value;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      try {
        copied = document.execCommand("copy");
      } catch (error) {
        copied = false;
      }
      helper.remove();
    }

    if (copied) {
      label.textContent = "Copied";
      showToast("Email address copied to clipboard.");
      window.setTimeout(() => { label.textContent = "Copy email"; }, 2200);
    } else {
      showToast("Could not copy automatically. Email: " + value);
    }
  });
});

document.querySelectorAll("[data-placeholder]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showToast(link.dataset.placeholder);
  });
});
// =========================================================
// 8. Motion system — matches the reference interactions
//    GSAP + ScrollTrigger (reveals, pins, scrubs)
//    Lenis (smooth scroll) · Three.js (hero contour map)
// =========================================================
(function () {
  const root = document.documentElement;
  const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = window.matchMedia("(pointer: fine)").matches && window.matchMedia("(hover: hover)").matches;
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hasGSAP = !!(window.gsap && window.ScrollTrigger);

  /* ---------- Rolling hover: split labels into letters (tools + contact links) ---------- */
  const makeRoll = (el, label) => {
    if (el.classList.contains("is-roll")) return;
    const text = (label || el.textContent).replace(/\s+/g, " ").trim();
    if (!text) return;
    el.textContent = "";
    el.classList.add("is-roll");
    const sr = document.createElement("span");
    sr.className = "sr";
    sr.textContent = text;
    const line = document.createElement("span");
    line.className = "roll__line";
    line.setAttribute("aria-hidden", "true");
    Array.from(text).forEach((ch, i) => {
      if (/\s/.test(ch)) { line.appendChild(document.createTextNode(" ")); return; }
      const s = document.createElement("span");
      s.className = "ch";
      s.style.setProperty("--i", i);
      s.textContent = ch;
      line.appendChild(s);
    });
    el.append(sr, line);
  };
  $$(".legend__name").forEach((h) => makeRoll(h));
  $$(".contact__links a").forEach((a) => {
    const txt = Array.from(a.childNodes).find((c) => c.nodeType === 3 && c.textContent.trim());
    if (!txt) return;
    const span = document.createElement("span");
    span.textContent = txt.textContent.trim();
    a.replaceChild(span, txt);
    makeRoll(span);
  });

  /* ---------- Magnetic buttons: fill grows from where the cursor enters ---------- */
  const MB = $$(".hero .ctas .btn, .nav__resume");
  MB.forEach((btn) => {
    const txt = Array.from(btn.childNodes).find((c) => c.nodeType === 3 && c.textContent.trim());
    if (txt) {
      const s = document.createElement("span");
      s.textContent = txt.textContent.trim();
      btn.replaceChild(s, txt);
      makeRoll(s);
    }
    const svg = btn.querySelector("svg");
    if (svg) {
      const w = document.createElement("span");
      w.className = "mbtn__ico";
      w.setAttribute("aria-hidden", "true");
      const down = /v1[45]|arrow-down/.test(svg.innerHTML);
      w.style.setProperty("--ax", down ? "0" : "1");
      w.style.setProperty("--ay", down ? "1" : "-1");
      svg.replaceWith(w);
      w.append(svg, svg.cloneNode(true));
    }
    const fill = document.createElement("span");
    fill.className = "mbtn__fill";
    fill.setAttribute("aria-hidden", "true");
    btn.prepend(fill);
    btn.classList.add("mbtn");
    btn.addEventListener("pointerenter", (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.setProperty("--x", (e.clientX - r.left) + "px");
      btn.style.setProperty("--y", (e.clientY - r.top) + "px");
      btn.style.setProperty("--d", Math.ceil(Math.hypot(r.width, r.height) * 2.2) + "px");
    });
  });

  /* ---------- Contour map (Three.js): terrain that follows the cursor and theme ---------- */
  function initMap() {
    const heroEl = $(".hero"), canvas = $(".hero__map");
    if (!heroEl || !canvas || !window.THREE) return;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: false, powerPreference: "low-power" }); }
    catch (error) { return; }

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const uniforms = {
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(.72, .55) },
      uStr: { value: RM ? .8 : 0 },
      uInk: { value: new THREE.Color("#141412") },
      uPaper: { value: new THREE.Color("#ECE9E1") },
      uSignal: { value: new THREE.Color("#FF5B1F") }
    };
    const material = new THREE.ShaderMaterial({
      uniforms: uniforms,
      extensions: { derivatives: true },
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }",
      fragmentShader: `
        precision highp float;
        uniform float uTime, uStr; uniform vec2 uRes, uMouse; uniform vec3 uInk, uPaper, uSignal;
        varying vec2 vUv;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
          return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y); }
        float fbm(vec2 p){ float v = 0.0, a = 0.5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
          for (int i = 0; i < 3; i++){ v += a * noise(p); p = m * p; a *= 0.45; } return v; }
        void main(){
          float asp = uRes.x / uRes.y;
          vec2 p = vec2(vUv.x * asp, vUv.y);
          vec2 m = vec2(uMouse.x * asp, uMouse.y);
          float t = uTime;
          float h = fbm(p * 1.1 + vec2(t * 0.012, t * 0.008));
          h += 0.3 * fbm(p * 1.9 + h * 1.2 - vec2(0.0, t * 0.015));
          float d = distance(p, m);
          h += uStr * 0.3 * exp(-d * d * 6.0);
          float n = h * 16.0;
          float idx = floor(n + 0.5);
          float major = 1.0 - step(0.5, mod(idx, 5.0));
          float f = abs(fract(n + 0.5) - 0.5);
          float w = fwidth(n);
          float line = 1.0 - smoothstep(w * (0.35 + major * 0.5), w * (1.0 + major * 0.6), f);
          vec3 col = uPaper;
          col = mix(col, uInk, line * mix(0.16, 0.42, major));
          float glow = exp(-d * d * 10.0) * uStr;
          col = mix(col, uSignal, line * glow * (0.55 + major * 0.45));
          gl_FragColor = vec4(col, 1.0);
        }`
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    const mapMode = () => {
      const dark = root.dataset.theme === "dark";
      uniforms.uInk.value.set(dark ? "#ECE9E1" : "#141412");
      uniforms.uPaper.value.set(dark ? "#1C1C19" : "#ECE9E1");
    };
    mapMode();
    window.addEventListener("themechange", () => { mapMode(); renderer.render(scene, camera); });

    const target = new THREE.Vector2(.72, .55);
    let strTarget = .85, lastMove = -1e9, running = false, inView = true, raf = 0, t0 = performance.now();

    const resize = () => {
      const r = heroEl.getBoundingClientRect();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(r.width, r.height, false);
      uniforms.uRes.value.set(r.width, r.height);
      if (RM) renderer.render(scene, camera);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(heroEl);
    resize();

    const frame = (now) => {
      if (!running) return;
      const t = (now - t0) / 1000;
      uniforms.uTime.value = t;
      // Idle wander so touch users still see the terrain move.
      if (now - lastMove > 2500) target.set(.62 + Math.sin(t * .23) * .22, .5 + Math.cos(t * .31) * .2);
      uniforms.uMouse.value.lerp(target, .06);
      uniforms.uStr.value += (strTarget - uniforms.uStr.value) * .05;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (running || RM || !inView || document.hidden) return; running = true; raf = requestAnimationFrame(frame); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) start(); else stop(); });
    io.observe(heroEl);
    const onVis = () => { if (document.hidden) stop(); else start(); };
    document.addEventListener("visibilitychange", onVis);

    let pending = null;
    const onMove = (e) => { pending = e; };
    const consume = () => {
      if (!pending) return;
      const r = heroEl.getBoundingClientRect();
      target.set((pending.clientX - r.left) / r.width, 1 - (pending.clientY - r.top) / r.height);
      lastMove = performance.now();
      strTarget = 1;
      pending = null;
    };
    if (!RM) {
      heroEl.addEventListener("pointermove", onMove, { passive: true });
      if (window.gsap) window.gsap.ticker.add(consume);
    }

    canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); stop(); canvas.classList.remove("is-live"); });
    canvas.addEventListener("webglcontextrestored", () => { canvas.classList.add("is-live"); resize(); start(); });

    renderer.render(scene, camera);
    canvas.classList.add("is-live");
    start();
  }
  initMap();

  if (!hasGSAP) {
    root.classList.remove("js");
    root.classList.add("ready");
    if (hero) hero.classList.add("is-ready");
    return;
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);
  root.classList.add("gsap");

  /* ---------- Smooth scroll (Lenis) + anchor links ---------- */
  if (!RM && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    const loader = window.preloader;
    if (loader && (root.classList.contains("pre-on") || root.classList.contains("pre-open"))) {
      lenis.stop();
      const open = loader.done || loader.reveal;
      open.then(() => {
        if (!document.querySelector(".menu.is-open") && !(dialog && dialog.open)) lenis.start();
        ScrollTrigger.refresh();
      });
    }
  }

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
    if (!link || link.classList.contains("skip-link") || link.hasAttribute("data-placeholder")) return;
    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;
    const target = hash === "#top" ? document.body : document.querySelector(hash);
    if (!target) return;
    event.preventDefault();
    if (lenis) {
      lenis.scrollTo(target === document.body ? 0 : target, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
    } else {
      const top = target === document.body ? 0 : target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top, behavior: RM ? "auto" : "smooth" });
    }
  });

  // Under reduced motion the static page is already complete. No scrubbed or pinning motion.
  if (RM) {
    root.classList.add("ready");
    if (hero) hero.classList.add("is-ready");
    return;
  }

  /* ---------- Magnetic pull on primary buttons ---------- */
  if (FINE) {
    MB.forEach((btn) => {
      const xTo = gsap.quickTo(btn, "x", { duration: .6, ease: "elastic.out(1, .5)" });
      const yTo = gsap.quickTo(btn, "y", { duration: .6, ease: "elastic.out(1, .5)" });
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * .22);
        yTo((e.clientY - (r.top + r.height / 2)) * .32);
      });
      btn.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
    });
  }

  /* ---------- Rotating phrase in the hero headline ---------- */
  const rot = $(".rot__in");
  if (rot) {
    const rotWords = ["clear digital products.", "mobile products.", "web platforms."];
    let ri = 0;
    const rotTl = gsap.timeline({ repeat: -1, paused: true });
    rotWords.forEach(() => {
      rotTl.to(rot, { yPercent: -110, duration: .5, ease: "power3.in", delay: 2.2 })
        .add(() => { ri = (ri + 1) % rotWords.length; rot.textContent = rotWords[ri]; })
        .fromTo(rot, { yPercent: 110 }, { yPercent: 0, duration: .7, ease: "expo.out", immediateRender: false });
    });
    let rotShown = false, rotStarted = !window.preloader;
    const rotTry = () => { if (rotShown && rotStarted) rotTl.play(); };
    const rotIO = new IntersectionObserver(([e]) => {
      rotShown = e.isIntersecting;
      if (rotShown) rotTry(); else rotTl.pause();
    });
    rotIO.observe(rot.parentElement);
    if (window.preloader && window.preloader.reveal) {
      window.preloader.reveal.then(() => { rotStarted = true; rotTry(); });
    }
  }

  /* ---------- Decode: mono labels resolve from random glyphs ---------- */
  const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789/#+°";
  const decode = (el, dur = .9) => {
    if (!el) return;
    const final = el.dataset.final || (el.dataset.final = el.textContent);
    const o = { p: 0 };
    return gsap.to(o, {
      p: 1, duration: dur, ease: "power1.out",
      onUpdate() {
        const n = Math.floor(o.p * final.length);
        let t = final.slice(0, n);
        for (let i = n; i < final.length; i++) t += /\s/.test(final[i]) ? final[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        el.textContent = t;
      },
      onComplete() { el.textContent = final; }
    });
  };
  $$(".section-line .label").forEach((el) => {
    ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => decode(el, 1.1) });
  });

  /* ---------- Section headings: orange highlighter wipe, word by word ---------- */
  const splitWords = (el) => {
    const plain = el.textContent.replace(/\s+/g, " ").trim();
    const sr = document.createElement("span");
    sr.className = "sr";
    sr.textContent = plain;
    const visual = document.createElement("span");
    visual.setAttribute("aria-hidden", "true");
    visual.className = "split__visual";
    const addWords = (text) => {
      text.trim().split(/\s+/).filter(Boolean).forEach((word) => {
        const w = document.createElement("span");
        w.className = "w";
        const wi = document.createElement("span");
        wi.className = "wi";
        wi.textContent = word;
        const wb = document.createElement("span");
        wb.className = "wb";
        w.append(wi, wb);
        visual.append(w, document.createTextNode(" "));
      });
    };
    Array.from(el.childNodes).forEach((n) => {
      if (n.nodeType === 3) addWords(n.textContent);
      else if (n.nodeName === "BR") visual.append(document.createElement("br"));
      else if (n.nodeType === 1) addWords(n.textContent);
    });
    el.replaceChildren(sr, visual);
  };
  $$("[data-split]").forEach((el) => {
    splitWords(el);
    const words = el.querySelectorAll(".w");
    gsap.set(el.querySelectorAll(".wi"), { opacity: 0 });
    gsap.set(el, { visibility: "visible" });
    const tl = gsap.timeline({ paused: true });
    words.forEach((w, i) => {
      const bar = w.querySelector(".wb"), txt = w.querySelector(".wi"), t = i * .09;
      tl.fromTo(bar, { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: .36, ease: "power3.in" }, t)
        .set(txt, { opacity: 1 }, t + .36)
        .to(bar, { scaleX: 0, transformOrigin: "100% 50%", duration: .5, ease: "power3.out" }, t + .36);
    });
    ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => tl.play() });
  });

  /* ---------- Generic reveals (fade + rise, staggered in small batches) ---------- */
  ScrollTrigger.batch(".reveal", {
    start: "top 88%",
    once: true,
    onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1.1, stagger: .1, ease: "expo.out" })
  });

  /* ---------- Field notes: words ink in as you read (scrub) ---------- */
  const st = $("[data-scrub]");
  if (st) {
    const plain = st.textContent.trim().replace(/\s+/g, " ");
    const tmp = document.createElement("div");
    tmp.innerHTML = st.innerHTML;
    const out = [];
    tmp.childNodes.forEach((n) => {
      const wrapIn = (str, em) => str.split(/(\s+)/).forEach((tok) => {
        if (!tok) return;
        if (/^\s+$/.test(tok)) out.push(" ");
        else out.push('<span class="sw">' + (em ? "<em>" + esc(tok) + "</em>" : esc(tok)) + "</span>");
      });
      if (n.nodeType === 3) wrapIn(n.textContent, false);
      else if (n.nodeType === 1) wrapIn(n.textContent, true);
    });
    st.innerHTML = '<span class="sr">' + esc(plain) + '</span><span aria-hidden="true">' + out.join("") + "</span>";
    gsap.fromTo(st.querySelectorAll(".sw"), { opacity: .14 }, {
      opacity: 1, stagger: .1, ease: "none",
      scrollTrigger: { trigger: st, start: "top 80%", end: "bottom 45%", scrub: true }
    });
  }

  /* ---------- Work: scan reveal + decode for each project ---------- */
  const work = $(".work");
  const pin = work ? $(".work__pin", work) : null;
  const track = work ? $(".projects", work) : null;
  const projectEls = work ? $$(".project", work) : [];
  const projTls = [];
  projectEls.forEach((p) => {
    const cover = $(".cover", p);
    const caption = $(".cover figcaption", p);
    const title = $("h3", p);
    const kicker = $(".project__kicker", p);
    const desc = $(".project__desc", p);
    const facts = $$(".project__facts > div", p);
    const openBtn = $(".project__open", p);
    if (!cover || !title) return;

    const scan = document.createElement("div");
    scan.className = "scan";
    scan.setAttribute("aria-hidden", "true");
    scan.innerHTML = "<span>Scanning 000%</span>";
    const grid = $(".project__grid", p);
    if (grid) grid.appendChild(scan);
    const sizeScan = () => {
      if (!grid) return;
      scan.style.left = cover.offsetLeft + "px";
      scan.style.top = cover.offsetTop + "px";
      scan.style.width = cover.offsetWidth + "px";
    };
    sizeScan();
    window.addEventListener("resize", sizeScan);
    if (window.ResizeObserver) new ResizeObserver(sizeScan).observe(cover);
    // The cover wipes in from the top via a CSS variable; GSAP interpolates it cleanly.
    gsap.set(cover, { "--clip": "100%" });
    gsap.set(caption, { opacity: 0 });
    gsap.set(scan, { opacity: 0 });

    const pct = { v: 0 };
    const tag = scan.querySelector("span");
    const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.inOut" } });
    tl.set(scan, { opacity: 1 })
      .to(cover, { "--clip": "0%", duration: 1.3 }, 0)
      .to(scan, { top: () => (cover.offsetTop + cover.offsetHeight) + "px", duration: 1.3 }, 0)
      .to(pct, { v: 100, duration: 1.3, onUpdate: () => { tag.textContent = "Scanning " + String(Math.round(pct.v)).padStart(3, "0") + "%"; } }, 0)
      .to(scan, { opacity: 0, duration: .3, ease: "none" }, 1.3)
      .to(caption, { opacity: 1, duration: .5, ease: "none" }, 1.1)
      .fromTo(title, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1, ease: "expo.out", clearProps: "clipPath" }, .35)
      .fromTo([kicker, desc].concat(facts, [openBtn]).filter(Boolean), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .9, stagger: .06, ease: "expo.out" }, .5)
      .add(() => {
        [kicker].concat($$(".project__meta b", p), $$(".project__facts dt", p)).forEach((el) => decode(el, .8));
      }, .2);
    projTls.push(tl);
  });

  /* ---------- Work desktop: pinned horizontal track (same behaviour as the reference fallback) ---------- */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 1081px) and (min-height: 620px)", () => {
    if (!work || !pin || !track) return;
    work.classList.add("is-h");
    const fill = $(".work__fill", work);
    const count = $(".work__count b", work);
    const dist = () => {
      const cs = getComputedStyle(pin);
      const pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
      return Math.max(0, track.scrollWidth - (pin.clientWidth - pad));
    };
    gsap.to(track, {
      x: () => -dist(), ease: "none",
      scrollTrigger: {
        trigger: pin, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 1,
        invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (self) => {
          if (fill) gsap.set(fill, { scaleX: self.progress });
          if (count) count.textContent = String(Math.min(projectEls.length, 1 + Math.floor(self.progress * (projectEls.length + .2)))).padStart(2, "0");
        }
      }
    });
    return () => { work.classList.remove("is-h"); gsap.set(track, { clearProps: "transform" }); };
  });

  /* ---------- Reveal each project once it is on screen (vertical or horizontal) ---------- */
  if (projectEls.length) {
    const projIO = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const i = projectEls.indexOf(e.target);
      if (projTls[i]) projTls[i].play();
      projIO.unobserve(e.target);
    }), window.matchMedia("(max-width: 1080px)").matches
      ? { threshold: 0, rootMargin: "0px 0px 12% 0px" }
      : { threshold: .2 });
    projectEls.forEach((p) => projIO.observe(p));
  }

  /* ---------- Cursor chip over project covers (mouse only) ---------- */
  if (FINE && projectEls.length) {
    const chip = document.createElement("div");
    chip.className = "chip";
    chip.setAttribute("aria-hidden", "true");
    chip.innerHTML = "View<br>case study ↗";
    document.body.appendChild(chip);
    const qx = gsap.quickTo(chip, "x", { duration: .45, ease: "power3" });
    const qy = gsap.quickTo(chip, "y", { duration: .45, ease: "power3" });
    let px = -1, py = -1, shownChip = false, raf = 0;
    const setChip = (on) => {
      if (on === shownChip) return;
      shownChip = on;
      gsap.to(chip, on ? { scale: 1, duration: .5, ease: "back.out(1.7)", overwrite: "auto" }
        : { scale: 0, duration: .3, ease: "power2.in", overwrite: "auto" });
    };
    const check = () => {
      raf = 0;
      if (px < 0) { setChip(false); return; }
      const el = document.elementFromPoint(px, py);
      setChip(!!(el && el.closest && el.closest(".cover")));
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(check); };
    const onMoveChip = (e) => { px = e.clientX; py = e.clientY; qx(px); qy(py); queue(); };
    const onOut = (e) => { if (!e.relatedTarget) { px = -1; setChip(false); } };
    const hideChip = () => { px = -1; setChip(false); };
    window.addEventListener("pointermove", onMoveChip, { passive: true });
    window.addEventListener("scroll", queue, { passive: true });
    document.addEventListener("pointerout", onOut);
    window.addEventListener("blur", hideChip);
  }

  /* ---------- Approach route: scroll-linked draw + pins light up ---------- */
  const live = $(".route__live");
  const route = $(".route");
  if (live && route && getComputedStyle(route).display !== "none") {
    const pins = $$(".pin", route);
    let screenLen = 1;
    const measure = () => {
      const svg = live.ownerSVGElement, sx = svg.clientWidth / 1200, sy = svg.clientHeight / 90;
      const L = live.getTotalLength();
      let prev = null, sum = 0;
      for (let i = 0; i <= 200; i++) {
        const pt = live.getPointAtLength(L * i / 200), q = [pt.x * sx, pt.y * sy];
        if (prev) sum += Math.hypot(q[0] - prev[0], q[1] - prev[1]);
        prev = q;
      }
      screenLen = Math.ceil(sum) + 2;
      live.style.strokeDasharray = screenLen;
      live.style.strokeDashoffset = screenLen * (1 - drawn.p);
    };
    const drawn = { p: 0 };
    measure();
    window.addEventListener("resize", measure);
    gsap.to(drawn, {
      p: 1, ease: "none",
      scrollTrigger: { trigger: route, start: "top 92%", end: "center 58%", scrub: .6 },
      onUpdate: () => {
        live.style.strokeDashoffset = screenLen * (1 - drawn.p);
        pins.forEach((pinEl, i) => pinEl.classList.toggle("is-on", drawn.p >= i / 3 - .001 && drawn.p > 0));
      }
    });
  }

  /* ---------- Portrait parallax ---------- */
  const portrait = $(".portrait");
  if (portrait) {
    const pTrigger = { trigger: portrait, start: "top bottom", end: "bottom top", scrub: true };
    gsap.fromTo(".portrait__img", { yPercent: -3, scale: 1.06 }, { yPercent: 3, scale: 1.06, ease: "none", scrollTrigger: pTrigger });
    gsap.fromTo(".portrait__dot", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: pTrigger });
  }


  /* ---------- Keep measurements correct after fonts and images settle ---------- */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener("load", () => ScrollTrigger.refresh());
  root.classList.add("ready");
})();
