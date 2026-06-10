// Smooth scroll + button burst
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    if (link.classList.contains('btn')) {
      spawnBurst(e.clientX, e.clientY);
      setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 450);
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ─── Falling petals ───────────────────────────────────────────────────────
const petalDefs = [
  { x: 20,  rot: 38  }, { x: 104, rot: -24 }, { x: 140, rot: 52  },
  { x: 7,   rot: -10 }, { x: 52,  rot: 68  }, { x: 148, rot: -44 },
  { x: 80,  rot: 20  }, { x: 10,  rot: -58 }, { x: 112, rot: 34  },
  { x: 40,  rot: -19 },
];
const petalSpeeds = [0.38, 0.28, 0.48, 0.33, 0.42, 0.29, 0.39, 0.47, 0.32, 0.44];

const petalEls = Array.from(document.querySelectorAll('.fp'));
const petals = petalDefs.map((d, i) => ({
  ...d,
  y: Math.random() * 900,
  speed: petalSpeeds[i],
  el: petalEls[i],
}));

let lastTs = 0;
function tick(ts) {
  const dt = Math.min(ts - lastTs, 50) / 16.67;
  lastTs = ts;
  petals.forEach(p => {
    p.y += p.speed * dt;
    if (p.y > 920) p.y = -20;
    p.el?.setAttribute('transform', `translate(${p.x},${p.y}) rotate(${p.rot})`);
  });
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// ─── Active nav + torii glow ──────────────────────────────────────────────
const navLinks = document.querySelectorAll('nav ul a');
const toriiEl  = document.querySelector('.chat-right');
const sections = Array.from(document.querySelectorAll('section[id]'));
let activeId   = '';

function setActive(id) {
  if (id === activeId) return;
  activeId = id;
  navLinks.forEach(a => a.classList.toggle('nav-active', a.getAttribute('href') === '#' + id));
  toriiEl.classList.remove('torii-glow', 'torii-pulse');
  if (id === 'contact')                         toriiEl.classList.add('torii-pulse');
  else if (id === 'about' || id === 'projects') toriiEl.classList.add('torii-glow');
}

function updateActive() {
  const pivot = window.scrollY + window.innerHeight * 0.35;
  let active = sections[0];
  for (const s of sections) {
    if (s.offsetTop <= pivot) active = s;
  }
  setActive(active.id);
}

window.addEventListener('scroll', updateActive, { passive: true });
updateActive();

// ─── Button petal burst ───────────────────────────────────────────────────
const PETAL_PATH = 'M0,0 C-2,-3-3,-7-1,-10.5 Q0,-12 1,-10.5 C3,-7 2,-3 0,0Z';

function spawnBurst(x, y) {
  for (let i = 0; i < 10; i++) {
    const angle = (i / 10) * 360 + (Math.random() - 0.5) * 30;
    const dist  = 55 + Math.random() * 45;
    const rad   = angle * Math.PI / 180;
    const svg   = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'burst-petal');
    svg.setAttribute('viewBox', '-4 -14 8 16');
    svg.setAttribute('width', '8');
    svg.setAttribute('height', '16');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', PETAL_PATH);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', '#dc2626');
    path.setAttribute('stroke-width', '1.5');
    svg.appendChild(path);
    svg.style.cssText = `left:${x - 4}px;top:${y - 8}px;--bx:${Math.cos(rad) * dist}px;--by:${Math.sin(rad) * dist}px;--rot:${angle}deg`;
    document.body.appendChild(svg);
    svg.addEventListener('animationend', () => svg.remove());
  }
}
