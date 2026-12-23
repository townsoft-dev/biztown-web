import type { Metadata, Viewport } from "next";
import { Lexend } from "next/font/google";
import type { ReactNode } from "react";

import { Analytics } from "@/components/analytics";
import { siteConfig } from "@/config/site";
import type { BalhehLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

import "@/app/globals.css";

// Font tự host lúc build (next/font), không gọi Google Fonts lúc chạy.
const lexend = Lexend({
  subsets: ["latin", "vietnamese"],
  variable: "--font-lexend",
  display: "swap",
});

/**
 * Chạy đồng bộ trong <head> trước khi trang hiện, nên viết inline:
 * - thêm class "js" để hiệu ứng hiện dần khi cuộn chỉ ẩn nội dung khi có JS;
 * - đặt data-theme để không nháy màu: lấy lựa chọn đã lưu, nếu chưa có thì theo hệ điều hành;
 * - thêm class "is-scrolling" khi đang cuộn (bỏ sau 900ms) để thanh cuộn trang tự ẩn (globals.css).
 */
const THEME_INIT_SCRIPT = `document.documentElement.classList.add("js");try{var t=localStorage.getItem("bt-theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}(function(){var h=document.documentElement,s;addEventListener("scroll",function(){h.classList.add("is-scrolling");clearTimeout(s);s=setTimeout(function(){h.classList.remove("is-scrolling")},900)},{passive:true})})();`;

export const rootViewport: Viewport = {
  themeColor: siteConfig.themeColor,
};

export function rootMetadata(locale: BalhehLocale): Metadata {
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: dict.siteName, template: `%s — ${dict.siteName}` },
    applicationName: dict.siteName,
    formatDetection: { telephone: false, email: false, address: false },
    verification: { google: siteConfig.googleSiteVerification },
    // Mặc định Google vẫn index, nhưng phải khai max-image-preview mới được ảnh xem trước cỡ
    // lớn trên kết quả tìm kiếm di động; max-snippet: -1 bỏ giới hạn độ dài đoạn trích.
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

/** Khung <html>/<body> dùng chung cho root layout của từng ngôn ngữ. */
export function RootDocument({ locale, children }: { locale: BalhehLocale; children: ReactNode }) {
  return (
    // data-theme do THEME_INIT_SCRIPT đặt trước khi React hydrate.
    // data-scroll-behavior="smooth": Next tạm tắt cuộn mượt (globals.css) khi chuyển trang để
    // nhảy thẳng lên đầu trang mới; thiếu nó, cuộn mượt bị ngắt giữa chừng và kẹt ở vị trí cũ.
    <html
      lang={locale}
      className={lexend.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-dvh overflow-x-hidden">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
