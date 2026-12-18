import Image from "next/image";

import {
  localizedPath,
  pageLocales,
  sectionPath,
  type BalhehLocale,
  type Locale,
  type PageKey,
} from "@/i18n/config";
import { LOCALE_NAMES, getDictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";

import { BizTownMark } from "./biztown-mark";
import { BrandLogo } from "./brand-logo";
import { resolveHref } from "./link-target";
import { MobileMenu } from "./mobile-menu";
import { ProductsMenu } from "./products-menu";
import { ThemeToggle } from "./theme-toggle";
import { TopLink } from "./top-link";

type SiteHeaderProps = {
  locale: Locale;
  /** Trang hiện tại: để nút chuyển ngôn ngữ trỏ sang cùng trang ở ngôn ngữ kia. */
  page: PageKey;
};

/**
 * Thanh điều hướng dạng viên thuốc, dính đầu trang khi cuộn (Figma: Nav). Cao 76px (12 lề + 64)
 * và kéo -76px để nằm đè lên phần đầu trang; nội dung bên dưới tự chừa pt-[76px].
 * Màn hẹp ẩn dần các mục vào menu ☰ (xem MobileMenu): < xl menu chữ, < md nút "Bắt đầu miễn
 * phí", < sm nút theme + ngôn ngữ.
 */
export function SiteHeader({ locale, page }: SiteHeaderProps) {
  const dict = getDictionary(locale);
  const productHrefs = dict.productMenu.items.map((product) => resolveHref(locale, product.to));
  // "Xem tất cả sản phẩm" trong danh sách sản phẩm → section Sản phẩm của trang chủ.
  const productsAllHref = sectionPath(locale, "products");
  // "Bắt đầu miễn phí" → section liên hệ của trang chủ.
  const startHref = sectionPath(locale, "contact");

  return (
    <header className="sticky top-0 z-50 -mb-[76px] pt-3">
      <div className="bt-wrap">
        <nav
          aria-label={dict.navLabel}
          className="relative flex h-16 items-center gap-4 rounded-full border border-[var(--nav-ring)] bg-[var(--glass-bg)] pr-2 pl-5 shadow-[0_12px_32px_var(--nav-shadow)] backdrop-blur-[14px]"
        >
          {page === "chinchu" ? (
            // Trang Chinchu: logo kiểu trang sản phẩm như NhàLo — dấu BizTown nhỏ (về trang chủ),
            // vạch ngăn, logo Chinchu (lên đầu trang).
            <div className="flex shrink-0 items-center gap-[15px]">
              <TopLink
                href={localizedPath(locale, "home")}
                aria-label={dict.homeLabel}
                className="flex"
              >
                <BizTownMark />
              </TopLink>
              <span aria-hidden="true" className="h-6 w-px bg-line" />
              <TopLink href={localizedPath(locale, "chinchu")} className="flex">
                <Image
                  src="/images/home/chinchu-logo.svg"
                  alt="Chinchu"
                  width={160}
                  height={35}
                  loading="eager"
                  className="theme-light-only"
                />
                <Image
                  src="/images/home/chinchu-logo-alt.svg"
                  alt="Chinchu"
                  width={160}
                  height={35}
                  loading="eager"
                  className="theme-dark-only"
                />
              </TopLink>
            </div>
          ) : (
            <TopLink
              href={localizedPath(locale, "home")}
              aria-label={dict.homeLabel}
              className="shrink-0"
            >
              <BrandLogo />
            </TopLink>
          )}

          {/* Menu bắt đầu cùng một chỗ: logo BizTown 172 + 99 = cụm Chinchu 231 + 40. */}
          <ul
            className={cn(
              "hidden flex-1 items-center gap-6 xl:flex",
              page === "chinchu" ? "ml-10" : "ml-[99px]",
            )}
          >
            {dict.nav.map((item, index) => {
              const href = resolveHref(locale, item.to);
              // Mục đầu ("Sản phẩm & Dịch vụ") mở bảng hai cột thay vì nhảy thẳng tới section.
              if (index === 0) {
                return (
                  <li key={item.label}>
                    <ProductsMenu
                      label={item.label}
                      menu={dict.productMenu}
                      hrefs={productHrefs}
                      allHref={productsAllHref}
                    />
                  </li>
                );
              }
              const content = item.label;
              const className =
                "flex items-center gap-[5px] text-[15px] leading-6 font-medium whitespace-nowrap text-ink-muted";
              return (
                <li key={item.label}>
                  {href ? (
                    <a href={href} className={cn(className, "transition-colors hover:text-ink")}>
                      {content}
                    </a>
                  ) : (
                    <span className={className}>{content}</span>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="ml-auto flex items-center gap-3">
            {/* Như thanh menu NhàLo: ngôn ngữ trước, nút sáng/tối nhỏ bên phải, nút chính gọn. */}
            <div className="hidden items-center gap-2.5 sm:flex">
              <LocaleSwitcher locale={locale} page={page} label={dict.localeSwitcherLabel} />
              <ThemeToggle label={dict.themeToggle} className="size-[34px] text-[14px]" />
            </div>
            <a
              href={startHref}
              className="hidden h-11 items-center rounded-full bg-accent px-5 text-[14px] font-semibold whitespace-nowrap text-on-accent shadow-[0_6px_16px_rgba(239,159,39,0.35)] transition-transform hover:-translate-y-0.5 md:inline-flex"
            >
              {dict.startFree}
            </a>
            <MobileMenu
              className="xl:hidden"
              label={dict.menuToggle}
              links={dict.nav.map((item) => ({
                label: item.label,
                href: resolveHref(locale, item.to),
              }))}
              productMenu={dict.productMenu}
              productHrefs={productHrefs}
              productsAllHref={productsAllHref}
              settings={
                <>
                  <LocaleSwitcher locale={locale} page={page} label={dict.localeSwitcherLabel} />
                  <ThemeToggle label={dict.themeToggle} className="size-[34px] text-[14px]" />
                </>
              }
              cta={{ label: dict.startFree, href: startHref }}
            />
          </div>
        </nav>
      </div>
    </header>
  );
}

type LocaleSwitcherProps = {
  locale: BalhehLocale;
  page: PageKey;
  label: string;
};

/**
 * Chuyển ngôn ngữ bằng link sang cùng trang ở ngôn ngữ kia — không cần JS, crawl được. Chỉ
 * hiện các ngôn ngữ trang có (trang Balheh có thêm tiếng Hàn).
 */
export function LocaleSwitcher({ locale, page, label }: LocaleSwitcherProps) {
  return (
    <ul aria-label={label} className="flex shrink-0 gap-0.5 rounded-full bg-card-soft p-[3px]">
      {pageLocales(page).map((target) => {
        const active = target === locale;
        return (
          <li key={target}>
            {/* <a> thay vì <Link>: hai ngôn ngữ dùng hai root layout, đằng nào cũng tải lại trang. */}
            <a
              href={localizedPath(target, page)}
              hrefLang={target}
              lang={target}
              aria-current={active ? "true" : undefined}
              title={LOCALE_NAMES[target]}
              className={cn(
                "block rounded-full border px-2.5 py-[7px] text-[12px] leading-none font-semibold uppercase transition-colors",
                active
                  ? "border-gray-100 bg-white text-navy shadow-[0_1px_1px_var(--shadow-soft)] dark:border-transparent dark:bg-card dark:text-ink"
                  : "border-transparent text-ink-muted hover:text-ink",
              )}
            >
              {target}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
