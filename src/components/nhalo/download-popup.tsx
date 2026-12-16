"use client";

import { useCallback, useEffect, useRef } from "react";

import type { NhaloContent } from "@/content/nhalo-types";

import { burstConfetti } from "./confetti";
import { MascotArt, StoreBadges } from "./parts";
import { useNhaloLinks } from "./use-link-code";

/** localStorage: ngày (giờ máy người xem) đã chọn "Không hiện lại hôm nay" hoặc đã bấm tải. */
const HIDE_KEY = "nl-popup-hidden-on";
/** Trễ một chút cho trang hiện xong rồi mới mở pop-up. */
const OPEN_DELAY = 800;

function today() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function hiddenToday() {
  try {
    return localStorage.getItem(HIDE_KEY) === today();
  } catch {
    return false;
  }
}

function hideForToday() {
  try {
    localStorage.setItem(HIDE_KEY, today());
  } catch {
    // Trình duyệt chặn localStorage (chế độ riêng tư): chỉ đóng lần này.
  }
}

/** Sự kiện GA4 riêng của pop-up (lượt bấm store vẫn ghi `tai_click` như các nút khác). */
function track(event: string, params: Record<string, string> = {}) {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.("event", event, { ...params, transport_type: "beacon" });
}

/**
 * Pop-up mời tải app khi vào /nhalo/ (Figma "NhàLo · Pop-up tải app", HP-1612-1): mascot,
 * câu miễn phí, Google Play trên App Store, pháo giấy lúc mở.
 *
 * - Đóng / bấm ra ngoài / Esc: tắt lần này, lần vào sau hiện lại.
 * - "Không hiện lại hôm nay" hoặc đã bấm tải: ẩn tới hết ngày.
 * - Máy bật "giảm chuyển động": không bắn pháo, không nảy.
 *
 * Dùng <dialog> gốc (showModal): khoá cuộn nền, giữ focus trong hộp, Esc tự đóng.
 */
export function NhaloDownloadPopup({ content }: { content: NhaloContent["popup"] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stopConfetti = useRef<() => void>(() => {});
  const closedBy = useRef<string>("close");
  const links = useNhaloLinks();

  useEffect(() => {
    if (hiddenToday()) return;
    const timer = window.setTimeout(() => {
      const dialog = dialogRef.current;
      if (!dialog || dialog.open || hiddenToday()) return;
      dialog.showModal();
      track("nhalo_popup_view");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduce && canvasRef.current && cardRef.current) {
        // Chờ khung hình sau để hộp đã có kích thước thật.
        requestAnimationFrame(() => {
          if (canvasRef.current && cardRef.current) {
            stopConfetti.current = burstConfetti(
              canvasRef.current,
              cardRef.current.getBoundingClientRect(),
            );
          }
        });
      }
    }, OPEN_DELAY);
    return () => window.clearTimeout(timer);
  }, []);

  const close = useCallback((action: "close" | "today" | "download") => {
    closedBy.current = action;
    if (action !== "close") hideForToday();
    dialogRef.current?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={content.label}
      className="nl-popup fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-y-auto bg-transparent p-0"
      onClose={() => {
        stopConfetti.current();
        track("nhalo_popup_close", { action: closedBy.current });
        closedBy.current = "close";
      }}
      onClick={(event) => {
        // Bấm vào vùng tối ngoài hộp = Đóng.
        if (!cardRef.current?.contains(event.target as Node)) close("close");
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 h-full w-full"
      />
      <div className="flex min-h-full items-center justify-center px-5 pt-[104px] pb-8">
        <div
          ref={cardRef}
          // Focus vào hộp (không vào nút) để khỏi hiện viền focus lúc mở; Tab vẫn đi tiếp được.
          tabIndex={-1}
          autoFocus
          className="nl-popup-card relative outline-none w-full max-w-[420px] rounded-[28px] text-center shadow-[0_24px_64px_rgba(5,10,30,0.28)]"
          style={{
            background:
              "linear-gradient(180deg, var(--card-warm) 0%, transparent 62%), var(--card)",
          }}
        >
          {/* Mascot nhô lên khỏi mép trên, có quầng sáng phía sau. */}
          <div aria-hidden="true" className="relative h-[108px]">
            <div className="absolute top-[-90px] left-1/2 h-[220px] w-[220px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,214,140,0.55),transparent)]" />
            <MascotArt
              name="bang-mien-phi"
              eager
              className="nl-popup-mascot absolute top-[-82px] left-1/2 w-[158px] -translate-x-1/2"
            />
          </div>

          <div className="flex flex-col items-center gap-3.5 px-6 pt-2 pb-6 sm:px-7">
            <p className="flex flex-col gap-1">
              <span className="text-[26px] leading-[1.3] font-bold text-accent-text sm:text-[28px]">
                {content.title}
              </span>
              <span className="text-[16px] leading-[1.3] font-semibold text-ink sm:text-[18px]">
                {content.sub}
              </span>
            </p>
            <p className="flex items-center gap-1.5 text-[16px] font-bold text-accent-text">
              {content.tap}
              <svg aria-hidden="true" viewBox="0 -960 960 960" className="h-5 w-5 fill-current">
                <path d="M440-800v487L216-537l-56 57 320 320 320-320-56-57-224 224v-487h-80Z" />
              </svg>
            </p>
            <StoreBadges
              store={content.store}
              androidFirst
              height={56}
              className="flex-col gap-3"
              links={{
                ios: links.ios,
                android: links.android,
                onClick: (platform) => {
                  links.onClick(platform);
                  track("nhalo_popup_click", { platform });
                  close("download");
                },
              }}
            />
          </div>

          <div className="flex items-center justify-between gap-3 pt-1 pr-4 pb-[18px] pl-6">
            <button
              type="button"
              onClick={() => close("today")}
              className="text-left text-[14px] font-medium text-ink-muted underline underline-offset-2 hover:text-ink"
            >
              {content.dontShowToday}
            </button>
            <button
              type="button"
              onClick={() => close("close")}
              className="shrink-0 rounded-full border border-line-strong px-[22px] py-2.5 text-[14px] font-semibold text-ink transition-colors hover:bg-accent-tint"
            >
              {content.close}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
