import type { NhaloReleasesContent } from "@/content/nhalo-releases-types";
import type { Locale } from "@/i18n/config";

import { MsIcon } from "./app/app-ui";
import { StoreBadges } from "./parts";

function formatDate(locale: Locale, iso: string) {
  const [y, m, d] = iso.split("-").map(Number) as [number, number, number];
  if (locale === "vi") return `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y}`;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Trang /nhalo/cap-nhat/ — "Có gì mới": các bản phát hành NhàLo dạng dòng thời gian, mới nhất ở
 * trên. Mỗi bản là một <details> (mở/đóng không cần JS): bản đầu danh sách mở sẵn, các bản cũ
 * đóng để trang không dài ra khi số bản tăng. Bản chưa có ngày (date: null) hiện "Sắp ra mắt";
 * nhãn "Mới nhất" gắn cho bản đầu tiên đã phát hành.
 */
export function NhaloReleasesPage({
  content,
  locale,
}: {
  content: NhaloReleasesContent;
  locale: Locale;
}) {
  return (
    <div className="relative">
      {/* Nền cam nhạt đầu trang, tan dần vào nền trang (như trang Hỏi đáp). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[540px] bg-[image:var(--nl-hero-bg)] [mask-image:linear-gradient(180deg,#000_45%,transparent)]"
      />
      <div className="bt-wrap relative pt-[132px] pb-[88px] max-md:pt-[116px] max-md:pb-16">
        <header className="mx-auto flex max-w-[760px] flex-col items-center gap-4 text-center">
          <span className="rounded-full bg-accent-tint px-4 py-1.5 text-[14px] font-semibold text-accent-text">
            {content.tag}
          </span>
          <h1 className="bt-h2 text-balance text-ink">
            {content.title.lead} <span className="bt-mark">{content.title.mark}</span>
          </h1>
          <p className="bt-lead text-balance">{content.lead}</p>
          <StoreBadges store={content.store} height={48} className="mt-2 justify-center" />
        </header>

        <ol className="relative mx-auto mt-14 flex max-w-[760px] flex-col gap-5">
          {/* Đường dọc của dòng thời gian, chạy qua tâm các chấm. */}
          <span
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-[11px] w-0.5 rounded-full bg-line"
          />
          {content.releases.map((release, index) => {
            const isFirst = index === 0;
            const isLatest =
              release.date !== null &&
              content.releases.findIndex((item) => item.date !== null) === index;
            return (
              <li key={release.version} className="relative pl-11 max-sm:pl-9">
                <span
                  aria-hidden="true"
                  className={
                    isFirst
                      ? "absolute top-[22px] left-0 size-6 rounded-full border-[5px] border-accent-tint bg-accent"
                      : "absolute top-[26px] left-[5px] size-3.5 rounded-full border-2 border-line-strong bg-card"
                  }
                />
                <details
                  open={isFirst}
                  className="group rounded-3xl border border-line bg-card shadow-[0_1px_1px_var(--shadow-soft)] open:shadow-[0_18px_40px_var(--shadow-navy)]"
                >
                  <summary className="flex cursor-pointer list-none items-center gap-4 px-6 py-5 max-sm:px-5 [&::-webkit-details-marker]:hidden">
                    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-ink-muted">
                        {release.date ? (
                          <time dateTime={release.date}>{formatDate(locale, release.date)}</time>
                        ) : (
                          <span className="font-semibold text-accent-text">{content.upcoming}</span>
                        )}
                        <span className="rounded-full border border-line px-2.5 py-0.5 font-semibold text-ink">
                          {content.versionLabel} {release.version}
                        </span>
                        {isLatest && (
                          <span className="rounded-full bg-accent px-2.5 py-0.5 font-semibold text-on-accent">
                            {content.latest}
                          </span>
                        )}
                      </div>
                      <h2 className="text-[19px] leading-[1.4] font-bold text-balance text-ink max-sm:text-[17px]">
                        {release.title}
                      </h2>
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex size-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-line-strong text-ink-muted transition-[transform,background-color] duration-200 group-open:rotate-180 group-open:border-transparent group-open:bg-accent group-open:text-on-accent"
                    >
                      <MsIcon name="expand_more" size={22} />
                    </span>
                  </summary>
                  <ul className="flex flex-col gap-3 border-t border-line px-6 pt-4 pb-6 max-sm:px-5">
                    {release.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-[16px] leading-[1.6] text-ink-muted"
                      >
                        <MsIcon
                          name="check_circle"
                          size={22}
                          className="mt-0.5 shrink-0 text-chip-paid"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
