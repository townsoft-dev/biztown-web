import type { ReactNode } from "react";

import { Reveal } from "@/components/home/reveal";
import { StoreBadges } from "@/components/nhalo/parts";
import { siteConfig } from "@/config/site";
import type { BalhehDownloadContent } from "@/content/balheh-types";
import { BALHEH_SECTIONS } from "@/i18n/config";

import { IconTile, type LineIconName } from "./line-icons";

const STORE_LINKS = {
  ios: siteConfig.balhehStores.ios.url,
  android: siteConfig.balhehStores.android.url,
};

/**
 * Thẻ tải ứng dụng (HUONG-DAN-WEBSITE.md 4.11), nằm ngay dưới 4 bước của khối Hướng dẫn: dùng
 * ngay trên web (balheh.com) và app điện thoại (App Store, Google Play chính hãng, dùng chung
 * `StoreBadges` với trang NhàLo). Thẻ máy tính (Windows, macOS, Linux) tạm ẩn đến khi có link
 * tải — thêm lại tại đây và vào nội dung khi có.
 */
export function BalhehDownload({ content }: { content: BalhehDownloadContent }) {
  return (
    <section
      id={BALHEH_SECTIONS.download}
      aria-labelledby="balheh-download-title"
      className="pb-12 max-sm:pb-9"
    >
      <div className="bt-wrap">
        <h2 id="balheh-download-title" className="sr-only">
          {content.label}
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Card icon="globe" title={content.web.title} desc={content.web.desc}>
            <a
              href={siteConfig.balhehAppUrl}
              target="_blank"
              rel="noopener"
              className="bt-btn bt-btn-primary"
            >
              {content.web.cta}
            </a>
          </Card>
          <Card icon="phone" title={content.mobile.title} desc={content.mobile.desc}>
            <StoreBadges store={content.mobile.store} links={STORE_LINKS} height={48} />
          </Card>
        </div>
      </div>
    </section>
  );
}

function Card({
  icon,
  title,
  desc,
  children,
}: {
  icon: LineIconName;
  title: string;
  desc: string;
  children: ReactNode;
}) {
  return (
    <Reveal
      as="article"
      className="flex flex-col items-start gap-4 rounded-[24px] border border-[rgba(10,108,255,0.22)] bg-[linear-gradient(135deg,var(--accent-tint),var(--card)_65%)] p-7 max-sm:p-5 dark:border-[var(--nl-panel-ring)]"
    >
      <div className="flex items-center gap-4">
        <IconTile name={icon} size={52} />
        <h3 className="text-[22px] leading-[1.3] font-semibold text-ink max-[600px]:text-[20px]">
          {title}
        </h3>
      </div>
      <p className="text-[16.5px] leading-[1.6] text-pretty text-ink-muted max-[600px]:text-[16px]">
        {desc}
      </p>
      <div className="mt-auto pt-1">{children}</div>
    </Reveal>
  );
}
