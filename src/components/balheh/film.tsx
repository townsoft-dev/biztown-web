"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

import { siteConfig } from "@/config/site";
import type { BalhehContent } from "@/content/balheh-types";
import { BALHEH_SECTIONS } from "@/i18n/config";
import { cn } from "@/lib/utils";

/**
 * "Phim" đầu trang Balheh (tham khảo unistay.vn, chatnow.vn): khối cao ~5 màn hình, bên trong là
 * một màn ghim (sticky). Cuộn tới đâu thì chương đổi tới đó: chương 0 là đầu trang (slogan, nút),
 * bốn chương sau là một ngày làm việc (09:00 giao việc, 10:30 họp, 14:00 tài liệu, 17:00 tiến độ).
 * Bên phải là đám hạt sáng vẽ trên canvas, tự xếp thành hình của từng chương; đồng hồ chạy theo
 * cuộn; hai thẻ kính đổi theo chương; dưới cùng là thanh chương (bấm để nhảy tới chương).
 * Luôn nền tối, không theo nút sáng/tối. "Giảm chuyển động": hạt đứng yên ở hình, chữ đổi không
 * trượt. Không có JS: chỉ thấy chương 0 (slogan + nút), canvas trống.
 */

const CHAPTERS = 5;
/** Phần cuộn của mỗi chương, tính theo chiều cao màn hình. */
const STEP_SVH = 76;

