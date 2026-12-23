"use client";

import { useEffect, useId, useState, type KeyboardEvent, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Thời gian mỗi giá trị khi tự chuyển. */
const AUTO_MS = 7000;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

export type ValueTab = { title: string; text: string; screen: ReactNode };

/**
 * Danh sách giá trị bên trái, màn hình tương ứng bên phải (tham khảo khối "Ba việc" của
 * unistay.vn). Tự chuyển mục sau AUTO_MS, có vạch tiến độ dưới mục đang mở; dừng khi con trỏ
 * hoặc tiêu điểm bàn phím nằm trong khối, và không tự chuyển nếu người dùng chọn giảm chuyển
 * động. Mũi tên lên/xuống chuyển mục như tablist.
 */
export function ValueTabs({ items }: { items: ValueTab[] }) {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION);
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const auto = !paused && !reduced;
  useEffect(() => {
    if (!auto) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % items.length), AUTO_MS);
    return () => window.clearTimeout(timer);
  }, [auto, active, items.length]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + items.length) % items.length;
    setActive(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <div
      className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <div role="tablist" aria-orientation="vertical" className="flex flex-col gap-3">
        {items.map((item, index) => {
          const on = index === active;
          return (
            <button
              key={item.title}
              id={`${baseId}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={`${baseId}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={onKeyDown}
              className={cn(
                "relative overflow-hidden rounded-[20px] border p-5 text-left transition-[background-color,border-color,box-shadow] duration-300",
                on
                  ? "border-[rgba(10,108,255,0.28)] bg-card shadow-[0_16px_36px_var(--nav-shadow)]"
                  : "border-transparent hover:bg-card/60",
              )}
            >
              <span className="flex items-baseline gap-3">
                <span className="text-[15px] font-semibold text-accent-text tabular-nums">
                  0{index + 1}
                </span>
                <span
                  className={cn(
                    "text-[22px] leading-[1.3] font-semibold tracking-[-0.4px] text-balance max-sm:text-[19px]",
                    on ? "text-ink" : "text-ink-muted",
                  )}
                >
                  {item.title}
                </span>
              </span>
              {/* Đoạn mô tả chỉ mở ở mục đang chọn (grid-rows 0fr → 1fr). */}
              <span
                className={cn(
                  "grid transition-[grid-template-rows] duration-300",
                  on ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <span className="overflow-hidden">
                  <span className="block pt-2 pl-[34px] text-[16px] leading-[1.6] text-pretty text-ink-muted">
                    {item.text}
                  </span>
                </span>
              </span>
              {on && auto && (
                <span
                  key={active}
                  aria-hidden="true"
                  className="bh-value-progress absolute bottom-0 left-0 h-[3px] bg-accent"
                  style={{ animationDuration: `${AUTO_MS}ms` }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="grid min-w-0"
      >
        {/* Màn rộng: cả ba màn hình nằm chồng một ô lưới (giữ chiều cao lớn nhất, không giật khi
            đổi), chỉ màn hình đang chọn hiện. Điện thoại: chỉ giữ màn hình đang chọn để khung
            không hở theo hình cao nhất. */}
        {items.map((item, index) => (
          <div
            key={item.title}
            aria-hidden={index !== active}
            className={cn(
              "col-start-1 row-start-1 self-center transition-[opacity,transform] duration-500",
              index === active
                ? "opacity-100"
                : "pointer-events-none invisible translate-y-3 opacity-0 max-lg:hidden",
            )}
          >
            {item.screen}
          </div>
        ))}
      </div>
    </div>
  );
}
