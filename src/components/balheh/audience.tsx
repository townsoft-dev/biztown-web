import Image from "next/image";

import { Reveal } from "@/components/home/reveal";
import type { BalhehAudienceContent } from "@/content/balheh-types";

import { BalhehSection, BalhehSectionHead } from "./parts";

const PHOTOS = [
  "/images/balheh/site/04-doi-agency.webp",
  "/images/balheh/site/05-doi-phan-mem.webp",
  "/images/balheh/site/06-doi-van-hanh.webp",
];

/**
 * "Balheh dành cho đội nào?" (HUONG-DAN-WEBSITE.md 4.8): ba thẻ ảnh lớn. Ảnh do AI tạo, không
 * phải nhân viên hay khách hàng thật, nên không ghi tên người.
 */
export function BalhehAudience({ content }: { content: BalhehAudienceContent }) {
  return (
    <BalhehSection id="audience">
      <BalhehSectionHead tag={content.tag} title={content.title} />
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {content.items.map((item, index) => (
          <Reveal
            as="li"
            key={item.title}
            className="flex flex-col overflow-hidden rounded-[24px] border border-line bg-card"
          >
            <Image
              src={PHOTOS[index] ?? PHOTOS[0]!}
              alt={item.imageAlt}
              width={1200}
              height={898}
              sizes="(max-width: 767px) 100vw, 33vw"
              loading="lazy"
              className="aspect-[4/3] h-auto w-full object-cover"
            />
            <div className="flex flex-col gap-2 p-6 max-sm:p-5">
              <h3 className="text-[22px] leading-[1.3] font-bold text-ink max-[600px]:text-[20px]">
                {item.title}
              </h3>
              <p className="text-[17px] leading-[1.6] text-pretty text-ink-muted max-[600px]:text-[16px]">
                {item.text}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
    </BalhehSection>
  );
}
