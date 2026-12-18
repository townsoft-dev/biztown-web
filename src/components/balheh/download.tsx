import type { CSSProperties, ReactNode } from "react";

import { Reveal } from "@/components/home/reveal";
import { StoreBadges } from "@/components/nhalo/parts";
import { siteConfig } from "@/config/site";
import type { BalhehDownloadContent } from "@/content/balheh-types";

import { BalhehSection, BalhehSectionHead } from "./parts";

const STORE_LINKS = {
  ios: siteConfig.balhehStores.ios.url,
  android: siteConfig.balhehStores.android.url,
};

/** Icon nét một màu, tô theo màu chữ để đổi theo theme. */
function MaskIcon({ src, size }: { src: string; size: number }) {
  return (
    <span
      aria-hidden="true"
      className="bt-icon shrink-0"
      style={{ width: size, height: size, "--icon": `url(${src})` } as CSSProperties}
    />
  );
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-col gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2 text-[15.5px] leading-[24.8px] text-ink-muted"
        >
          <span className="mt-[3px] flex size-[19px] shrink-0 items-center justify-center rounded-full bg-accent-tint text-accent">
            <MaskIcon src="/images/home/icon-check.svg" size={13} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function Card({ children, art }: { children: ReactNode; art: ReactNode }) {
  return (
    <Reveal
      as="article"
      className="flex flex-col rounded-[24px] border border-line bg-card p-6 shadow-[0_1px_2px_var(--shadow-soft)] max-sm:p-5"
    >
      <div
        aria-hidden="true"
        className="flex h-[200px] items-center justify-center overflow-hidden rounded-[20px] bg-[#f4f6fa] px-6 dark:bg-card-soft"
      >
        {art}
      </div>
      {children}
    </Reveal>
  );
}

/** Hình bản web: cửa sổ trình duyệt thu nhỏ, thanh địa chỉ balheh.com. */
function BrowserArt({ host }: { host: string }) {
  return (
    <div className="w-full max-w-[340px] overflow-hidden rounded-[12px] bg-white shadow-[0_12px_28px_rgba(35,48,94,0.12),inset_0_0_0_1px_#e5e7eb]">
      <div className="flex items-center gap-1.5 border-b border-[#eef0f4] px-3 py-2">
        <i className="size-2 rounded-full bg-[#ff5f57]" />
        <i className="size-2 rounded-full bg-[#febc2e]" />
        <i className="size-2 rounded-full bg-[#28c840]" />
        <span className="ml-2 flex-1 truncate rounded-full bg-[#f1f3f7] px-3 py-[3px] text-[11px] leading-4 text-[#5b6170]">
          🔒 {host}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-1.5 p-3">
        {["bg-[#fdf0d0]", "bg-[#e6edf9]", "bg-[#ece0fb]"].map((bg, column) => (
          <span key={bg} className={`grid gap-1 rounded-[6px] p-1.5 ${bg}`}>
            {Array.from({ length: column === 2 ? 1 : 2 }, (_, index) => (
              <i
                key={index}
                className="h-6 rounded-[4px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
              />
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Hình app di động: hai khung điện thoại (danh sách việc và chat). */
function PhonesArt() {
  return (
    <div className="flex items-end gap-4">
      {[0, 1].map((phone) => (
        <div
          key={phone}
          className="flex h-[168px] w-[88px] flex-col gap-1.5 rounded-[18px] bg-white p-2 pt-4 shadow-[0_12px_28px_rgba(35,48,94,0.14),inset_0_0_0_1.5px_#d9dde6]"
          style={phone ? { transform: "translateY(-14px)" } : undefined}
        >
          <i className="mx-auto mb-1 h-1 w-7 rounded-full bg-[#e5e7eb]" />
          {phone === 0
            ? ["bg-[#fdf0d0]", "bg-[#e6edf9]", "bg-[#ece0fb]", "bg-[#e6edf9]"].map((bg, i) => (
                <i key={i} className={`h-6 rounded-[5px] ${bg}`} />
              ))
            : [56, 40, 62, 34].map((width, i) => (
                <i
                  key={i}
                  className={`h-4 rounded-[8px] ${i % 2 ? "self-end bg-[#2556c5]" : "bg-[#f1f3f7]"}`}
                  style={{ width }}
                />
              ))}
        </div>
      ))}
    </div>
  );
}

/**
 * "Dùng thử / Tải ứng dụng" — thẻ bản web (mở balheh.com ở tab mới) và thẻ app di động (nút
 * App Store, Google Play chính hãng, dùng chung `StoreBadges` với trang NhàLo).
 */
export function BalhehDownload({ content }: { content: BalhehDownloadContent }) {
  return (
    <BalhehSection id="download">
      <BalhehSectionHead tag={content.tag} title={content.title} lead={content.lead} />

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <Card art={<BrowserArt host={content.web.host} />}>
          <h3 className="mt-5 text-[24px] leading-[38.4px] font-semibold tracking-[-0.02em] text-ink">
            {content.web.title}
          </h3>
          <p className="mt-2 text-[16px] leading-[25.6px] text-pretty text-ink-muted">
            {content.web.desc}
          </p>
          <Points items={content.web.points} />
          <div className="mt-auto pt-6">
            <a
              href={siteConfig.balhehAppUrl}
              target="_blank"
              rel="noopener"
              className="bt-btn bt-btn-primary"
            >
              {content.web.cta} ↗
            </a>
          </div>
        </Card>

        <Card art={<PhonesArt />}>
          <h3 className="mt-5 text-[24px] leading-[38.4px] font-semibold tracking-[-0.02em] text-ink">
            {content.mobile.title}
          </h3>
          <p className="mt-2 text-[16px] leading-[25.6px] text-pretty text-ink-muted">
            {content.mobile.desc}
          </p>
          <Points items={content.mobile.points} />
          <StoreBadges
            store={content.mobile.store}
            links={STORE_LINKS}
            height={48}
            className="mt-auto pt-6"
          />
        </Card>
      </div>
    </BalhehSection>
  );
}
