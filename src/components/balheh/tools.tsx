import Image from "next/image";

import { Reveal } from "@/components/home/reveal";
import type { BalhehToolsContent } from "@/content/balheh-types";

import { IconTile, TOOL_ICONS } from "./line-icons";
import { BALHEH_PANEL, BALHEH_PANEL_TITLE, BalhehSection } from "./parts";

/**
 * "Năm công cụ, một dự án" (HUONG-DAN-WEBSITE.md 4.3): hàng năm ô biểu tượng nối bằng dấu "+",
 * dòng ghi chú, hình 03-gom-ve-mot bên cạnh.
 */
export function BalhehTools({ content }: { content: BalhehToolsContent }) {
  return (
    <BalhehSection id="tools">
      <Reveal
        className={`grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 ${BALHEH_PANEL}`}
      >
        <div className="flex flex-col items-start">
          <h2 className={BALHEH_PANEL_TITLE}>{content.title}</h2>
          <ul className="mt-8 flex flex-wrap items-start gap-x-2 gap-y-5 max-sm:grid max-sm:w-full max-sm:grid-cols-5 max-sm:gap-x-1">
            {content.items.map((item, index) => (
              <li key={item} className="flex items-start gap-2 max-sm:justify-center">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="mt-3.5 text-[22px] leading-none font-semibold text-accent-text max-sm:hidden"
                  >
                    +
                  </span>
                )}
                <span className="flex w-[76px] flex-col items-center gap-2 text-center max-sm:w-full">
                  <IconTile name={TOOL_ICONS[index] ?? "board"} size={52} />
                  <span className="text-[15px] leading-[1.35] font-semibold text-ink">{item}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[520px] text-[17px] leading-[1.6] text-pretty text-ink-muted max-[600px]:text-[16px]">
            {content.note}
          </p>
        </div>
        <div>
          <Image
            src="/images/balheh/site/03-gom-ve-mot.webp"
            alt={content.imageAlt}
            width={1200}
            height={898}
            sizes="(max-width: 1023px) 100vw, 640px"
            loading="lazy"
            className="h-auto w-full rounded-[20px]"
          />
        </div>
      </Reveal>
    </BalhehSection>
  );
}
