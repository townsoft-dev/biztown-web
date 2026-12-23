"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Thu nhỏ một màn hình ứng dụng dựng bằng HTML ở khổ gốc `width` cho vừa bề ngang cột, giữ nguyên
 * bố cục. Chiều cao lấy theo nội dung thật (đo lại khi đổi cỡ); trước khi đo xong (HTML dựng sẵn,
 * chưa chạy JS) khung giữ chỗ theo tỉ lệ `width / height` để trang không bị giật.
 * `label` mô tả màn hình cho trình đọc màn hình; phần giao diện mẫu bên trong bị ẩn khỏi nó.
 */
export function ScaledFrame({
  width,
  height,
  label,
  children,
  className,
}: {
  width: number;
  /** Chiều cao dự kiến ở khổ gốc, chỉ dùng để giữ chỗ trước khi đo. */
  height: number;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ scale: 1, height: 0 });

  useLayoutEffect(() => {
    const box = boxRef.current;
    const inner = innerRef.current;
    if (!box || !inner) return;
    const update = () => {
      const scale = Math.min(1, box.clientWidth / width);
      setSize({ scale, height: inner.offsetHeight * scale });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(box);
    observer.observe(inner);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div
      ref={boxRef}
      role="img"
      aria-label={label}
      className={className}
      style={{
        position: "relative",
        width: "100%",
        ...(size.height ? { height: size.height } : { aspectRatio: `${width} / ${height}` }),
      }}
    >
      <div
        ref={innerRef}
        aria-hidden="true"
        className="absolute top-0 left-1/2 origin-top"
        style={{ width, transform: `translateX(-50%) scale(${size.scale})` }}
      >
        {children}
      </div>
    </div>
  );
}
