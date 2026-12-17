/* ============================================================
   Lumerow site settings — change these two lines only.
   ============================================================ */
const CONFIG = {
  // App Store page of Lumerow. Leave empty until the app is live:
  // the badges then show "Coming soon".
  APP_STORE_URL: "",

  // Access key from https://web3forms.com (enter your email there and
  // the key arrives by mail). Messages from the form go to that email.
  WEB3FORMS_KEY: "YOUR_WEB3FORMS_ACCESS_KEY",

  // Support inbox. Until the Web3Forms key is set, the form opens the
  // visitor's mail app with a ready letter to this address.
  SUPPORT_EMAIL: "lumerowsup@proton.me",
};
/* ============================================================ */

document.documentElement.classList.add("js");

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- Toast ---------- */
const toastEl = $(".toast");
let toastTimer;
function toast(text) {
  if (!toastEl) return;
  toastEl.textContent = text;
  toastEl.hidden = false;
  requestAnimationFrame(() => toastEl.classList.add("is-on"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("is-on");
    setTimeout(() => (toastEl.hidden = true), 300);
  }, 3200);
}

/* ---------- App Store links ---------- */
const live = /^https:\/\/apps\.apple\.com\//.test(CONFIG.APP_STORE_URL);
$$("[data-appstore]").forEach((a) => {
  if (live) {
    a.href = CONFIG.APP_STORE_URL;
    a.target = "_blank";
    a.rel = "noopener";
  } else {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      toast("Lumerow is coming soon to the App Store ✦");
    });
  }
});
$$("[data-soon]").forEach((el) => (el.hidden = live));
$$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

/* ---------- Nav ---------- */
const nav = $(".nav");
const toggle = $(".nav__toggle");
const links = $("#nav-links");
let menuOpen = false;
if (nav) {
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle("is-scrolled", y > 8);
    if (!menuOpen) nav.classList.toggle("is-hidden", y > 500 && y > lastY + 2);
    if (y < lastY - 2) nav.classList.remove("is-hidden");
    lastY = y;
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}
if (toggle && links) {
  const setOpen = (open) => {
    menuOpen = open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    links.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setOpen(!menuOpen));
  links.addEventListener("click", (e) => e.target.closest("a") && setOpen(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));
}

/* =====================================================================
   HERO SCENE — books fall onto the shelf, the lamp follows you
   ===================================================================== */
const P = {
  forest: "#1F3B32", accent: "#EE5B2B", blush: "#F4B9C1", mustard: "#E9C46A", sage: "#9DAE93",
  slate: "#3E4A6B", rust: "#B5523B", ink: "#1B1A17", sand: "#F4E8CF", paper: "#F6F1E9",
  teal: "#2F6F73", plum: "#6B4157", peach: "#F4D9D0",
};

