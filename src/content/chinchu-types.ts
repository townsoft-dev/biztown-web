/**
 * Nội dung trang Chinchu (/chinchu) — trang tạm giới thiệu sản phẩm khi Chinchu còn chạy thử.
 * Bố cục theo Figma "BizTown Brandsite" › 🧩 Homepage v7 › "Chinchu · VI · 1440 · bản tạm".
 * Icon là tên Material Symbol ở /images/nhalo/ms/.
 */
import type { ChinchuSection, PageKey } from "@/i18n/config";

export type ChinchuCard = { icon: string; title: string; desc: string };

/** Đích của link chân trang: section trên trang Chinchu, trang khác của site, hoặc link ngoài. */
export type ChinchuLink =
  { section: ChinchuSection } | { page: PageKey; hash?: string } | { external: string };

export type ChinchuSectionHead = { tag: string; title: string; lead?: string };

export type ChinchuContent = {
  hero: {
    tag: string;
    title: string;
    lead: string;
    bullets: string[];
    /** Nút chính → trang Liên hệ. */
    primary: string;
    /** Nút phụ → trang NhàLo. */
    secondary: string;
    note: string;
    visual: {
      search: string;
      button: string;
      chips: string[];
      rooms: { title: string; price: string }[];
      verified: string;
      note: string;
    };
  };
  why: ChinchuSectionHead & { items: ChinchuCard[] };
  price: ChinchuSectionHead & {
    before: { label: string; items: string[] };
    after: { label: string; items: string[] };
    example: {
      title: string;
      lines: { label: string; value: string }[];
      totalLabel: string;
      total: string;
      utilities: string;
    };
  };
  steps: ChinchuSectionHead & { items: { title: string; desc: string }[] };
  types: ChinchuSectionHead & { items: (ChinchuCard & { price: string })[] };
  landlord: { kicker: string; title: string; desc: string; cta: string; safety: string };
  guide: ChinchuSectionHead & {
    readTime: string;
    items: { label: string; title: string }[];
  };
  faq: ChinchuSectionHead & { items: { q: string; a: string }[] };
  zalo: {
    title: string;
    desc: string;
    zaloCta: string;
    contactCta: string;
    qrTitle: string;
    qrSub: string;
    qrAlt: string;
  };
  /** Chân trang riêng (Figma: Footer · Chinchu). */
  footer: {
    tagline: string;
    maker: string;
    taxCode: string;
    address: string;
    social: string;
    zaloLabel: string;
    columns: { title: string; links: { label: string; to: ChinchuLink }[] }[];
    copyright: string;
  };
};
