import { LocaleSwitcher } from "@/components/site/site-header";
import { siteConfig } from "@/config/site";
import type { BalhehContent, BalhehLink } from "@/content/balheh-types";
import { BALHEH_SECTIONS, localizedPath, type BalhehLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

import { BalhehLockup } from "./balheh-header";
import { LineIcon } from "./line-icons";

function resolveBalhehHref(locale: BalhehLocale, to: BalhehLink) {
  if (!to) return null;
  if ("section" in to) return `#${BALHEH_SECTIONS[to.section]}`;
  if ("app" in to) {
    return to.app === true ? siteConfig.balhehAppUrl : `${siteConfig.balhehAppUrl}/${to.app}`;
  }
  return localizedPath(locale, to.page);
}

/**
 * Chân trang Balheh (HUONG-DAN-WEBSITE.md 4.14): logo, mô tả, công ty · MST · địa chỉ, hotline,
 * email, các cột link (link chưa có đích bị ẩn), bản quyền, ghi nhận nhãn hiệu App Store /
 * Google Play (trang có nút tải app).
 */
export function BalhehFooter({
  locale,
  content,
}: {
  locale: BalhehLocale;
  content: BalhehContent["footer"];
}) {
  const dict = getDictionary(locale);

  return (
    <footer className="border-t border-line pt-12 pb-8 [background:var(--bh-footer-bg)]">
      <div className="bt-wrap">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-[340px_repeat(4,1fr)]">
          <div className="col-span-2 flex flex-col items-start gap-[18px] md:col-span-4 lg:col-span-1">
            <a href={`#${BALHEH_SECTIONS.top}`} className="flex">
              <BalhehLockup width={102} height={30} />
            </a>
            <p className="max-w-[280px] text-[14px] leading-[22.4px] text-ink-muted">
              {content.tagline}
            </p>
            <div className="flex flex-col gap-1 text-[14px] leading-[22.4px] text-ink-muted">
              <p className="flex items-start gap-1.5">
                <LineIcon name="building" size={17} className="mt-[3px] shrink-0" />
                {/* Tên công ty, MST, địa chỉ: mỗi phần một dòng. */}
                <span className="flex flex-col">
                  {content.company.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </span>
              </p>
              <a
                href={`tel:${siteConfig.hotline.tel}`}
                className="flex min-h-11 items-center gap-1.5 whitespace-nowrap underline-offset-2 hover:text-ink hover:underline md:min-h-0"
              >
                <LineIcon name="call" size={16} className="shrink-0" />
                {content.hotline.label} {content.hotline.value}
              </a>
              <a
                href={`mailto:${content.email.value}`}
                className="flex min-h-11 items-center gap-1.5 break-all underline-offset-2 hover:text-ink hover:underline md:min-h-0"
              >
                <LineIcon name="mail" size={16} className="shrink-0" />
                {content.email.label} {content.email.value}
              </a>
            </div>
          </div>

          {content.columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-1.5">
              {/* Nhãn nhóm liên kết, không phải tiêu đề nội dung — xem site-footer.tsx. */}
              <p className="mb-[9px] text-[14px] leading-[22.4px] font-semibold text-ink">
                {column.title}
              </p>
              <ul aria-label={column.title} className="flex flex-col gap-1.5">
                {column.links.map((link) => {
                  // Link chưa có đích thì ẩn hẳn, không để chữ không bấm được (4.14).
                  const href = resolveBalhehHref(locale, link.to);
                  if (!href) return null;
                  const external = !!link.to && "app" in link.to;
                  return (
                    <li key={link.label} className="text-[15px] leading-6 text-ink-muted">
                      <a
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener" : undefined}
                        className="inline-flex min-h-11 items-center underline-offset-2 hover:text-ink hover:underline md:min-h-0"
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
          <div className="flex flex-col gap-1">
            <p className="text-[13px] leading-[20.8px] text-ink-muted">{content.copyright}</p>
            <p className="text-[11.5px] leading-[1.5] text-ink-muted/80">{content.trademarks}</p>
          </div>
          <LocaleSwitcher locale={locale} page="balheh" label={dict.localeSwitcherLabel} />
        </div>
      </div>
    </footer>
  );
}