const ITEMS = [
  { k: "lamp" },
  { k: "gap", w: 18 },
  { k: "book", t: "The Quiet Hours", a: "MIRA ARDEN", c: P.forest, s: "gilt", w: 46, h: 252, n: "finished in March · ★★★★★" },
  { k: "book", t: "Salt & Lemon", c: P.accent, s: "band", w: 38, h: 206, n: "reading · p. 58 of 214" },
  { k: "book", wide: 1, t: "Night Ferry", a: "J. OKAFOR", c: P.slate, w: 34, h: 230, n: "want to read" },
  { k: "book", wide: 1, t: "Small Gardens", c: P.sage, x: P.ink, s: "label", w: 44, h: 194, n: "a gift from Ana ♡" },
  { k: "book", t: "Paper Moons", c: P.mustard, x: P.ink, s: "band", k2: "rgba(27,26,23,.85)", w: 50, h: 266, n: "finished in May · ★★★★" },
  { k: "book", wide: 1, t: "Glasshouse", c: P.ink, s: "gilt", w: 32, h: 216, n: "read twice" },
  { k: "book", wide: 1, t: "A Year of Tea", c: P.blush, x: P.ink, s: "dots", w: 42, h: 238, n: "the cosiest one" },
  { k: "book", wide: 1, t: "Tidewater", c: P.teal, w: 30, h: 200, n: "summer reads" },
  { k: "gap", w: 8, wide: 1 },
  { k: "stack", wide: 1 },
  { k: "gap", w: 8, wide: 1 },
  { k: "book", wide: 1, t: "North of Here", c: P.rust, s: "band", k2: P.mustard, w: 40, h: 246, n: "book club · April" },
  { k: "book", wide: 1, t: "Ordinary Light", c: P.sand, x: P.ink, s: "label", w: 54, h: 270, n: "finished in 9 sittings" },
  { k: "book", wide: 1, t: "Letters", c: P.forest, x: P.blush, w: 28, h: 188, n: "a slow one" },
  { k: "gap", w: 16 },
  { k: "phone" },
  { k: "gap", w: 16 },
  { k: "book", t: "Hollow Bay", c: P.plum, s: "gilt", w: 40, h: 234, n: "finished in June · ★★★★★" },
  { k: "book", wide: 1, t: "Kites", c: P.mustard, x: P.ink, s: "dots", w: 34, h: 202, n: "reading now · 35%" },
  { k: "book", t: "Late Light", c: P.accent, s: "band", k2: P.forest, w: 46, h: 252, n: "favourites" },
  { k: "plant" },
  { k: "book", wide: 1, t: "Winter Rooms", c: P.slate, s: "label", w: 44, h: 228, n: "finished in January" },
  { k: "book", wide: 1, t: "Field Notes", c: P.sage, x: P.ink, w: 36, h: 212, n: "underlined everything" },
  { k: "book", wide: 1, t: "Blue Hour", a: "E. LINDQVIST", c: P.ink, x: P.blush, s: "gilt", w: 40, h: 244, n: "next up", lean: -9 },
  { k: "gap", w: 22, wide: 1 },
  { k: "bookend", wide: 1 },
];

const LAMP_SVG = (cone) => `
<svg viewBox="0 0 176 330" ${cone ? 'class="cone-svg"' : ""}>
  <defs>
    <linearGradient id="lg${cone ? "c" : "b"}" gradientUnits="userSpaceOnUse" x1="160" y1="0" x2="900" y2="0">
      <stop offset="0" stop-color="#FFE09A" stop-opacity=".85"/>
      <stop offset=".35" stop-color="#FFCF70" stop-opacity=".4"/>
      <stop offset="1" stop-color="#FFC861" stop-opacity="0"/>
    </linearGradient>
    <filter id="soft${cone ? "c" : "b"}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
    <radialGradient id="halo"><stop offset="0" stop-color="#FFE7AE" stop-opacity=".95"/><stop offset="1" stop-color="#FFE7AE" stop-opacity="0"/></radialGradient>
  </defs>
  ${cone ? `
  <g class="head"><polygon class="cone" fill="url(#lgc)" filter="url(#softc)" points="158,48 158,92 1000,330 1000,-190"/></g>` : `
  <g class="body">
    <rect x="16" y="312" width="96" height="18" rx="9" fill="#1F3B32"/>
    <path d="M30 314c4-14 18-20 34-20s30 6 34 20z" fill="#2B4C41"/>
    <path d="M64 300L34 172M34 172L112 70" stroke="#C9A25A" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M64 300L34 172M34 172L112 70" stroke="#E9CF8E" stroke-width="2" stroke-linecap="round" fill="none" opacity=".7" transform="translate(-1.5 -1)"/>
    <circle cx="34" cy="172" r="8" fill="#A8843F"/>
    <circle cx="64" cy="300" r="7" fill="#A8843F"/>
  </g>
  <g class="head">
    <circle class="halo" cx="164" cy="70" r="46" fill="url(#halo)"/>
    <circle class="bulb" cx="156" cy="70" r="11"/>
    <path d="M100 64q2-10 14-10l46-16q14 32 0 64l-46-16q-12 0-14-10z" fill="#1F3B32"/>
    <path d="M160 38q14 32 0 64" stroke="#C9A25A" stroke-width="3" fill="none"/>
    <path d="M114 58l40-14" stroke="#ffffff" stroke-opacity=".18" stroke-width="3" stroke-linecap="round"/>
    <circle cx="112" cy="70" r="7" fill="#A8843F"/>
  </g>`}
</svg>`;

