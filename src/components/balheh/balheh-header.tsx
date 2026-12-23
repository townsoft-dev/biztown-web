import Image from "next/image";
import Link from "next/link";

import { NhaloMobileMenu } from "@/components/nhalo/nhalo-mobile-menu";
import { BizTownMark } from "@/components/site/biztown-mark";
import { LocaleSwitcher } from "@/components/site/site-header";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { TopLink } from "@/components/site/top-link";
import { siteConfig } from "@/config/site";
import type { BalhehContent } from "@/content/balheh-types";
import { BALHEH_SECTIONS, localizedPath, type BalhehLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/** Lockup Balheh: bản chữ đen cho Day, chữ trắng cho Night (khối góc dưới trái, dấu check). */
export function BalhehLockup({
  width,
  height,
  priority,
}: {
  width: number;
  height: number;
  priority?: boolean;
}) {
  return (
    <>
      <Image
        src="/images/balheh/balheh-ngang.svg"
        alt="Balheh"
        width={width}
        height={height}
        priority={priority}
        className="theme-light-only"
      />
      <Image
        src="/images/balheh/balheh-ngang-trang.svg"
        alt="Balheh"
        width={width}
        height={height}
        className="theme-dark-only"
      />
    </>
  );
}

/**
 * Thanh điều hướng của trang Balheh (Figma: Nav · Balheh): biểu tượng BizTown về trang chủ,
 * lockup Balheh, menu nhảy tới các section, nút sáng/tối, ngôn ngữ, "Dùng miễn phí" (mở
 * balheh.com ở tab mới).
 * Màn hẹp gom menu vào nút ☰.
 */
export function BalhehHeader({
  locale,
  content,
}: {
  locale: BalhehLocale;
  content: BalhehContent["header"];
}) {
  const dict = getDictionary(locale);
  const links = content.menu.map((item) => ({
    label: item.label,
    href: `#${BALHEH_SECTIONS[item.to]}`,
  }));
  return (
    // Thanh viên thuốc nổi như header trang chủ / NhàLo: kéo -76px để đè lên nền đầu trang.
    <header className="sticky top-0 z-50 -mb-[76px] pt-3">
      <div className="bt-wrap">
        <div className="relative flex h-16 items-center gap-4 rounded-full border border-[var(--nav-ring)] bg-[var(--glass-bg)] pr-2 pl-5 shadow-[0_12px_32px_var(--nav-shadow)] backdrop-blur-[14px] max-[359px]:gap-1 max-[359px]:pl-3 max-sm:gap-2 max-sm:pl-4">
          <div className="flex shrink-0 items-center gap-[15px]">
            {/* Điện thoại: biểu tượng BizTown (về trang chủ) chuyển vào menu ☰ để nhường chỗ. */}
            <Link
              href={localizedPath(locale, "home")}
              aria-label={content.biztownLabel}
              className="flex max-sm:hidden"
            >
              <BizTownMark />
            </Link>
            <span aria-hidden="true" className="h-6 w-px bg-line max-sm:hidden" />
            <TopLink
              href={localizedPath(locale, "balheh")}
              className="flex max-[359px]:[&_img]:h-auto max-[359px]:[&_img]:w-[72px]"
            >
              <BalhehLockup width={108} height={32} priority />
            </TopLink>
          </div>

          <nav aria-label={content.menuLabel} className="hidden xl:block">
            <ul className="flex gap-0.5">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block rounded-full px-3 py-2 text-[15px] leading-6 font-medium whitespace-nowrap text-ink-muted transition-colors hover:bg-accent-tint hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2.5 max-[359px]:gap-1 max-sm:gap-1.5">
            {/* Điện thoại: chọn ngôn ngữ luôn ở ngoài, nút sáng/tối chuyển vào menu ☰. */}
            <div className="max-sm:hidden">
              <ThemeToggle label={dict.themeToggle} />
            </div>
            <LocaleSwitcher locale={locale} page="balheh" label={dict.localeSwitcherLabel} />
            <a
              href={siteConfig.balhehAppUrl}
              target="_blank"
              rel="noopener"
              className="bt-btn bt-btn-primary hidden md:inline-flex"
            >
              {content.cta}
            </a>
            {/* Menu 6 mục (HUONG-DAN-WEBSITE.md 4.1) vừa một hàng từ 1280px, dưới đó gom vào nút ☰. */}
            <NhaloMobileMenu
              links={links}
              openLabel={content.openMenu}
              closeLabel={content.closeMenu}
              menuLabel={content.menuLabel}
              className="xl:hidden"
            >
              <div className="flex w-full items-center justify-between gap-3 border-t border-line pt-3 sm:hidden">
                <Link
                  href={localizedPath(locale, "home")}
                  className="flex items-center gap-2.5 text-[15px] font-medium text-ink-muted"
                >
                  <BizTownMark />
                  {content.biztownLabel}
                </Link>
                <ThemeToggle label={dict.themeToggle} />
              </div>
              <a
                href={siteConfig.balhehAppUrl}
                target="_blank"
                rel="noopener"
                className="bt-btn bt-btn-primary max-sm:w-full"
              >
                {content.cta}
              </a>
            </NhaloMobileMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
