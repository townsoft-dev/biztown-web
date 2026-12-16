/**
 * Pháo giấy cho pop-up tải app: hai luồng bắn từ hai góc dưới của `from` toả lên rồi rơi,
 * khoảng 1,6 giây, vẽ trên `canvas` phủ cả màn hình. Tự viết (~80 dòng) để khỏi thêm thư viện.
 * Trả về hàm dừng sớm (khi đóng pop-up).
 */

/** Màu theo Figma "NhàLo · Pop-up tải app": cam, vàng, navy, xanh lá, san hô, xanh dương. */
const COLORS = ["#ef9f27", "#ffd34d", "#23305e", "#2fb36a", "#ff6b5b", "#3d6fe0", "#ffd696"];
const PER_SIDE = 70;
const DURATION = 1600;
const FADE = 400;

type Piece = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  angle: number;
  spin: number;
  tilt: number;
  color: string;
  round: boolean;
};

export function burstConfetti(canvas: HTMLCanvasElement, from: DOMRect): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.scale(dpr, dpr);

  // Màn nhỏ: ít mảnh hơn, bắn yếu hơn cho vừa khung.
  const scale = Math.min(1, width / 900) * 0.45 + 0.55;
  const pieces: Piece[] = [];
  for (const side of [-1, 1]) {
    const ox = side < 0 ? from.left + 24 : from.right - 24;
    const oy = from.bottom - 40;
    for (let i = 0; i < Math.round(PER_SIDE * scale); i++) {
      // Hướng lên, nghiêng ra ngoài: 55°–105° tính từ phương ngang phía ngoài.
      const angle = ((55 + Math.random() * 50) * Math.PI) / 180;
      const speed = (9 + Math.random() * 9) * scale;
      const size = 6 + Math.random() * 6;
      pieces.push({
        x: ox,
        y: oy,
        vx: Math.cos(angle) * speed * side,
        vy: -Math.sin(angle) * speed,
        w: size,
        h: size * (0.4 + Math.random() * 0.5),
        angle: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.3,
        tilt: Math.random() * Math.PI,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        round: Math.random() < 0.3,
      });
    }
  }

  let frame = 0;
  const start = performance.now();
  let last = start;
  const tick = (now: number) => {
    const t = now - start;
    const step = Math.min((now - last) / 16.7, 3);
    last = now;
    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = t > DURATION - FADE ? Math.max(0, (DURATION - t) / FADE) : 1;
    for (const p of pieces) {
      p.vx *= 0.985 ** step;
      p.vy = p.vy * 0.985 ** step + 0.32 * step;
      p.x += p.vx * step;
      p.y += p.vy * step;
      p.angle += p.spin * step;
      p.tilt += 0.12 * step;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.h * 0.6, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Lật mảnh giấy theo `tilt` cho có cảm giác xoay trong không khí.
        ctx.fillRect(-p.w / 2, (-p.h / 2) * Math.cos(p.tilt), p.w, p.h * Math.cos(p.tilt));
      }
      ctx.restore();
    }
    if (t < DURATION) frame = requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, width, height);
  };
  frame = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(frame);
    ctx.clearRect(0, 0, width, height);
  };
}