const PLANT_SVG = `
<svg viewBox="0 0 96 150">
  <g class="leaves">
    <path d="M48 104C46 76 32 58 8 52c4 26 18 42 40 50z" fill="#6E8F62"/>
    <path d="M48 98c2-30 16-48 42-54-4 28-18 44-42 54z" fill="#7FA070"/>
    <path d="M48 100C44 64 48 38 60 12c10 30 4 58-12 88z" fill="#5C7C52"/>
    <path d="M48 104V46" stroke="#4F6B45" stroke-width="3" fill="none"/>
  </g>
  <path d="M20 104h56l-8 46H28z" fill="#C9643F"/>
  <rect x="16" y="98" width="64" height="12" rx="3" fill="#B5523B"/>
  <path d="M26 112h44" stroke="#fff" stroke-opacity=".18" stroke-width="3"/>
</svg>`;

const BOOKEND_SVG = `
<svg viewBox="0 0 34 150"><path d="M2 150V22q0-8 8-8h6q8 0 8 8v120h10v8z" fill="#2B2925"/><path d="M8 26v116" stroke="#fff" stroke-opacity=".12" stroke-width="3"/></svg>`;

function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const scene = $("#scene");
const row = $("#row");
const stage = $("#stage");

if (scene && row && stage) buildScene();

