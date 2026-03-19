/* ============================================================
   script.js — Chaitanya Edki Portfolio
   All-in-one: Canvas, Cursor, Typing, Reveals, Skills, Form
============================================================ */

// ── Cursor ──────────────────────────────────────────────────
const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  if (dot) { dot.style.left = mx + 'px'; dot.style.top = my + 'px'; }
});

function animateCursor() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  if (ring) { ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; }
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .bento-card, .proj-item, .cert-row, .ach-row').forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (ring) { ring.style.width = '60px'; ring.style.height = '60px'; ring.style.borderColor = 'rgba(181,255,77,0.8)'; }
  });
  el.addEventListener('mouseleave', () => {
    if (ring) { ring.style.width = '36px'; ring.style.height = '36px'; ring.style.borderColor = 'rgba(181,255,77,0.5)'; }
  });
});

// ── Canvas hero background ───────────────────────────────────
const canvas = document.getElementById('hero-canvas');
const ctx    = canvas ? canvas.getContext('2d') : null;

let W, H, nodes = [];

function resize() {
  W = canvas.width  = canvas.offsetWidth;
  H = canvas.height = canvas.offsetHeight;
}

function makeNodes() {
  nodes = [];
  const count = Math.floor((W * H) / 14000);
  for (let i = 0; i < count; i++) {
    nodes.push({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.8 + 0.6
    });
  }
}

function drawCanvas() {
  if (!ctx) return;
  ctx.clearRect(0, 0, W, H);

  // Move
  nodes.forEach(n => {
    n.x += n.vx; n.y += n.vy;
    if (n.x < 0 || n.x > W) n.vx *= -1;
    if (n.y < 0 || n.y > H) n.vy *= -1;
  });

  // Connections
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 130) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(181,255,77,${0.12 * (1 - dist / 130)})`;
        ctx.lineWidth = 0.6;
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.stroke();
      }
    }
  }

  // Dots
  nodes.forEach(n => {
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(181,255,77,0.5)';
    ctx.fill();
  });

  requestAnimationFrame(drawCanvas);
}

if (canvas) {
  resize(); makeNodes(); drawCanvas();
  window.addEventListener('resize', () => { resize(); makeNodes(); });
}

// ── Navbar scroll & active link ─────────────────────────────
const navbar   = document.getElementById('navbar');
const scrollBtn = document.getElementById('scroll-top');

function onScroll() {
  const sy = window.scrollY;

  // Navbar
  navbar.classList.toggle('scrolled', sy > 40);

  // Scroll to top button
  if (scrollBtn) scrollBtn.classList.toggle('visible', sy > 500);

  // Active nav links
  let current = '';
  document.querySelectorAll('section[id]').forEach(sec => {
    if (sy >= sec.offsetTop - 110) current = sec.id;
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });

  // Scroll reveals
  document.querySelectorAll('.reveal-up').forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 70) el.classList.add('in');
  });

  // Skill bars
  const skillsSec = document.getElementById('skills');
  if (skillsSec && skillsSec.getBoundingClientRect().top < window.innerHeight - 50) {
    document.querySelectorAll('.bc-fill').forEach(bar => {
      if (!bar.dataset.animated) {
        bar.style.width = getComputedStyle(bar).getPropertyValue('--w').trim();
        bar.dataset.animated = '1';
      }
    });
  }
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll(); // run on load

// ── Hamburger ────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ── Scroll to top ────────────────────────────────────────────
if (scrollBtn) scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── Smooth anchor scrolling with nav offset ──────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 68, behavior: 'smooth' });
    }
  });
});

// ── Typing animation ─────────────────────────────────────────
const phrases = ['Software Developer', 'Java Developer', 'Android Developer', 'Web Developer', 'Problem Solver'];
let pi = 0, ci = 0, del = false;
const typedEl = document.getElementById('typed-text');

function type() {
  if (!typedEl) return;
  const word = phrases[pi];
  typedEl.textContent = del ? word.slice(0, ci--) : word.slice(0, ci++);

  let wait = del ? 55 : 100;
  if (!del && ci > word.length)   { wait = 1800; del = true; }
  if  (del && ci < 0)             { del = false; pi = (pi + 1) % phrases.length; wait = 400; }
  setTimeout(type, wait);
}
type();

// ── Project card 3D tilt ─────────────────────────────────────
document.querySelectorAll('.proj-item').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    card.style.transform = `translateX(6px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

// ── Contact Form ─────────────────────────────────────────────
const form      = document.getElementById('contact-form');
const toast     = document.getElementById('form-success');
const submitBtn = document.getElementById('submit-btn');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const orig = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = orig;
      submitBtn.disabled  = false;
      form.reset();
      if (toast) { toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 5000); }
    }, 1500);
  });
}

// ── Number counter animation ─────────────────────────────────
function animateCounters() {
  document.querySelectorAll('.sval').forEach(el => {
    if (el.dataset.counted) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.dataset.counted = '1';
      const target = parseFloat(el.textContent);
      const suffix = el.textContent.replace(/[0-9.]/g, '');
      let current = 0;
      const step  = target / 50;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = (Number.isInteger(target) ? Math.floor(current) : current.toFixed(0)) + suffix;
      }, 30);
    }
  });
}
window.addEventListener('scroll', animateCounters, { passive: true });
animateCounters();

// ── Bento cards subtle shine on hover ───────────────────────
document.querySelectorAll('.bento-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const x  = ((e.clientX - r.left) / r.width)  * 100;
    const y  = ((e.clientY - r.top)  / r.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.07), rgba(255,255,255,0.02) 60%)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});
