"use client";

import { QRCodeSVG } from "qrcode.react";

/** Mã QR mở Zalo OA Chinchu (Figma: Section · Zalo Chinchu › Thẻ QR). */
export function ZaloQr({ value, title }: { value: string; title: string }) {
  return (
    <QRCodeSVG
      value={value}
      size={176}
      level="M"
      marginSize={0}
      bgColor="#ffffff"
      fgColor="#12645f"
      title={title}
      className="block"
    />
  );
}