function buildScene() {
  const rnd = mulberry32(7);
  let order = 0;
  let lastDrop = 0;
  const books = [];
  let phoneEl = null;
  let lampEl = null;

  const delay = (extra = 0) => {
    const d = 0.55 + order * 0.055 + rnd() * 0.14 + extra;
    order++;
    lastDrop = Math.max(lastDrop, d);
    return d;
  };
  const dropVars = (el, d, bounce = 1) => {
    if (reduceMotion) return;
    el.classList.add("drop");
    el.style.setProperty("--d", d.toFixed(2) + "s");
    el.style.setProperty("--r0", ((rnd() - 0.5) * 24).toFixed(1) + "deg");
    el.style.setProperty("--b", bounce);
  };

  ITEMS.forEach((it) => {
    let el;
    if (it.k === "gap") {
      el = document.createElement("div");
      el.className = "it it--gap";
      el.style.setProperty("--w", it.w + "px");
    } else if (it.k === "lamp") {
      el = document.createElement("div");
      el.className = "it lamp";
      el.innerHTML = LAMP_SVG(false) + LAMP_SVG(true);
      dropVars(el, 0.35, 0.6);
      lampEl = el;
    } else if (it.k === "book") {
      el = document.createElement("div");
      el.className = "it book";
      el.style.cssText = `--w:${it.w}px;--h:${it.h}px;--c:${it.c};--t:${it.x || P.paper};--fs:${clamp(it.w * 0.36, 11, 17)}px;${it.k2 ? `--k:${it.k2};` : ""}`;
      el.innerHTML = `<div class="sp${it.s ? " sp--" + it.s : ""}"><b>${it.t.replace("&", "&amp;")}</b>${it.a ? `<small>${it.a}</small>` : ""}</div>
        <div class="tag"><strong>${it.t.replace("&", "&amp;")}</strong><span>${it.n}</span></div>`;
      if (it.lean) {
        el.style.setProperty("--lean", it.lean + "deg");
        el.style.transformOrigin = "0 100%";
        el.style.marginLeft = "14px";
      }
      dropVars(el, delay());
      books.push(el);
    } else if (it.k === "stack") {
      el = document.createElement("div");
      el.className = "it stack";
      el.innerHTML = `
        <div class="candle"><span class="flame"></span></div>
        <div class="hb" style="--w:150px;--h:24px;--c:${P.blush};--t:${P.ink};--x:10px">Spring</div>
        <div class="hb" style="--w:168px;--h:30px;--c:${P.forest};--x:-6px">Notes on Rain</div>
        <div class="hb" style="--w:176px;--h:34px;--c:${P.mustard};--t:${P.ink}">The Long Field</div>`;
      dropVars(el, delay(0.05), 0.5);
    } else if (it.k === "plant") {
      el = document.createElement("div");
      el.className = "it plant";
      el.innerHTML = PLANT_SVG;
      dropVars(el, delay(), 0.4);
    } else if (it.k === "bookend") {
      el = document.createElement("div");
      el.className = "it bookend";
      el.innerHTML = BOOKEND_SVG;
      dropVars(el, delay(), 0.3);
    } else if (it.k === "phone") {
      el = document.createElement("div");
      el.className = "it shelf-phone";
      el.innerHTML = `<div class="screen">
        <img class="is-on" src="assets/screens/shelf.webp" alt="" width="600" height="1400">
        <img src="assets/screens/home.webp" alt="" width="600" height="1460" loading="lazy">
        <img src="assets/screens/focus.webp" alt="" width="600" height="1298" loading="lazy">
        <img src="assets/screens/summary.webp" alt="" width="600" height="1192" loading="lazy">
      </div>`;
      phoneEl = el;
    }
    if (it.wide) el.classList.add("it--wide");
    row.appendChild(el);
  });

  // the phone lands last, with a little thud
  const phoneDelay = lastDrop + 0.35;
  if (phoneEl) {
    if (!reduceMotion) {
      phoneEl.classList.add("drop");
      phoneEl.style.setProperty("--d", phoneDelay + "s");
      phoneEl.style.setProperty("--r0", "-6deg");
      phoneEl.style.setProperty("--b", 0.5);
      setTimeout(() => {
        row.classList.add("thud");
        setTimeout(() => row.classList.remove("thud"), 600);
      }, (phoneDelay + 0.6) * 1000);
    }
  }

  /* ---- fit the row to the screen ---- */
  function layout() {
    const W = row.offsetWidth;
    const vw = scene.clientWidth;
    const fit = (vw - 24) / W;
    const s = fit >= 1 ? 1 : Math.max(fit, vw < 600 ? 0.58 : 0.62);
    let sx = 0;
    if (W * s > vw && phoneEl && lampEl) {
      // keep both the lamp and the phone in view
      const lampX = lampEl.offsetLeft + lampEl.offsetWidth / 2;
      const phoneX = phoneEl.offsetLeft + phoneEl.offsetWidth / 2;
      sx = -((lampX + phoneX) / 2 - W / 2) * s;
      const maxShift = (W * s - vw) / 2;
      sx = clamp(sx, -maxShift, maxShift);
    }
    scene.style.setProperty("--s", s.toFixed(3));
    stage.style.setProperty("--sw", W + "px");
    stage.style.setProperty("--sx", sx.toFixed(1) + "px");
  }
  layout();
  window.addEventListener("resize", layout);
  if (document.fonts) document.fonts.ready.then(layout);

  /* ---- lights on ---- */
  const lightsOn = () => {
    scene.classList.add("is-lit", "is-flicker");
    setTimeout(() => scene.classList.remove("is-flicker"), 1000);
  };
  if (reduceMotion) scene.classList.add("is-lit");
  else setTimeout(lightsOn, (phoneDelay + 1.1) * 1000);

  lampEl?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (scene.classList.contains("is-lit")) scene.classList.remove("is-lit");
    else lightsOn();
  });

  /* ---- pull a book ---- */
  row.addEventListener("click", (e) => {
    const b = e.target.closest(".book");
    books.forEach((x) => x !== b && x.classList.remove("is-pulled"));
    if (b) b.classList.toggle("is-pulled");
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".book")) books.forEach((x) => x.classList.remove("is-pulled"));
  });

  /* ---- phone screen slideshow ---- */
  const screens = phoneEl ? $$(".screen img", phoneEl) : [];
  let screenIdx = 0;
  let heroVisible = true;
  new IntersectionObserver(([e]) => (heroVisible = e.isIntersecting)).observe(scene);
  if (!reduceMotion && screens.length > 1) {
    setTimeout(() => {
      setInterval(() => {
        if (!heroVisible || document.hidden) return;
        screens[screenIdx].classList.remove("is-on");
        screenIdx = (screenIdx + 1) % screens.length;
        screens[screenIdx].classList.add("is-on");
      }, 3200);
    }, (phoneDelay + 2) * 1000);
  }

  /* ---- lamp follows the pointer, books lean toward it ---- */
  const heads = lampEl ? $$(".head", lampEl) : [];
  const lampSvg = lampEl ? $("svg", lampEl) : null;
  let px = -1, py = -1, lastMove = -1e9;
  let angle = 26;
  const hero = scene.closest(".hero");
  hero.addEventListener("pointermove", (e) => {
    px = e.clientX; py = e.clientY; lastMove = performance.now();
  });
  hero.addEventListener("pointerleave", () => { px = -1; lastMove = -1e9; });

  let spx = -1;
  const springs = new Map(books.map((b) => [b, { sp: b.querySelector(".sp"), l: 0, r: 0, vl: 0, vr: 0, dl: 0, dr: 0 }]));
  function frame(t) {
    if (heroVisible && lampSvg) {
      const r = lampSvg.getBoundingClientRect();
      const pivX = r.left + (112 / 176) * r.width;
      const pivY = r.top + (70 / 330) * r.height;
      let target;
      if (finePointer && t - lastMove < 2500 && px >= 0) {
        target = (Math.atan2(py - pivY, px - pivX) * 180) / Math.PI;
        if (px < pivX) target = py > pivY ? 70 : -15;
        target = clamp(target, -15, 70);
      } else {
        target = reduceMotion ? 26 : 24 + Math.sin(t / 1700) * 12;
      }
      angle += (target - angle) * 0.07;
      const tr = `rotate(${angle.toFixed(2)} 112 70)`;
      heads.forEach((h) => h.setAttribute("transform", tr));

      // where the beam meets the shelf → warm wash position
      const sr = scene.getBoundingClientRect();
      const shelfY = sr.bottom - 70;
      const rad = (Math.max(angle, 4) * Math.PI) / 180;
      const hitX = pivX + (shelfY - pivY) / Math.tan(rad);
      scene.style.setProperty("--lx", clamp(((hitX - sr.left) / sr.width) * 100, 5, 95).toFixed(1) + "%");

      // books near the pointer rise on a soft spring and lean toward it
      const near = finePointer && px >= 0 && py > sr.top - 160 && py < sr.bottom;
      if (near) spx = spx < 0 ? px : spx + (px - spx) * 0.22;
      books.forEach((b) => {
        const st = springs.get(b);
        let tLift = 0, tRot = 0;
        if (b.classList.contains("is-pulled")) {
          tLift = 50; tRot = -2.5;
        } else if (near) {
          const br = b.getBoundingClientRect();
          const dx = spx - (br.left + br.width / 2);
          const k = Math.exp(-(dx * dx) / (2 * 62 * 62));
          tLift = k * 15;
          tRot = clamp(dx / 62, -1, 1) * k * 1.6;
        }
        // critically-damped-ish spring
        st.vl = (st.vl + (tLift - st.l) * 0.09) * 0.74;
        st.vr = (st.vr + (tRot - st.r) * 0.09) * 0.74;
        st.l += st.vl;
        st.r += st.vr;
        if (Math.abs(st.l - st.dl) > 0.02 || Math.abs(st.r - st.dr) > 0.005) {
          st.dl = st.l; st.dr = st.r;
          st.sp.style.transform = `translate3d(0, ${(-Math.max(0, st.l)).toFixed(2)}px, 0) rotate(${st.r.toFixed(3)}deg)`;
        }
      });
      if (!near) spx = -1;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* =====================================================================
   Scroll animations
   ===================================================================== */

// split titles into words
function splitWords(el) {
  let i = 0;
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const parts = n.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
          const w = document.createElement("span");
          w.className = "sw";
          const inner = document.createElement("span");
          inner.textContent = p;
          inner.style.setProperty("--i", i++);
          w.appendChild(inner);
          frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) {
        walk(n);
      }
    });
  };
  walk(el);
  el.classList.add("split");
}
$$("[data-split]").forEach(splitWords);

