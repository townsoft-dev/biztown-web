import type { ReactNode } from "react";

/**
 * Bộ biểu tượng nét mảnh của trang Balheh (HUONG-DAN-WEBSITE.md mục 3: một bộ duy nhất, kiểu
 * Lucide). Vẽ tay bằng SVG để không thêm thư viện; nét 1.75, góc bo, ăn theo currentColor.
 */
export type LineIconName =
  | "board"
  | "chat"
  | "doc"
  | "calendar"
  | "video"
  | "crown"
  | "shield"
  | "user"
  | "eye"
  | "globe"
  | "phone"
  | "monitor"
  | "check"
  | "building"
  | "mail"
  | "call";

const PATHS: Record<LineIconName, ReactNode> = {
  board: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 7v7M12 7v4M16 7v9" />
    </>
  ),
  chat: <path d="M21 14a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z" />,
  doc: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  video: (
    <>
      <rect x="2" y="6" width="14" height="12" rx="2" />
      <path d="m16 10 6-3v10l-6-3" />
    </>
  ),
  crown: <path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5z" />,
  shield: <path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z" />,
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
    </>
  ),
  phone: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="2.5" />
      <path d="M11 18h2" />
    </>
  ),
  monitor: (
    <>
      <rect x="2" y="4" width="20" height="13" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  building: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M9 21v-4h6v4M9 7h1M14 7h1M9 11h1M14 11h1" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  call: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  ),
};

export function LineIcon({
  name,
  size = 24,
  className,
}: {
  name: LineIconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {PATHS[name]}
    </svg>
  );
}

/** Ô vuông bo góc chứa biểu tượng trắng (hoạ tiết lấy từ logo Balheh). */
export function IconTile({
  name,
  tone = "blue",
  size = 48,
  className,
}: {
  name: LineIconName;
  tone?: "blue" | "purple" | "dark";
  size?: number;
  className?: string;
}) {
  const bg =
    tone === "purple"
      ? "bg-[#7b4dff]"
      : tone === "dark"
        ? "bg-[#23305e] dark:bg-white/12"
        : "bg-[linear-gradient(135deg,#1e90ff,#0a6cff)]";
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-[28%] text-white ${bg} ${className ?? ""}`}
      style={{ width: size, height: size }}
    >
      <LineIcon name={name} size={Math.round(size * 0.5)} />
    </span>
  );
}

/** Thứ tự biểu tượng của năm công cụ: Giao việc, Chat, Tài liệu, Lịch, Họp video. */
export const TOOL_ICONS: LineIconName[] = ["board", "chat", "doc", "calendar", "video"];
/** Thứ tự biểu tượng của bốn vai trò: Chủ dự án, Quản lý, Thành viên, Khách. */
export const ROLE_ICONS: LineIconName[] = ["crown", "shield", "user", "eye"];
