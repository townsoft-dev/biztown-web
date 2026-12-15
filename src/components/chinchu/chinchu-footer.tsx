import Image from "next/image";
import type { CSSProperties } from "react";

import { LocaleSwitcher } from "@/components/site/site-header";
import { siteConfig } from "@/config/site";
import type { ChinchuContent, ChinchuLink } from "@/content/chinchu-types";
import { CHINCHU_SECTIONS, localizedPath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/** Icon nét một màu, tô theo màu chữ để đổi theo theme. */
function MaskIcon({ src, size }: { src: string; size: number }) {
  return (
    <span
      aria-hidden="true"
      className="bt-icon"
      style={{ width: size, height: size, "--icon": `url(${src})` } as CSSProperties}
    />
  );
}

function resolveChinchuHref(locale: Locale, to: ChinchuLink) {
  if ("section" in to) return `#${CHINCHU_SECTIONS[to.section]}`;
  if ("external" in to) return to.external;
  const path = localizedPath(locale, to.page);
  return to.hash ? `${path}#${to.hash}` : path;
}

/**
 * Chân trang Chinchu (Figma: Footer · Chinchu) — cùng bố cục chân trang NhàLo: logo + giới thiệu,
 * pháp nhân + Zalo OA, 3 cột link, bản quyền + dòng nhãn hiệu.
 */
export function ChinchuFooter({
  locale,
  content,
}: {
  locale: Locale;
  content: ChinchuContent["footer"];
}) {
  const dict = getDictionary(locale);

  return (
    <footer className="border-t border-line pt-12 pb-8 [background:var(--nl-footer-bg)]">
      <div className="bt-wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 lg:grid-cols-[300px_250px_repeat(3,1fr)] lg:gap-x-10">
          {/* Khối 1: logo + giới thiệu. */}
          <div className="col-span-2 flex flex-col items-start gap-4 md:col-span-3 lg:col-span-1">
            <a href="#main-content" className="flex">
              <Image
                src="/images/home/chinchu-logo.svg"
                alt="Chinchu"
                width={160}
                height={35}
                className="theme-light-only"
              />
              <Image
                src="/images/home/chinchu-logo-alt.svg"
                alt="Chinchu"
                width={160}
                height={35}
                className="theme-dark-only"
              />
            </a>
            <div className="flex max-w-[300px] flex-col gap-1.5 text-[14px] leading-[22.4px] text-ink-muted">
              <p className="text-pretty">{content.tagline}</p>
              <p className="font-medium text-ink">{content.maker}</p>
            </div>
          </div>

          {/* Khối 2: pháp nhân, địa chỉ, Zalo OA. */}
          <div className="col-span-2 flex flex-col items-start gap-4 md:col-span-3 lg:col-span-1 lg:pt-[60px]">
            <address className="flex flex-col gap-1 text-[14px] leading-[22.4px] text-ink-muted not-italic">
              <span className="flex items-center gap-1 font-medium text-ink">
                <MaskIcon src="/images/home/icon-building.svg" size={18.4} />
                {dict.companyName}
              </span>
              <span className="pl-[22px]">{content.taxCode}</span>
              <span className="flex items-center gap-[3px] whitespace-nowrap">
                <MaskIcon src="/images/home/icon-map-pin.svg" size={16.4} />
                {content.address}
              </span>
              <a
                href={`tel:${siteConfig.hotline.tel}`}
                className="flex items-center gap-[3px] whitespace-nowrap underline-offset-2 hover:text-ink hover:underline"
              >
                <MaskIcon src="/images/home/icon-phone.svg" size={16.4} />
                Hotline: {siteConfig.hotline.display}
              </a>
            </address>
            <ul aria-label={content.social} className="flex items-center gap-2.5">
              <li>
                <a
                  href={siteConfig.chinchuZalo}
                  target="_blank"
                  rel="noopener"
                  className="group flex items-center gap-2.5 text-[14px] font-medium text-ink"
                >
                  <span className="flex size-8 items-center justify-center rounded-full bg-[#0068ff] text-white shadow-[0_4px_10px_rgba(24,33,63,0.14)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-105">
                    <span
                      className="bt-icon size-[22px]"
                      style={{ "--icon": "url(/images/social/zalo.svg)" } as CSSProperties}
                    />
                  </span>
                  {content.zaloLabel}
                </a>
              </li>
            </ul>
          </div>

          {content.columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-1.5">
              {/* Nhãn nhóm liên kết, không phải tiêu đề nội dung — xem site-footer.tsx. */}
              <p className="mb-[9px] text-[14px] leading-[22.4px] font-semibold text-ink">
                {column.title}
              </p>
              <ul aria-label={column.title} className="flex flex-col gap-1.5">
                {column.links.map((link) => {
                  const external = "external" in link.to;
                  return (
                    <li key={link.label} className="text-[15px] leading-6 text-ink-muted">
                      <a
                        href={resolveChinchuHref(locale, link.to)}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener" : undefined}
                        className="underline-offset-2 hover:text-ink hover:underline"
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <div className="flex max-w-[720px] flex-col gap-1">
            <p className="text-[13px] leading-[20.8px] text-ink-muted">{content.copyright}</p>
            <p className="text-[11.5px] leading-[1.5] text-ink-muted/80">{dict.trademarks}</p>
          </div>
          <LocaleSwitcher locale={locale} page="chinchu" label={dict.localeSwitcherLabel} />
        </div>
      </div>
    </footer>
  );
}