// footer word → letters
$$("[data-letters]").forEach((el) => {
  const text = el.textContent;
  el.textContent = "";
  [...text].forEach((ch, i) => {
    const s = document.createElement("span");
    s.textContent = ch;
    s.style.setProperty("--i", i);
    el.appendChild(s);
  });
});

$$(".reveal-list").forEach((list) => [...list.children].forEach((c, i) => c.style.setProperty("--i", i)));

// count-up numbers
function countUp(el) {
  const to = Number(el.dataset.count);
  if (reduceMotion) { el.textContent = to; return; }
  const start = performance.now();
  const dur = 1400;
  const tick = (t) => {
    const k = Math.min(1, (t - start) / dur);
    el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const revealTargets = $$(".reveal, .reveal-list, [data-split], [data-letters], [data-count]");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.classList.add("is-in");
        if (el.dataset.count) setTimeout(() => countUp(el), 400);
        io.unobserve(el);
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
  );
  revealTargets.forEach((el) => io.observe(el));
} else {
  revealTargets.forEach((el) => {
    el.classList.add("is-in");
    if (el.dataset.count) el.textContent = el.dataset.count;
  });
}

// parallax
const para = $$("[data-speed]");
if (para.length && !reduceMotion) {
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    para.forEach((el) => {
      const sec = el.closest("section") || el;
      const r = sec.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const off = r.top + r.height / 2 - vh / 2;
      el.style.setProperty("--py", (off * Number(el.dataset.speed)).toFixed(1) + "px");
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
}

// smooth FAQ open / close
$$(".faq details").forEach((d) => {
  const summary = $("summary", d);
  const panel = $(".faq__a", d);
  summary.addEventListener("click", (e) => {
    if (reduceMotion) return;
    e.preventDefault();
    if (d.open) {
      d.classList.add("is-closing");
      const done = () => { d.open = false; d.classList.remove("is-closing"); };
      panel.addEventListener("transitionend", done, { once: true });
      setTimeout(() => d.classList.contains("is-closing") && done(), 600);
    } else {
      d.classList.add("is-opening");
      d.open = true;
      requestAnimationFrame(() => requestAnimationFrame(() => d.classList.remove("is-opening")));
    }
  });
});

/* ---------- Contact form (Web3Forms) ---------- */
const form = $("#contact-form");
if (form) {
  const status = $(".form__status", form);
  const button = $("button[type=submit]", form);
  const label = $(".btn__label", button);
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  const setStatus = (text, kind) => {
    status.textContent = text;
    status.className = "form__status" + (kind ? " is-" + kind : "");
  };

  const validate = () => {
    let first = null;
    $$("input[required], textarea[required]", form).forEach((el) => {
      const ok = el.type === "email" ? emailOk(el.value.trim()) : el.value.trim().length > 0;
      const field = el.closest(".field");
      field.classList.remove("is-invalid");
      if (!ok) { void field.offsetWidth; field.classList.add("is-invalid"); }
      el.setAttribute("aria-invalid", String(!ok));
      if (!ok && !first) first = el;
    });
    return first;
  };

  form.addEventListener("input", (e) => {
    const f = e.target.closest(".field.is-invalid");
    if (f) f.classList.remove("is-invalid");
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const bad = validate();
    if (bad) {
      setStatus("Please fill in your name, a valid email and a message.", "err");
      bad.focus();
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return; // a bot filled the hidden field

    if (!CONFIG.WEB3FORMS_KEY || CONFIG.WEB3FORMS_KEY.startsWith("YOUR_")) {
      const subject = `Lumerow · ${data.topic || "Message"}`;
      const body = `${data.message.trim()}\n\n— ${data.name.trim()} (${data.email.trim()})`;
      window.location.href = `mailto:${CONFIG.SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus(`Opening your mail app… If nothing happens, write to ${CONFIG.SUPPORT_EMAIL}`, "ok");
      return;
    }

    const payload = {
      access_key: CONFIG.WEB3FORMS_KEY,
      subject: `Lumerow · ${data.topic || "Message"} from ${data.name}`,
      from_name: "Lumerow website",
      name: data.name.trim(),
      email: data.email.trim(),
      replyto: data.email.trim(),
      topic: data.topic,
      message: data.message.trim(),
      botcheck: false,
    };

    button.disabled = true;
    label.textContent = "Sending…";
    setStatus("", "");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || "Request failed");

      form.classList.add("is-sent");
      form.innerHTML =
        '<p class="hand">thank you!</p><h3>Your letter is on its way.</h3>' +
        "<p>We'll reply to " + escapeHtml(payload.email) + " soon.</p>";
    } catch (err) {
      setStatus(`Something went wrong and the message wasn't sent. Please try again, or write to ${CONFIG.SUPPORT_EMAIL}`, "err");
      button.disabled = false;
      label.textContent = "Send message";
    }
  });
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
