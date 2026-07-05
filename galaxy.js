/* ===================================================================
   1. Spiral galaxy background (canvas, not a video file — see README)
=================================================================== */
const canvas = document.getElementById("galaxy");
const ctx = canvas.getContext("2d");

let width, height, centerX, centerY;
let stars = [];
let bgStars = [];

const ARM_COUNT = 4;
const STAR_COUNT = 2600;
const BG_STAR_COUNT = 350;

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  centerX = width / 2;
  centerY = height / 2;
}
window.addEventListener("resize", resize);
resize();

function buildGalaxy() {
  stars = [];
  const maxRadius = Math.hypot(width, height) * 0.55;
  for (let i = 0; i < STAR_COUNT; i++) {
    const arm = i % ARM_COUNT;
    const t = Math.random();
    const radius = t * maxRadius;
    const armAngle = (arm / ARM_COUNT) * Math.PI * 2;
    const spiralAngle = armAngle + t * 4.2;
    const spread = (Math.random() - 0.5) * (0.35 + t * 0.5);
    stars.push({
      radius,
      baseAngle: spiralAngle + spread,
      size: Math.random() * 1.6 + 0.3,
      twinkle: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.01 + Math.random() * 0.02,
      hue: t < 0.15 ? "core" : Math.random() > 0.65 ? "violet" : "cyan",
      pushX: 0,
      pushY: 0
    });
  }
  bgStars = [];
  for (let i = 0; i < BG_STAR_COUNT; i++) {
    bgStars.push({ x: Math.random() * width, y: Math.random() * height, size: Math.random() * 1.2 + 0.2, twinkle: Math.random() * Math.PI * 2 });
  }
}
buildGalaxy();
window.addEventListener("resize", buildGalaxy);

const mouse = { x: -9999, y: -9999, active: false };

function colorFor(star, alpha) {
  if (star.hue === "core") return `rgba(255, 244, 214, ${alpha})`;
  if (star.hue === "violet") return `rgba(167, 139, 250, ${alpha})`;
  return `rgba(103, 232, 249, ${alpha})`;
}

let rotation = 0;

function drawGalaxy() {
  ctx.clearRect(0, 0, width, height);

  const grad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, Math.hypot(width, height) * 0.6);
  grad.addColorStop(0, "#141d34");
  grad.addColorStop(0.5, "#0c1224");
  grad.addColorStop(1, "#05070f");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  bgStars.forEach((s) => {
    s.twinkle += 0.01;
    const a = 0.35 + Math.sin(s.twinkle) * 0.25;
    ctx.fillStyle = `rgba(226, 232, 240, ${Math.max(a, 0.08)})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();
  });

  const coreGlow = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 140);
  coreGlow.addColorStop(0, "rgba(255, 244, 214, 0.55)");
  coreGlow.addColorStop(0.4, "rgba(139, 92, 246, 0.18)");
  coreGlow.addColorStop(1, "rgba(139, 92, 246, 0)");
  ctx.fillStyle = coreGlow;
  ctx.beginPath();
  ctx.arc(centerX, centerY, 140, 0, Math.PI * 2);
  ctx.fill();

  rotation += 0.0006;

  stars.forEach((star) => {
    const angle = star.baseAngle + rotation;
    let x = centerX + Math.cos(angle) * star.radius;
    let y = centerY + Math.sin(angle) * star.radius * 0.55;

    if (mouse.active) {
      const dx = x - mouse.x;
      const dy = y - mouse.y;
      const dist = Math.hypot(dx, dy);
      const radius = 140;
      if (dist < radius) {
        const force = (1 - dist / radius) * 26;
        star.pushX += (dx / (dist || 1)) * force - star.pushX * 0.15;
        star.pushY += (dy / (dist || 1)) * force - star.pushY * 0.15;
      }
    }
    star.pushX *= 0.9;
    star.pushY *= 0.9;
    x += star.pushX;
    y += star.pushY;

    star.twinkle += star.twinkleSpeed;
    const alpha = 0.5 + Math.sin(star.twinkle) * 0.4;
    ctx.fillStyle = colorFor(star, Math.max(alpha, 0.15));
    ctx.beginPath();
    ctx.arc(x, y, star.size, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(drawGalaxy);
}
requestAnimationFrame(drawGalaxy);

/* ===================================================================
   2. Cursor glow (real system cursor stays visible)
=================================================================== */
const cursorGlow = document.getElementById("cursorGlow");
window.addEventListener("pointermove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  mouse.active = true;
  if (cursorGlow) {
    cursorGlow.style.transform = `translate(${e.clientX - 130}px, ${e.clientY - 130}px)`;
    cursorGlow.style.opacity = "1";
  }
});
window.addEventListener("pointerleave", () => {
  mouse.active = false;
  if (cursorGlow) cursorGlow.style.opacity = "0";
});
