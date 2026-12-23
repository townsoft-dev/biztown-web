import Image from "next/image";

import { siteConfig } from "@/config/site";
import type { BalhehContent } from "@/content/balheh-types";
import { BALHEH_SECTIONS } from "@/i18n/config";

/**
 * Đầu trang Balheh (HUONG-DAN-WEBSITE.md 4.2): slogan, mô tả, nút "Dùng miễn phí" (balheh.com) và
 * "Nhận tư vấn" (cuộn tới khối cuối trang) bên trái; hình 01-mot-cham bên phải. Điện thoại: hình
 * nằm dưới chữ. Slogan và nút chính phải thấy được mà không cần cuộn, nên hình đầu trang tải
 * ngay (priority), các hình khác chỉ tải khi cuộn tới.
 */
export function BalhehHero({ content }: { content: BalhehContent["hero"] }) {
  return (
    // Nền ánh xanh + lưới mờ, bo góc dưới như đầu trang chủ; pt-[76px] chừa chỗ cho header nổi.
    <section
      id={BALHEH_SECTIONS.top}
      className="relative overflow-hidden rounded-b-[48px] bg-[image:var(--bh-hero-bg)] pt-[76px] max-md:rounded-b-[32px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[image:var(--grid-tile)] [mask-image:linear-gradient(180deg,#000,transparent_85%)] bg-size-[52px_52px]"
      />
      <div className="bt-wrap relative grid items-center gap-10 pt-10 pb-16 max-lg:pt-6 max-lg:pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
        <div className="flex flex-col items-start">
          <h1 className="bt-hero-title text-balance text-ink">
            {content.title.lead}
            <span className="bt-kw block">{content.title.kw}</span>
            {content.title.tail}
          </h1>
          <p className="mt-5 max-w-[560px] text-[18px] leading-[1.6] text-pretty text-ink-muted max-[600px]:text-[16px]">
            {content.lead}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.balhehAppUrl}
              target="_blank"
              rel="noopener"
              className="bt-btn bt-btn-primary"
            >
              {content.cta}
            </a>
            <a href={`#${BALHEH_SECTIONS.contact}`} className="bt-btn bt-btn-outline">
              {content.consult}
            </a>
          </div>
          <ul className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14px] leading-[1.6] text-ink-muted max-sm:flex-col max-sm:items-start">
            {content.note.map((item, index) => (
              <li key={item} className="flex items-center gap-2.5">
                {index > 0 && (
                  <span aria-hidden="true" className="max-sm:hidden">
                    ·
                  </span>
                )}
                {item}
              </li>
            ))}
          </ul>
        </div>

        <Image
          src="/images/balheh/site/01-mot-cham.webp"
          alt={content.imageAlt}
          width={1200}
          height={898}
          priority
          sizes="(max-width: 1023px) 100vw, 680px"
          className="h-auto w-full rounded-[20px]"
        />
      </div>
    </section>
  );
}
