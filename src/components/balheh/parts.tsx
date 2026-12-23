import type { ReactNode } from "react";

import { Reveal } from "@/components/home/reveal";
import { TagChip } from "@/components/ui/tag-chip";
import type { KwTitle } from "@/content/balheh-types";
import { BALHEH_SECTIONS, type BalhehSection } from "@/i18n/config";
import { cn } from "@/lib/utils";

/** Tiêu đề section: cụm `kw` có vạch tô cam phía dưới (Figma: Highlighted phrase). */
export function BalhehTitle({ title, className }: { title: KwTitle; className?: string }) {
  return (
    <h2 className={cn("bt-h2 text-balance text-ink", className)}>
      {title.lead}
      {title.kw && <span className="bt-mark">{title.kw}</span>}
      {title.tail}
    </h2>
  );
}

/** Tag chip + tiêu đề + đoạn dẫn căn giữa (Figma: Section heading). */
export function BalhehSectionHead({
  tag,
  title,
  lead,
  className,
}: {
  tag: string;
  title: KwTitle;
  lead?: string;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "mx-auto flex max-w-[920px] flex-col items-center gap-[18px] text-center",
        className,
      )}
    >
      <TagChip label={tag} />
      <BalhehTitle title={title} />
      {lead && <p className="bt-lead max-w-[720px] text-pretty">{lead}</p>}
    </Reveal>
  );
}

/** Khung một section của trang Balheh: id để menu nhảy tới, lề trên/dưới 48px (điện thoại 36px). */
export function BalhehSection({
  id,
  children,
  className,
}: {
  id: BalhehSection;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={BALHEH_SECTIONS[id]} className={cn("py-12 max-sm:py-9", className)}>
      <div className="bt-wrap">{children}</div>
    </section>
  );
}

/** Khung thẻ lớn kiểu trang chủ / NhàLo (viền màu nhấn nhạt, nền nhấn mờ dần xuống). */
export const BALHEH_PANEL =
  "rounded-[32px] border border-[rgba(10,108,255,0.22)] bg-[linear-gradient(180deg,var(--accent-tint),var(--card)_85%)] p-10 max-md:p-6 max-sm:rounded-[24px] max-sm:p-5 dark:border-[var(--nl-panel-ring)] dark:bg-[linear-gradient(180deg,var(--accent-tint),transparent_85%)]";

/** Tiêu đề trong khung thẻ (cỡ tiêu đề thẻ ở trang chủ, nhỏ hơn tiêu đề section). */
export const BALHEH_PANEL_TITLE =
  "text-[40px] leading-[1.15] font-semibold tracking-[-1.2px] text-balance text-ink max-[1200px]:text-[34px] max-sm:text-[28px] max-sm:tracking-[-0.8px]";
