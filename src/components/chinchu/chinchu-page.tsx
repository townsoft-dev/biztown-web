import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { Reveal } from "@/components/home/reveal";
import { AppMark } from "@/components/ui/app-mark";
import { Icon } from "@/components/ui/icon";
import { TagChip } from "@/components/ui/tag-chip";
import { siteConfig } from "@/config/site";
import type { ChinchuContent, ChinchuSectionHead } from "@/content/chinchu-types";
import { CHINCHU_SECTIONS, localizedPath, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

import { ZaloQr } from "./zalo-qr";

const CHINCHU_MARK = { logo: "chinchu" } as const;
const NHALO_MARK = { logo: "nhalo" } as const;

/** Material Symbol một màu ở /images/nhalo/ms/, tô theo currentColor. */
function Ms({ name, size = 24, className }: { name: string; size?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("bt-icon", className)}
      style={
        {
          width: size,
          height: size,
          "--icon": `url(/images/nhalo/ms/${name}.svg)`,
        } as CSSProperties
      }
    />
  );
}

/** Khung một section: lề trên/dưới 104px như Figma, 64px trên điện thoại. */
function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("py-[104px] max-md:py-16", className)}>
      <div className="bt-wrap">{children}</div>
    </section>
  );
}

/** Tag chip + tiêu đề + đoạn dẫn (Figma: Section heading, căn giữa hoặc căn trái). */
function Head({ head, align = "center" }: { head: ChinchuSectionHead; align?: "center" | "left" }) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "mx-auto max-w-[900px] items-center text-center" : "items-start",
      )}
    >
      <TagChip label={head.tag} />
      <h2 className="text-[40px] leading-[1.25] font-semibold tracking-[-1px] text-balance text-ink max-sm:text-[30px]">
        {head.title}
      </h2>
      {head.lead && (
        <p className="max-w-[760px] text-[18px] leading-[1.6] text-pretty text-ink-muted max-sm:text-[16px]">
          {head.lead}
        </p>
      )}
    </Reveal>
  );
}

/** Ô biểu tượng vuông bo nền xanh Chinchu. */
function IconTile({ name }: { name: string }) {
  return (
    <span className="flex size-12 items-center justify-center rounded-[14px] bg-cc-teal text-white dark:text-[#0b2b29]">
      <Ms name={name} />
    </span>
  );
}