export function BalhehFilm({
  hero,
  film,
}: {
  hero: BalhehContent["hero"];
  film: BalhehContent["film"];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = sectionRef.current;
      if (!el) return;
      const span = el.offsetHeight - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / span)) : 0;
      setProgress((old) => (Math.abs(old - p) > 0.001 ? p : old));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const chapter = Math.min(CHAPTERS - 1, Math.floor(progress * CHAPTERS));

  const goTo = useCallback((index: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: top + span * ((index + 0.5) / CHAPTERS),
      behavior: reduce ? "auto" : "smooth",
    });
  }, []);

  // Đồng hồ: 08:00 → 17:30 theo tiến độ cuộn.
  const minutes = Math.round(480 + progress * 570);
  const clock = `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

  const labels = [film.label, ...film.chapters.map((c) => c.label)];
  const chips = [film.chips, ...film.chapters.map((c) => c.chips)];
  const shapeAlts = [film.shapeAlt, ...film.chapters.map((c) => c.shapeAlt)];

  return (
    <section
      ref={sectionRef}
      id={BALHEH_SECTIONS.top}
      className="relative"
      style={{ height: `calc(100svh + ${(CHAPTERS - 1) * STEP_SVH + 40}svh)` }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden rounded-b-[48px] bg-[#0b0d12] bg-[image:radial-gradient(760px_520px_at_74%_50%,rgba(10,108,255,0.14),transparent_70%),radial-gradient(520px_380px_at_92%_88%,rgba(123,77,255,0.12),transparent_70%)] text-[#f4f6fb] max-md:rounded-b-[32px]">
        <div className="bt-wrap flex h-full items-center gap-10 pt-[76px] pb-[84px] max-lg:flex-col max-lg:justify-center max-lg:gap-2 max-lg:pb-[72px]">
          {/* Chữ: năm khung chồng lên nhau, chỉ khung của chương hiện tại hiện. */}
          <div className="relative h-[540px] min-w-0 flex-[1_1_500px] max-lg:h-[340px] max-lg:w-full max-lg:flex-none">
            <Frame active={chapter === 0} index={0} current={chapter}>
              <span className="font-mono text-[14px] text-[#6db6ff] max-sm:text-[12px]">
                {film.eyebrow}
              </span>
              <h1 className="text-[88px] leading-[1.02] font-medium tracking-[-0.04em] max-[1200px]:text-[72px] max-lg:text-[52px] max-sm:text-[44px]">
                {hero.title.lead}
                <br />
                <span className="bg-[linear-gradient(90deg,#4aa3ff,#a98bff)] bg-clip-text text-transparent">
                  {hero.title.kw}
                </span>
                {hero.title.tail}
              </h1>
              <p className="max-w-[500px] text-[19px] leading-[1.6] font-light text-[#b4bacb] max-sm:text-[16px]">
                {hero.lead}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={siteConfig.balhehAppUrl}
                  target="_blank"
                  rel="noopener"
                  className="bt-btn bt-btn-primary bh-neon"
                >
                  {hero.cta}
                </a>
                <a
                  href={`#${BALHEH_SECTIONS.contact}`}
                  className="bt-btn border border-white/25 text-white hover:bg-white/10"
                >
                  {hero.consult}
                </a>
              </div>
              <p className="text-[14px] text-[#8c93a8] max-sm:hidden">{hero.note.join(" · ")}</p>
            </Frame>

            {film.chapters.map((c, i) => (
              <Frame key={c.label} active={chapter === i + 1} index={i + 1} current={chapter}>
                <span
                  className={cn(
                    "font-mono text-[14px] max-sm:text-[12px]",
                    i % 2 ? "text-[#a98bff]" : "text-[#6db6ff]",
                  )}
                >
                  {c.eyebrow}
                </span>
                <h2 className="text-[64px] leading-[1.04] font-medium tracking-[-0.04em] whitespace-pre-line max-[1200px]:text-[54px] max-lg:text-[40px] max-sm:text-[34px]">
                  {c.title}
                </h2>
                <p className="max-w-[500px] text-[19px] leading-[1.6] font-light text-[#b4bacb] max-sm:text-[15px]">
                  {c.desc}
                </p>
                <ul className="flex w-full max-w-[460px] flex-col gap-2 max-sm:hidden">
                  {c.log.map((l) => (
                    <li
                      key={l.time}
                      className={cn(
                        "flex items-baseline gap-3.5 rounded-[14px] border border-white/8 bg-[#1c1c1c]/70 px-4 py-3 text-[15px] leading-[1.5] text-[#e3e6ee]",
                        i % 2 ? "border-l-[#a98bff]" : "border-l-[#6db6ff]",
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono text-[13px]",
                          i % 2 ? "text-[#a98bff]" : "text-[#6db6ff]",
                        )}
                      >
                        {l.time}
                      </span>
                      {l.text}
                    </li>
                  ))}
                </ul>
              </Frame>
            ))}
          </div>

          {/* Hạt sáng + đồng hồ + thẻ kính. */}
          <div className="relative flex min-w-0 flex-[1_1_600px] justify-center max-lg:w-[min(78vw,360px)] max-lg:flex-none">
            <div
              aria-hidden="true"
              className="absolute top-[-6px] left-0 z-[2] flex flex-col gap-1 max-lg:hidden"
            >
              <span className="flex items-center gap-2 font-mono text-[12px] text-[#8c93a8]">
                <span className="size-[7px] rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80]" />
                {film.clockLabel}
              </span>
              <span className="font-mono text-[60px] leading-none font-medium tracking-[-0.03em] text-white/90 tabular-nums">
                {clock}
              </span>
            </div>
            <Particles shape={chapter} label={shapeAlts[chapter] ?? ""} />
            {chips.map((pair, i) =>
              pair.map((chip, side) => (
                <div
                  key={`${i}-${side}`}
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute z-[2] flex items-center gap-3 rounded-2xl border border-white/12 bg-[#16181e]/80 px-4 py-3 shadow-[0_20px_40px_rgba(0,0,0,0.35)] backdrop-blur-[12px] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none max-lg:px-3 max-lg:py-2",
                    side === 0
                      ? "top-[24%] -left-2 max-lg:top-[4%]"
                      : "-right-2 bottom-[14%] max-lg:bottom-[4%]",
                    i === chapter ? "opacity-100" : "translate-y-3.5 scale-[0.96] opacity-0",
                  )}
                >
                  <span
                    className={cn(
                      "size-[34px] shrink-0 rounded-[10px] max-lg:size-7",
                      side === 0
                        ? "bg-[#0a6cff] shadow-[0_0_18px_#0a6cff]"
                        : "bg-[#7b4dff] shadow-[0_0_18px_#7b4dff]",
                    )}
                  />
                  <span className="flex flex-col gap-0.5">
                    <b className="text-[14px] font-semibold max-lg:text-[12px]">{chip.title}</b>
                    <span className="text-[12.5px] text-[#9aa1b5] max-lg:text-[11px]">
                      {chip.sub}
                    </span>
                  </span>
                </div>
              )),
            )}
          </div>
        </div>

        {/* Thanh chương: bấm để nhảy tới chương. */}
        <div className="absolute inset-x-0 bottom-7 max-sm:bottom-5">
          <div className="bt-wrap grid grid-cols-5 gap-4 max-sm:gap-2">
            {labels.map((label, i) => {
              const fill = Math.min(1, Math.max(0, progress * CHAPTERS - i));
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={i === chapter ? "step" : undefined}
                  className="flex min-h-11 flex-col justify-end gap-2.5 text-left"
                >
                  <span
                    className={cn(
                      "truncate font-mono text-[12px] max-sm:text-[10px]",
                      i <= chapter ? "text-[#e3e6ee]" : "text-[#8c93a8]",
                    )}
                  >
                    {label}
                  </span>
                  <span className="block h-0.5 w-full rounded-full bg-white/10">
                    <span
                      className="block h-0.5 rounded-full bg-[linear-gradient(90deg,#0a6cff,#7b4dff)]"
                      style={{ width: `${fill * 100}%` }}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Một khung chữ của phim; khung không phải chương hiện tại thì mờ đi và bị ẩn khỏi trình đọc màn hình. */
function Frame({
  active,
  index,
  current,
  children,
}: {
  active: boolean;
  index: number;
  current: number;
  children: ReactNode;
}) {
  return (
    <div
      aria-hidden={active ? undefined : true}
      inert={!active}
      className={cn(
        "absolute inset-0 flex flex-col items-start justify-center gap-[22px] transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none max-lg:gap-3.5",
        active
          ? "opacity-100"
          : index < current
            ? "-translate-y-10 opacity-0"
            : "translate-y-10 opacity-0",
      )}
    >
      {children}
    </div>
  );
}

/* ---------------- Hạt sáng ---------------- */

type Shape = (x: number, y: number) => boolean;

const band = (v: number, c: number, w: number) => Math.abs(v - c) < w;
const inRect = (x: number, y: number, a: number, b: number, c: number, d: number) =>
  x > a && x < c && y > b && y < d;
const rectBand = (x: number, y: number, a: number, b: number, c: number, d: number, w: number) =>
  inRect(x, y, a - w, b - w, c + w, d + w) && !inRect(x, y, a + w, b + w, c - w, d - w);
const seg = (x: number, y: number, ax: number, ay: number, bx: number, by: number, w: number) => {
  const dx = bx - ax;
  const dy = by - ay;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - ax - t * dx, y - ay - t * dy) < w;
};
const ring = (x: number, y: number, cx: number, cy: number, r: number, w: number) =>
  band(Math.hypot(x - cx, y - cy), r, w);
const disc = (x: number, y: number, cx: number, cy: number, r: number) =>
  Math.hypot(x - cx, y - cy) < r;

/** Năm hình, toạ độ 0..1: ô "chạm", bảng ba cột, bong bóng chat, trang tài liệu, biểu đồ. */
const SHAPES: Shape[] = [
  (x, y) =>
    rectBand(x, y, 0.37, 0.37, 0.63, 0.63, 0.018) ||
    seg(x, y, 0.43, 0.5, 0.48, 0.56, 0.022) ||
    seg(x, y, 0.48, 0.56, 0.58, 0.44, 0.022) ||
    ring(x, y, 0.5, 0.5, 0.3, 0.006) ||
    (ring(x, y, 0.5, 0.5, 0.42, 0.005) && Math.sin(Math.atan2(y - 0.5, x - 0.5) * 18) > 0),
  (x, y) =>
    rectBand(x, y, 0.12, 0.2, 0.34, 0.8, 0.012) ||
    rectBand(x, y, 0.39, 0.2, 0.61, 0.8, 0.012) ||
    rectBand(x, y, 0.66, 0.2, 0.88, 0.8, 0.012) ||
    inRect(x, y, 0.15, 0.27, 0.31, 0.37) ||
    inRect(x, y, 0.15, 0.41, 0.31, 0.51) ||
    inRect(x, y, 0.42, 0.27, 0.58, 0.37) ||
    inRect(x, y, 0.69, 0.27, 0.85, 0.37) ||
    inRect(x, y, 0.69, 0.41, 0.85, 0.51) ||
    inRect(x, y, 0.69, 0.55, 0.85, 0.65),
  (x, y) =>
    rectBand(x, y, 0.14, 0.2, 0.86, 0.66, 0.016) ||
    seg(x, y, 0.3, 0.66, 0.24, 0.8, 0.016) ||
    seg(x, y, 0.24, 0.8, 0.42, 0.66, 0.016) ||
    disc(x, y, 0.36, 0.43, 0.045) ||
    disc(x, y, 0.5, 0.43, 0.045) ||
    disc(x, y, 0.64, 0.43, 0.045),
  (x, y) =>
    rectBand(x, y, 0.26, 0.12, 0.74, 0.88, 0.012) ||
    [0.3, 0.38, 0.46].some((v) => band(y, v, 0.012) && x > 0.33 && x < 0.67) ||
    (band(y, 0.54, 0.012) && x > 0.33 && x < 0.52) ||
    [0.66, 0.74].some((v) => band(y, v, 0.012) && x > 0.33 && x < 0.62),
  (x, y) =>
    seg(x, y, 0.14, 0.84, 0.88, 0.84, 0.008) ||
    seg(x, y, 0.14, 0.16, 0.14, 0.84, 0.008) ||
    (
      [
        [0.22, 0.6],
        [0.36, 0.45],
        [0.5, 0.52],
        [0.64, 0.32],
        [0.78, 0.22],
      ] as const
    ).some(([bx, top]) => inRect(x, y, bx - 0.045, top, bx + 0.045, 0.82)) ||
    seg(x, y, 0.22, 0.52, 0.36, 0.38, 0.008) ||
    seg(x, y, 0.36, 0.38, 0.5, 0.44, 0.008) ||
    seg(x, y, 0.5, 0.44, 0.64, 0.24, 0.008) ||
    seg(x, y, 0.64, 0.24, 0.78, 0.14, 0.008),
];

/**
 * Ba khối mini lấy từ logo Balheh: khối xanh có mũi tên ↗, khối tím có chấm tròn, khối có dấu
 * tích (logo dùng nền đen, ở đây đổi sang trắng để nổi trên nền tối). Tỉ lệ xuất hiện 5 : 3 : 2.
 */
const TILE_KINDS = [0, 0, 0, 0, 0, 1, 1, 1, 2, 2] as const;

/** Vẽ sẵn mỗi loại khối (kèm quầng sáng) một lần lên canvas phụ, khi vẽ chỉ việc dán. */
function makeSprites(): HTMLCanvasElement[] {
  const S = 64; // ô sprite
  const T = 36; // cạnh khối
  const o = (S - T) / 2;
  return [0, 1, 2].map((kind) => {
    const c = document.createElement("canvas");
    c.width = c.height = S;
    const g = c.getContext("2d");
    if (!g) return c;
    const glow = kind === 0 ? "#1e90ff" : kind === 1 ? "#7b4dff" : "#a9d3ff";
    g.shadowColor = glow;
    g.shadowBlur = 12;
    if (kind === 0) {
      const grad = g.createLinearGradient(o, o, o + T, o + T);
      grad.addColorStop(0, "#1e90ff");
      grad.addColorStop(1, "#0a6cff");
      g.fillStyle = grad;
    } else {
      g.fillStyle = kind === 1 ? "#7b4dff" : "#f4f6fb";
    }
    g.beginPath();
    g.roundRect(o, o, T, T, 8);
    g.fill();
    g.shadowBlur = 0;
    g.lineCap = "round";
    g.lineJoin = "round";
    if (kind === 0) {
      // Mũi tên ↗ trắng.
      g.strokeStyle = "#ffffff";
      g.lineWidth = 4.5;
      g.beginPath();
      g.moveTo(o + 11, o + T - 11);
      g.lineTo(o + T - 11, o + 11);
      g.moveTo(o + 15, o + 11);
      g.lineTo(o + T - 11, o + 11);
      g.lineTo(o + T - 11, o + 21);
      g.stroke();
    } else if (kind === 1) {
      // Chấm tròn trắng.
      g.fillStyle = "#ffffff";
      g.beginPath();
      g.arc(S / 2, S / 2, 7.5, 0, Math.PI * 2);
      g.fill();
    } else {
      // Dấu tích xanh.
      g.strokeStyle = "#0a6cff";
      g.lineWidth = 4.5;
      g.beginPath();
      g.moveTo(o + 10, o + 19);
      g.lineTo(o + 16, o + 25);
      g.lineTo(o + T - 9, o + 12);
      g.stroke();
    }
    return c;
  });
}

/** Số ngẫu nhiên có hạt giống (để hình giống nhau mỗi lần tải). */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  /** Loại khối: 0 xanh ↗, 1 tím ●, 2 trắng ✓. */
  k: number;
  s: number;
  ph: number;
  /** Góc nghiêng riêng khi đứng yên (rad). */
  a: number;
};

function sampleShape(index: number, count: number): [number, number][] {
  const f = SHAPES[index]!;
  const r = rng(97 + index * 13);
  const pts: [number, number][] = [];
  for (let tries = 0; pts.length < count && tries < 400000; tries++) {
    const x = r();
    const y = r();
    if (f(x, y)) pts.push([x, y]);
  }
  while (pts.length < count) pts.push(pts[pts.length % Math.max(1, pts.length)] ?? [0.5, 0.5]);
  // Xáo thứ tự để hạt bay chéo nhau khi đổi hình.
  for (let k = pts.length - 1; k > 0; k--) {
    const j = Math.floor(r() * (k + 1));
    [pts[k], pts[j]] = [pts[j]!, pts[k]!];
  }
  return pts;
}

/** Bộ máy hạt sáng: giữ trạng thái và vòng vẽ ngoài React, component chỉ tạo và điều khiển. */
class ParticleEngine {
  private parts: Particle[];
  private stars: { x: number; y: number; v: number; s: number }[];
  private targets: ([number, number][] | undefined)[] = [];
  private shape = -1;
  private mouse: { x: number; y: number } | null = null;
  private raf = 0;
  private reduce: boolean;
  private visible = true;
  private readonly count: number;
  private readonly sprites: HTMLCanvasElement[];

  constructor(
    private readonly canvas: HTMLCanvasElement,
    small: boolean,
    reduce: boolean,
  ) {
    this.count = small ? 640 : 1150;
    this.sprites = makeSprites();
    canvas.width = canvas.height = small ? 900 : 1400;
    this.reduce = reduce;
    const r = rng(7);
    this.parts = Array.from({ length: this.count }, (_, k) => ({
      x: r(),
      y: r(),
      vx: 0,
      vy: 0,
      tx: 0.5,
      ty: 0.5,
      k: TILE_KINDS[k % TILE_KINDS.length]!,
      s: 0.75 + r() * 0.5,
      ph: r() * 6.28,
      a: (r() - 0.5) * 0.3,
    }));
    this.stars = Array.from({ length: 140 }, () => ({
      x: r(),
      y: r(),
      v: 0.0004 + r() * 0.0012,
      s: 0.5 + r(),
    }));
  }

  setShape(shape: number) {
    if (shape === this.shape) return;
    const first = this.shape === -1;
    this.shape = shape;
    const t = (this.targets[shape] ??= sampleShape(shape, this.count));
    this.parts.forEach((p, k) => {
      const [tx, ty] = t[k]!;
      p.tx = tx;
      p.ty = ty;
      if (!first) {
        // Bung ra trước khi bay về hình mới.
        const a = Math.random() * 6.28;
        const sp = 0.006 + Math.random() * 0.018;
        p.vx += Math.cos(a) * sp;
        p.vy += Math.sin(a) * sp;
      }
    });
    this.run();
  }

  setMouse(mouse: { x: number; y: number } | null) {
    this.mouse = mouse;
  }

  setReduce(reduce: boolean) {
    this.reduce = reduce;
    this.run();
  }

  setVisible(visible: boolean) {
    this.visible = visible;
    this.run();
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private run() {
    if (this.reduce || !this.visible) {
      this.stop();
      if (this.reduce) {
        for (const p of this.parts) {
          p.x = p.tx;
          p.y = p.ty;
          p.vx = 0;
          p.vy = 0;
        }
        this.draw(0);
      }
      return;
    }
    if (!this.raf) this.raf = requestAnimationFrame(this.loop);
  }

  private loop = (now: number) => {
    const m = this.mouse;
    for (const p of this.parts) {
      p.vx = (p.vx + (p.tx - p.x) * 0.014) * 0.86;
      p.vy = (p.vy + (p.ty - p.y) * 0.014) * 0.86;
      if (m) {
        const dx = p.x - m.x;
        const dy = p.y - m.y;
        const d = Math.hypot(dx, dy);
        if (d < 0.11 && d > 0) {
          const f = ((0.11 - d) * 0.03) / d;
          p.vx += dx * f;
          p.vy += dy * f;
        }
      }
      p.x += p.vx;
      p.y += p.vy;
    }
    for (const st of this.stars) {
      st.y -= st.v;
      if (st.y < 0) st.y = 1;
    }
    this.draw(now / 1000);
    this.raf = requestAnimationFrame(this.loop);
  };

  private draw(t: number) {
    const g = this.canvas.getContext("2d");
    if (!g) return;
    const W = this.canvas.width;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, W, W);
    g.globalAlpha = 0.22;
    g.fillStyle = "#6db6ff";
    for (const st of this.stars) g.fillRect(st.x * W, st.y * W, 2 * st.s, 2 * st.s);
    // Cạnh khối ~1,2% bề rộng canvas; sprite có thêm lề cho quầng sáng.
    const base = W * 0.0122 * (64 / 36);
    for (const p of this.parts) {
      const x = p.x * W + Math.sin(t * 1.3 + p.ph) * 1.4;
      const y = p.y * W + Math.cos(t * 1.1 + p.ph) * 1.4;
      // Bay nhanh thì xoay lộn, đứng yên thì về góc nghiêng riêng.
      const ang = p.a + (p.vx - p.vy) * 40;
      const d = base * p.s;
      const cos = Math.cos(ang);
      const sin = Math.sin(ang);
      g.globalAlpha = 0.86 + 0.14 * Math.sin(t * 2 + p.ph);
      g.setTransform(cos, sin, -sin, cos, x, y);
      g.drawImage(this.sprites[p.k]!, -d / 2, -d / 2, d, d);
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = 1;
  }
}

function Particles({ shape, label }: { shape: number; label: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<ParticleEngine | null>(null);

  // Tạo bộ máy một lần; theo dõi "giảm chuyển động" và việc phim còn trong màn hình.
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const engine = new ParticleEngine(
      cv,
      window.matchMedia("(max-width: 1023px)").matches,
      mq.matches,
    );
    engineRef.current = engine;
    const onMq = () => engine.setReduce(mq.matches);
    mq.addEventListener("change", onMq);
    const io = new IntersectionObserver(([entry]) => {
      if (entry) engine.setVisible(entry.isIntersecting);
    });
    io.observe(cv);
    return () => {
      mq.removeEventListener("change", onMq);
      io.disconnect();
      engine.stop();
      engineRef.current = null;
    };
  }, []);

  // Đổi hình khi đổi chương.
  useEffect(() => {
    engineRef.current?.setShape(shape);
  }, [shape]);

  const onMove = (event: PointerEvent<HTMLCanvasElement>) => {
    const b = event.currentTarget.getBoundingClientRect();
    engineRef.current?.setMouse({
      x: (event.clientX - b.left) / b.width,
      y: (event.clientY - b.top) / b.height,
    });
  };

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={label}
      onPointerMove={onMove}
      onPointerLeave={() => engineRef.current?.setMouse(null)}
      className="aspect-square w-[640px] max-w-full touch-pan-y"
    />
  );
}
