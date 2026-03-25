// ── SMOOTH SCROLL ──
const lenis = new Lenis();
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

// ── AOS INIT ──
AOS.init({ duration: 900, once: true, easing: 'ease-out-cubic' });

// ── TYPING EFFECT ──
const textArray = ["Full Stack Developer", "AI Specialization", "Django Expert", "Creative Coder"];
let i = 0, j = 0, isDeleting = false;
function typing() {
  const current = textArray[i];
  const typingEl = document.getElementById("typing");
  if(!typingEl) return;
  
  typingEl.textContent = current.substring(0, j);
  if (!isDeleting && j < current.length) j++;
  else if (isDeleting && j > 0) j--;
  else { isDeleting = !isDeleting; if (!isDeleting) i = (i + 1) % textArray.length; }
  
  setTimeout(typing, isDeleting ? 45 : 130);
}
typing();

// ── CURSOR ──
const cursor = document.querySelector(".cursor");
const outline = document.querySelector(".cursor-outline");
window.addEventListener("mousemove", (e) => {
  gsap.to(cursor,  { x: e.clientX, y: e.clientY, duration: 0 });
  gsap.to(outline, { x: e.clientX - 18, y: e.clientY - 18, duration: 0.12 });
});

// ── ANIMATED GRID CANVAS ──
const canvas = document.getElementById('grid-canvas');
const ctx = canvas.getContext('2d');
let mouseX = -999, mouseY = -999;
const CELL = 60;
let cols, rows, points = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  cols = Math.ceil(canvas.width  / CELL) + 1;
  rows = Math.ceil(canvas.height / CELL) + 1;
  points = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      points.push({ x: c * CELL, y: r * CELL, ox: c * CELL, oy: r * CELL });
    }
  }
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);
window.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

function drawGrid() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const R = 200;
  points.forEach(p => {
    const dx = p.ox - mouseX, dy = p.oy - mouseY;
    const dist = Math.sqrt(dx*dx + dy*dy);
    if (dist < R) {
      const force = (1 - dist / R) * 10;
      p.x = p.ox + (dx / dist) * force;
      p.y = p.oy + (dy / dist) * force;
    } else {
      p.x += (p.ox - p.x) * 0.1;
      p.y += (p.oy - p.y) * 0.1;
    }
  });

  ctx.strokeStyle = 'rgba(0, 245, 212, 0.06)';
  ctx.lineWidth = 0.8;
  for (let r = 0; r < rows; r++) {
    ctx.beginPath();
    for (let c = 0; c < cols; c++) {
      const p = points[r * cols + c];
      c === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
  }
  for (let c = 0; c < cols; c++) {
    ctx.beginPath();
    for (let r = 0; r < rows; r++) {
      const p = points[r * cols + c];
      r === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
  }
  requestAnimationFrame(drawGrid);
}
drawGrid();

// ── RESUME MODAL ──
function openResume() {
  document.getElementById("resume-modal").style.display = "block";
  lenis.stop();
}
function closeResume() {
  document.getElementById("resume-modal").style.display = "none";
  lenis.start();
}
window.onclick = function(e) {
  if (e.target === document.getElementById("resume-modal")) closeResume();
};

// ── 3D TILT CARDS ──
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width  / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width  / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `perspective(800px) rotateY(${dx * 6}deg) rotateX(${-dy * 6}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});