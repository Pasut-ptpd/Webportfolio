// Lanyard: the card hangs under gravity on a strap that goes slack when lifted and taut when pulled.
// All coordinates are relative to the point where the strap is fixed (top centre of the stage).
const stage = document.querySelector<HTMLElement>('[data-lanyard]')!;
const card = stage.querySelector<HTMLElement>('[data-card]')!;
const paths = stage.querySelectorAll<SVGPathElement>('[data-strap]');
const sleeve = stage.querySelector<SVGGElement>('[data-sleeve]')!;
const ring = stage.querySelector<SVGGElement>('[data-ring]')!;

const GRAVITY = 3000;
const STIFFNESS = 150;
const STRETCH = GRAVITY / STIFFNESS; // how far the card's own weight stretches the strap
const MAX_STRETCH = 2.3;
const MAX_SPEED = 1400; // keeps a hard pull from launching the card off screen
const START_DELAY = 3900; // drops from the top right as the Welcome curtain clears

let rest = card.offsetTop; // where the clip settles
let length = rest - STRETCH; // unstretched strap
let x = 0;
let y = rest;
let vx = 0;
let vy = 0;
let tilt = 0;
let spin = 0;
let side = 1; // which way the slack strap bows
let lean = 0;
let turn = 0; // 3D tilt towards the mouse
let hover = 0;
let last = 0;
let dropY = 0;
let dropVy = 0;
let grab: { x: number; y: number } | null = null;
const pointer = { x: 0, y: 0 };

const drawStrap = () => {
  const distance = Math.hypot(x, y);
  const sag = distance < length ? Math.sqrt(length * length - distance * distance) / 2 : 0;
  const vertical = distance ? Math.abs(y) / distance : 1;
  const cx = x / 2 + side * sag * vertical;
  const cy = y / 2 + sag * (1.2 - vertical);
  // Stop the band inside the crimp so its end never pokes out beside the ring.
  const tail = Math.hypot(cx - x, cy - y) || 1;
  const ex = x + ((cx - x) / tail) * 18;
  const ey = y + ((cy - y) / tail) * 18;
  const d = `M0 0Q${cx} ${cy} ${ex} ${ey}`;
  paths.forEach((path) => path.setAttribute('d', d));
  // The sleeve follows the direction the strap arrives from.
  const angle = (Math.atan2(cx - x, y - cy) * 180) / Math.PI;
  sleeve.setAttribute('transform', `translate(${x} ${y}) rotate(${angle})`);
  ring.setAttribute('transform', `translate(${x} ${y})`);
};

const render = () => {
  drawStrap();
  card.style.transform = `perspective(900px) translate(${x}px, ${y - rest}px) rotate(${tilt}deg) rotateY(${turn}deg)`;
};

const step = (now: number) => {
  const dt = Math.min((now - (last || now)) / 1000, 0.032);
  last = now;
  if (dropY < 0) {
    dropVy += GRAVITY * dt;
    dropY += dropVy * dt;
    if (dropY >= 0) {
      dropY = 0;
      stage.style.transform = '';
      // Transfer part of the fall speed into a soft elastic catch and sideways swing.
      vy = Math.min(dropVy * 0.48, 720);
      vx = -160;
      spin = 80;
    } else {
      stage.style.transform = `translateY(${dropY}px)`;
      render();
      requestAnimationFrame(step);
      return;
    }
  }
  if (grab) {
    const box = stage.getBoundingClientRect();
    let nx = pointer.x - grab.x - (box.left + box.width / 2);
    let ny = pointer.y - grab.y - box.top;
    // Elastic strap: it can be pulled to more than twice its length.
    const reach = Math.hypot(nx, ny);
    const limit = length * MAX_STRETCH;
    if (reach > limit) {
      nx *= limit / reach;
      ny *= limit / reach;
    }
    const ease = 1 - Math.exp(-25 * dt);
    const dx = (nx - x) * ease;
    const dy = (ny - y) * ease;
    x += dx;
    y += dy;
    if (dt) {
      vx = dx / dt;
      vy = dy / dt;
    }
  } else {
    const breeze = Math.sin((now / 5500) * 2 * Math.PI) * 0.014;
    let ax = GRAVITY * (breeze + lean / rest) - 1.8 * vx;
    let ay = GRAVITY - 1.8 * vy;
    // A strap can pull but never push: no force from it while slack.
    const distance = Math.hypot(x, y);
    if (distance > length) {
      const ux = x / distance;
      const uy = y / distance;
      const pull = STIFFNESS * (distance - length) + 12 * (vx * ux + vy * uy);
      ax -= pull * ux;
      ay -= pull * uy;
    }
    vx += ax * dt;
    vy += ay * dt;
    const fast = Math.hypot(vx, vy) / MAX_SPEED;
    if (fast > 1) {
      vx /= fast;
      vy /= fast;
    }
    x += vx * dt;
    y += vy * dt;
  }
  if (Math.abs(x) > 8) side += (Math.sign(x) - side) * Math.min(1, 6 * dt);

  const taut = Math.hypot(x, y) >= length;
  const swing = taut ? (Math.atan2(-x, y) * 180) / Math.PI : 0;
  const target = Math.max(-60, Math.min(60, swing + vx * 0.02));
  spin += (60 * (target - tilt) - 6 * spin) * dt;
  tilt += spin * dt;
  turn += ((grab ? 0 : hover) - turn) * Math.min(1, 8 * dt);
  render();
  requestAnimationFrame(step);
};

addEventListener('resize', () => {
  rest = parseFloat(getComputedStyle(card).top);
  length = rest - STRETCH;
  if (!last) y = rest;
  drawStrap();
});

if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  drawStrap();
} else {
  // Start above the top edge with a slight angle, then drop and catch into a swing.
  const start = (18 * Math.PI) / 180;
  x = Math.sin(start) * rest;
  y = Math.cos(start) * rest;
  tilt = -18;

  card.addEventListener('pointerdown', (e) => {
    if (dropY < 0) return;
    const box = stage.getBoundingClientRect();
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    grab = { x: e.clientX - (box.left + box.width / 2 + x), y: e.clientY - (box.top + y) };
    card.setPointerCapture(e.pointerId);
  });
  const release = () => (grab = null);
  card.addEventListener('pointerup', release);
  card.addEventListener('lostpointercapture', release);
  addEventListener('pointermove', (e) => {
    pointer.x = Math.max(0, Math.min(innerWidth, e.clientX));
    pointer.y = Math.max(0, Math.min(innerHeight, e.clientY));
    if (e.pointerType !== 'mouse') return;
    lean = (e.clientX / innerWidth - 0.5) * -30;
    const box = card.getBoundingClientRect();
    const near = (e.clientX - (box.left + box.width / 2)) / box.width;
    hover = Math.abs(near) < 1 && e.clientY < box.bottom + 80 ? near * 15 : 0;
  });

  render();
  stage.style.opacity = '0';
  setTimeout(() => {
    rest = parseFloat(getComputedStyle(card).top);
    length = rest - STRETCH;
    x = Math.sin(start) * rest;
    y = Math.cos(start) * rest;
    dropY = -(rest + card.offsetHeight + 60);
    dropVy = 120;
    stage.style.transform = `translateY(${dropY}px)`;
    render();
    stage.style.opacity = '1';
    requestAnimationFrame(step);
  }, START_DELAY);
}
