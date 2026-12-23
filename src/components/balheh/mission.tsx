import Image from "next/image";
import type { ReactNode } from "react";

import { Reveal } from "@/components/home/reveal";
import type { BalhehMissionContent } from "@/content/balheh-types";

import { BxIcon } from "./app/app-ui";
import { BalhehSection, BalhehSectionHead } from "./parts";

/**
 * "Tại sao Balheh ra đời?" (HUONG-DAN-WEBSITE.md 4.7): ba thẻ sứ mệnh / tầm nhìn / mục tiêu một
 * bên, hình 02-roi-rac (các công cụ rời rạc) một bên.
 */
export function BalhehMission({ content }: { content: BalhehMissionContent }) {
  return (
    <BalhehSection id="mission">
      <BalhehSectionHead tag={content.tag} title={content.title} />

      <div className="mt-10 grid items-center gap-14 max-lg:gap-7 lg:grid-cols-[minmax(0,560fr)_minmax(0,720fr)]">
        <Reveal className="flex flex-col gap-3.5">
          <MissionCard icon={<BxIcon name="users" size={22} />} label={content.mission.label}>
            <p className="text-[17px] leading-[1.6] text-pretty text-ink">{content.mission.text}</p>
          </MissionCard>
          <MissionCard icon={<GlobeIcon />} label={content.vision.label}>
            <p className="text-[17px] leading-[1.6] text-pretty text-ink">{content.vision.text}</p>
          </MissionCard>
          <MissionCard icon={<BxIcon name="check" size={22} />} label={content.goals.label}>
            <ul className="flex flex-col gap-2">
              {content.goals.items.map((goal) => (
                <li key={goal} className="flex items-start gap-2.5">
                  <span className="mt-[3px] flex size-[22px] shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
                    <TickIcon />
                  </span>
                  <span className="text-[16px] leading-[1.6] text-ink">{goal}</span>
                </li>
              ))}
            </ul>
          </MissionCard>
        </Reveal>

        <Reveal className="max-lg:order-first">
          <Image
            src="/images/balheh/site/02-roi-rac.webp"
            alt={content.imageAlt}
            width={1200}
            height={898}
            sizes="(max-width: 1023px) 100vw, 720px"
            loading="lazy"
            className="h-auto w-full rounded-[20px]"
          />
        </Reveal>
      </div>
    </BalhehSection>
  );
}

function MissionCard({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <article className="flex items-start gap-4 rounded-[24px] border border-line bg-card px-6 py-[22px] shadow-[0_1px_2px_var(--shadow-soft)] max-sm:px-5">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-accent-tint text-accent-text">
        {icon}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <h3 className="text-[13px] leading-[18px] font-semibold tracking-[0.06em] text-accent-text uppercase">
          {label}
        </h3>
        {children}
      </div>
    </article>
  );
}

/** Icon quả địa cầu (Figma: icon/globe) — BxIcon chưa có nét này. */
function GlobeIcon() {
  return (
    <svg
      viewBox="0 0 22 22"
      width={22}
      height={22}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.83333}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="block shrink-0"
    >
      <circle cx="11" cy="11" r="9.1667" />
      <path d="M1.8333 11h18.3334M7.3333 11c.0708 3.399 1.3739 6.6565 3.6667 9.1667 2.2928-2.5102 3.5959-5.7677 3.6667-9.1667-.0708-3.399-1.3739-6.6565-3.6667-9.1667C8.7072 4.3435 7.4041 7.601 7.3333 11z" />
    </svg>
  );
}

/** Dấu tích trong chấm cam của danh sách mục tiêu (Figma: Check · icon/check 11.33 × 11). */
function TickIcon() {
  return (
    <svg
      viewBox="0 0 11.3333 11"
      width={11.3333}
      height={11}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.375}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="block"
    >
      <path d="M9.3333 3 4.2917 8.0417 2 5.75" />
    </svg>
  );
}
