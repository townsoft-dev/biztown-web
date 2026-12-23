/**
 * Định tuyến song ngữ: tiếng Việt ở gốc (/support), tiếng Anh dưới /en (/en/support). Riêng
 * trang Balheh có thêm tiếng Hàn dưới /ko (BALHEH_LOCALES).
 *
 * Không dùng next-intl hay proxy vì site xuất tĩnh (output: "export") — không có server để
 * chuyển hướng theo ngôn ngữ. Mỗi ngôn ngữ là một route group có root layout riêng:
 * src/app/(vi) và src/app/(en)/en.
 */
export const LOCALES = ["vi", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "vi";

/**
 * Riêng trang Balheh có thêm tiếng Hàn (/ko/balheh/). `ko` không nằm trong LOCALES vì các trang
 * khác chưa có bản tiếng Hàn: link từ trang tiếng Hàn sang trang khác rơi về bản tiếng Anh
 * (xem localizedPath).
 */
export const BALHEH_LOCALES = [...LOCALES, "ko"] as const;
export type BalhehLocale = (typeof BALHEH_LOCALES)[number];

/** Ngôn ngữ dùng cho phần chung của site khi đang ở tiếng Hàn: tiếng Anh. */
export function siteLocale(locale: BalhehLocale): Locale {
  return locale === "ko" ? "en" : locale;
}

/** Các ngôn ngữ một trang có: Balheh có thêm tiếng Hàn, các trang khác chỉ Việt và Anh. */
export function pageLocales(page: PageKey): readonly BalhehLocale[] {
  return page === "balheh" ? BALHEH_LOCALES : LOCALES;
}

/** Các trang của site (đường dẫn không gồm tiền tố ngôn ngữ). Key khớp với Dictionary.nav. */
export const PAGES = {
  home: "",
  support: "/support",
  privacy: "/privacy",
  deleteAccount: "/delete-account",
  nhalo: "/nhalo",
  nhaloPrivacy: "/nhalo/privacy",
  nhaloDeleteAccount: "/nhalo/delete-account",
  nhaloGuide: "/nhalo/huong-dan",
  nhaloHelp: "/nhalo/ho-tro",
  nhaloReleases: "/nhalo/cap-nhat",
  balheh: "/balheh",
  chinchu: "/chinchu",
  contact: "/lien-he",
} as const;
export type PageKey = keyof typeof PAGES;

/** Đường dẫn của một trang theo ngôn ngữ, có "/" cuối khớp trailingSlash: true. */
export function localizedPath(locale: BalhehLocale, page: PageKey) {
  // Trang chưa có bản tiếng Hàn → bản tiếng Anh.
  const target = pageLocales(page).includes(locale) ? locale : siteLocale(locale);
  const prefix = target === DEFAULT_LOCALE ? "" : `/${target}`;
  return `${prefix}${PAGES[page]}/`;
}

/** Các section của trang chủ có thể trỏ tới (id dùng chung cho mọi ngôn ngữ). */
export const HOME_SECTIONS = {
  products: "san-pham",
  services: "dich-vu",
  about: "ve-biztown",
  contact: "lien-he",
} as const;
export type HomeSection = keyof typeof HOME_SECTIONS;

/** Các section của trang NhàLo có thể trỏ tới (id dùng chung cho mọi ngôn ngữ). */
export const NHALO_SECTIONS = {
  top: "dau-trang",
  why: "vi-sao",
  features: "tinh-nang",
  utilities: "dien-nuoc",
  contract: "hop-dong",
  audience: "danh-cho-ai",
  roles: "phan-quyen",
  start: "huong-dan",
  faq: "hoi-dap",
  download: "tai-app",
} as const;
export type NhaloSection = keyof typeof NHALO_SECTIONS;

/** Các section của trang Balheh có thể trỏ tới (id dùng chung cho mọi ngôn ngữ). */
export const BALHEH_SECTIONS = {
  top: "dau-trang",
  tryIt: "bam-thu",
  tools: "cong-cu",
  values: "gia-tri",
  features: "tinh-nang",
  meeting: "hop-video",
  mission: "su-menh",
  audience: "danh-cho-ai",
  manage: "quan-ly",
  more: "kham-pha",
  roles: "phan-quyen",
  start: "huong-dan",
  download: "tai-ung-dung",
  faq: "hoi-dap",
  contact: "bat-dau",
} as const;
export type BalhehSection = keyof typeof BALHEH_SECTIONS;

/** Các section của trang Chinchu có thể trỏ tới (id dùng chung cho mọi ngôn ngữ). */
export const CHINCHU_SECTIONS = {
  why: "vi-sao",
  price: "gia",
  steps: "cach-dung",
  faq: "hoi-dap",
  zalo: "zalo",
} as const;
export type ChinchuSection = keyof typeof CHINCHU_SECTIONS;

/** Link tới một section của trang chủ, ví dụ ("en", "contact") → /en/#lien-he */
export function sectionPath(locale: BalhehLocale, section: HomeSection) {
  return `${localizedPath(locale, "home")}#${HOME_SECTIONS[section]}`;
}