function Hero({ content, locale }: { content: ChinchuContent["hero"]; locale: Locale }) {
  const visual = content.visual;
  return (
    <section className="bg-(image:--cc-hero-bg) pt-[140px] pb-24 max-md:pt-[108px] max-md:pb-16">
      <div className="bt-wrap grid grid-cols-[600px_1fr] items-center gap-20 max-xl:grid-cols-[1fr_1fr] max-xl:gap-12 max-lg:grid-cols-1">
        <Reveal immediate className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card py-1.5 pr-4 pl-1.5 text-[14px] font-medium text-ink-muted shadow-[0_1px_1px_var(--shadow-soft)]">
            <AppMark mark={CHINCHU_MARK} size={28} />
            {content.tag}
          </span>
          <h1 className="text-[52px] leading-[1.15] font-semibold tracking-[-0.02em] text-balance text-ink max-sm:text-[36px]">
            {content.title}
          </h1>
          <p className="text-[18px] leading-[1.6] text-pretty text-ink-muted max-sm:text-[16px]">
            {content.lead}
          </p>
          <ul className="flex flex-col gap-3">
            {content.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-center gap-2.5 text-[16px] font-medium text-ink"
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-cc-soft text-cc-teal">
                  <Icon name="check" size={14} />
                </span>
                {bullet}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 max-sm:w-full max-sm:[&>*]:w-full">
            <Link href={localizedPath(locale, "contact")} className="bt-btn bt-btn-primary">
              {content.primary}
            </Link>
            <Link href={localizedPath(locale, "nhalo")} className="bt-btn bt-btn-outline">
              {content.secondary}
            </Link>
          </div>
          <p className="text-[13px] text-ink-muted/80">{content.note}</p>
        </Reveal>

        {/* Minh hoạ: ô tìm kiếm + 3 phòng mẫu (dựng bằng HTML, chưa có ảnh màn hình thật). */}
        <Reveal
          immediate
          className="flex flex-col gap-4 rounded-[28px] bg-card p-7 shadow-[0_24px_60px_rgba(18,100,95,0.14)] max-sm:p-5 dark:border dark:border-cc-line"
        >
          <span className="flex items-center gap-2.5">
            <AppMark mark={CHINCHU_MARK} size={36} />
            <b className="text-[22px] font-bold text-cc-teal">Chinchu</b>
          </span>
          <div
            aria-hidden="true"
            className="flex items-center gap-3 rounded-full border-[1.5px] border-cc-line py-1.5 pr-1.5 pl-5"
          >
            <span className="flex-1 truncate text-[15px] text-ink-muted">{visual.search}</span>
            <span className="rounded-full bg-cc-teal px-5 py-3 text-[15px] font-semibold text-white dark:text-[#0b2b29]">
              {visual.button}
            </span>
          </div>
          <ul aria-hidden="true" className="flex flex-wrap gap-2">
            {visual.chips.map((chip) => (
              <li
                key={chip}
                className="rounded-full bg-cc-soft px-3 py-1.5 text-[13px] font-medium text-cc-teal"
              >
                {chip}
              </li>
            ))}
          </ul>
          <ul className="flex flex-col gap-3">
            {visual.rooms.map((room) => (
              <li
                key={room.title}
                className="flex items-center gap-4 rounded-[18px] border border-cc-line bg-cc-tint p-3.5"
              >
                <span
                  aria-hidden="true"
                  className="h-[76px] w-24 shrink-0 rounded-xl bg-(image:--cc-photo)"
                />
                <span className="flex min-w-0 flex-col gap-1">
                  <b className="text-[15px] leading-snug font-semibold text-ink">{room.title}</b>
                  <span className="text-[16px] font-bold text-cc-rust">{room.price}</span>
                  <span className="text-[12px] font-medium text-cc-teal">{visual.verified}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="text-[12px] text-ink-muted">{visual.note}</p>
        </Reveal>
      </div>
    </section>
  );
}

function Why({ content }: { content: ChinchuContent["why"] }) {
  return (
    <Section id={CHINCHU_SECTIONS.why}>
      <Head head={content} />
      <ul className="mt-12 grid grid-cols-4 gap-6 max-xl:grid-cols-2 max-sm:grid-cols-1">
        {content.items.map((item) => (
          <Reveal
            as="li"
            key={item.title}
            className="flex flex-col gap-3.5 rounded-3xl border border-cc-line bg-cc-tint p-7"
          >
            <IconTile name={item.icon} />
            <h3 className="text-[19px] leading-snug font-semibold text-ink">{item.title}</h3>
            <p className="text-[15px] leading-[1.55] text-ink-muted">{item.desc}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

function Price({ content }: { content: ChinchuContent["price"] }) {
  const example = content.example;
  return (
    <Section id={CHINCHU_SECTIONS.price} className="bg-cc-tint">
      <Head head={content} />
      <div className="mt-12 grid grid-cols-[1fr_520px] items-center gap-12 max-lg:grid-cols-1">
        <Reveal className="flex flex-col gap-4">
          {[
            { box: content.before, good: false },
            { box: content.after, good: true },
          ].map(({ box, good }) => (
            <div
              key={box.label}
              className={cn(
                "flex flex-col gap-3 rounded-[20px] border px-7 py-6",
                good
                  ? "border-cc-teal/25 bg-card"
                  : "border-accent-text/25 bg-card-warm dark:bg-card-warm/10",
              )}
            >
              <h3
                className={cn(
                  "text-[14px] font-semibold tracking-[0.06em] uppercase",
                  good ? "text-cc-teal" : "text-accent-text",
                )}
              >
                {box.label}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {box.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[16px] text-ink">
                    {good ? (
                      <Icon name="check" size={18} className="mt-[3px] text-cc-teal" />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="w-[18px] text-center text-[20px] leading-6 font-bold text-accent-text"
                      >
                        ×
                      </span>
                    )}
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>

        <Reveal className="flex flex-col gap-3.5 rounded-3xl bg-card p-8 shadow-[0_20px_50px_rgba(18,100,95,0.12)] max-sm:p-6 dark:border dark:border-cc-line">
          <h3 className="text-[16px] font-semibold text-ink">{example.title}</h3>
          <dl className="flex flex-col gap-3.5">
            {example.lines.map((line) => (
              <div key={line.label} className="flex justify-between gap-4 text-[16px]">
                <dt className="text-ink-muted">{line.label}</dt>
                <dd className="font-medium whitespace-nowrap text-ink">{line.value}</dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-4 border-t border-line pt-3.5">
              <dt className="text-[16px] font-semibold text-ink">{example.totalLabel}</dt>
              <dd className="text-[22px] font-bold whitespace-nowrap text-cc-rust max-sm:text-[18px]">
                {example.total}
              </dd>
            </div>
          </dl>
          <p className="rounded-xl bg-cc-soft px-3.5 py-2.5 text-[14px] leading-normal text-cc-teal">
            {example.utilities}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}

function Steps({ content }: { content: ChinchuContent["steps"] }) {
  return (
    <Section id={CHINCHU_SECTIONS.steps}>
      <Head head={content} />
      <ol className="mt-12 grid grid-cols-3 gap-6 max-lg:grid-cols-1">
        {content.items.map((item, index) => (
          <Reveal
            as="li"
            key={item.title}
            className="flex flex-col gap-3.5 rounded-3xl border border-cc-line bg-card p-8"
          >
            <span className="text-[44px] leading-none font-bold tracking-[-0.02em] text-cc-teal">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-[22px] leading-snug font-semibold text-ink">{item.title}</h3>
            <p className="text-[16px] leading-[1.6] text-ink-muted">{item.desc}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

function Types({ content }: { content: ChinchuContent["types"] }) {
  return (
    <Section className="bg-cc-tint">
      <Head head={content} />
      <ul className="mt-12 grid grid-cols-4 gap-6 max-xl:grid-cols-2 max-sm:grid-cols-1">
        {content.items.map((item) => (
          <Reveal
            as="li"
            key={item.title}
            className="flex flex-col overflow-hidden rounded-3xl border border-cc-line bg-card"
          >
            <span className="flex h-[150px] items-center justify-center bg-(image:--cc-photo) text-ink">
              <Ms name={item.icon} size={40} />
            </span>
            <div className="flex flex-col gap-2 px-6 pt-5 pb-6">
              <h3 className="text-[19px] font-semibold text-ink">{item.title}</h3>
              <p className="text-[15px] leading-[1.55] text-ink-muted">{item.desc}</p>
              <span className="text-[14px] font-semibold text-cc-rust">{item.price}</span>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

function Landlord({ content, locale }: { content: ChinchuContent["landlord"]; locale: Locale }) {
  return (
    <section className="pt-[104px] pb-6 max-md:pt-16">
      <div className="bt-wrap">
        <Reveal className="flex items-center gap-12 rounded-[32px] bg-[linear-gradient(90deg,#18213f,#23305e)] px-16 py-14 text-white max-lg:flex-col max-lg:items-start max-lg:gap-6 max-md:px-6 max-md:py-10">
          <AppMark mark={NHALO_MARK} size={72} radius={20} surface="light" />
          <div className="flex flex-1 flex-col gap-2.5">
            <p className="text-[14px] font-semibold tracking-[0.08em] text-[#ffd08a] uppercase">
              {content.kicker}
            </p>
            <h2 className="text-[30px] leading-[1.3] font-bold text-balance max-sm:text-[24px]">
              {content.title}
            </h2>
            <p className="text-[16px] leading-[1.6] text-[#c9cee0]">{content.desc}</p>
          </div>
          <Link
            href={localizedPath(locale, "nhalo")}
            className="bt-btn bt-btn-primary shrink-0 gap-2"
          >
            {content.cta}
            <Icon name="arrow-up-right" size={18} />
          </Link>
        </Reveal>
        <p className="mt-6 text-center text-[14px] text-ink-muted">{content.safety}</p>
      </div>
    </section>
  );
}

function Guide({ content }: { content: ChinchuContent["guide"] }) {
  return (
    <Section>
      <Head head={content} />
      <ul className="mt-12 grid grid-cols-3 gap-6 max-lg:grid-cols-1">
        {content.items.map((item) => (
          <Reveal
            as="li"
            key={item.title}
            className="flex flex-col overflow-hidden rounded-3xl border border-cc-line bg-card"
          >
            <span
              aria-hidden="true"
              className="h-[180px] bg-[linear-gradient(90deg,#e8f3f1,#fdeee4)] dark:bg-(image:--cc-photo)"
            />
            <div className="flex flex-col gap-2.5 px-7 pt-6 pb-7">
              <span className="text-[12px] font-semibold tracking-[0.08em] text-cc-teal uppercase">
                {item.label}
              </span>
              <h3 className="text-[20px] leading-[1.35] font-semibold text-ink">{item.title}</h3>
              <span className="text-[14px] font-medium text-ink-muted">{content.readTime}</span>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

const ICON_PLUS = { "--icon": "url(/images/nhalo/icon-plus.svg)" } as CSSProperties;
const ICON_CLOSE = { "--icon": "url(/images/balheh/icon-close.svg)" } as CSSProperties;

/** Hỏi đáp: <details> như trang NhàLo/Balheh — mở/đóng không cần JS, câu đầu mở sẵn. */
function Faq({ content }: { content: ChinchuContent["faq"] }) {
  return (
    <Section id={CHINCHU_SECTIONS.faq} className="bg-cc-tint">
      <div className="grid grid-cols-[1fr_712px] gap-20 max-xl:grid-cols-1 max-xl:gap-10">
        <Head head={content} align="left" />
        <Reveal className="flex flex-col gap-3">
          {content.items.map((item, index) => (
            <details
              key={item.q}
              open={index === 0}
              className="group rounded-3xl border border-line bg-card"
            >
              <summary className="flex cursor-pointer list-none items-center gap-5 px-[26px] py-[15px] group-open:py-4 max-sm:px-5 [&::-webkit-details-marker]:hidden">
                <span className="flex-1 text-[17px] leading-[1.6] font-semibold text-ink max-sm:text-[16px]">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-line-strong text-ink-muted transition-colors duration-200 group-open:border-transparent group-open:bg-accent group-open:text-on-accent"
                >
                  <span className="bt-icon size-3.5 group-open:hidden" style={ICON_PLUS} />
                  <span
                    className="bt-icon hidden size-3.5 group-open:inline-block"
                    style={ICON_CLOSE}
                  />
                </span>
              </summary>
              <p className="px-[26px] pb-6 text-[16px] leading-[1.6] text-ink-muted max-sm:px-5">
                {item.a}
              </p>
            </details>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}

function Zalo({ content, locale }: { content: ChinchuContent["zalo"]; locale: Locale }) {
  return (
    <Section id={CHINCHU_SECTIONS.zalo}>
      <Reveal className="flex items-center gap-14 rounded-[32px] bg-(image:--cc-band-bg) px-16 py-14 text-white max-lg:flex-col max-lg:items-start max-md:px-6 max-md:py-10">
        <div className="flex flex-1 flex-col gap-3.5">
          <span className="flex items-center gap-2.5">
            <AppMark
              mark={CHINCHU_MARK}
              size={40}
              surface="light"
              className="rounded-full bg-white"
            />
            <b className="text-[22px] font-bold">Chinchu</b>
          </span>
          <h2 className="text-[34px] leading-[1.25] font-bold tracking-[-0.02em] text-balance max-sm:text-[26px]">
            {content.title}
          </h2>
          <p className="max-w-[640px] text-[17px] leading-[1.6] text-[#d4ebe7]">{content.desc}</p>
          <div className="mt-1 flex flex-wrap gap-3 max-sm:w-full max-sm:[&>*]:w-full">
            <a
              href={siteConfig.chinchuZalo}
              target="_blank"
              rel="noopener"
              className="bt-btn gap-2.5 bg-white pr-6 pl-5 text-[#0068ff]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- logo nhỏ, giống nút Zalo trang NhàLo */}
              <img src="/images/nhalo/logo-zalo.png" alt="" width={22} height={22} />
              {content.zaloCta}
            </a>
            <Link
              href={localizedPath(locale, "contact")}
              className="bt-btn border-[1.5px] border-white/60 text-white"
            >
              {content.contactCta}
            </Link>
          </div>
        </div>
        <div className="flex flex-col items-center gap-3 rounded-3xl bg-white p-5 text-center max-sm:hidden">
          <ZaloQr value={siteConfig.chinchuZalo} title={content.qrAlt} />
          <span className="flex flex-col">
            <b className="text-[14px] font-semibold text-[#23305e]">{content.qrTitle}</b>
            <span className="text-[13px] text-[#5a6283]">{content.qrSub}</span>
          </span>
        </div>
      </Reveal>
    </Section>
  );
}

/** Trang Chinchu (/chinchu) — header chung BizTown, chân trang riêng (ChinchuFooter). */
export function ChinchuPage({ content, locale }: { content: ChinchuContent; locale: Locale }) {
  return (
    <>
      <Hero content={content.hero} locale={locale} />
      <Why content={content.why} />
      <Price content={content.price} />
      <Steps content={content.steps} />
      <Types content={content.types} />
      <Landlord content={content.landlord} locale={locale} />
      <Guide content={content.guide} />
      <Faq content={content.faq} />
      <Zalo content={content.zalo} locale={locale} />
    </>
  );
}
