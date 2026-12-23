"use client";

import Image from "next/image";
import { useId, useState, type FormEvent } from "react";

import { Reveal } from "@/components/home/reveal";
import { siteConfig } from "@/config/site";
import type { BalhehBandContent } from "@/content/balheh-types";
import { siteLocale, type BalhehLocale } from "@/i18n/config";
import { validateLead } from "@/lib/nhalo-lead";
import { cn } from "@/lib/utils";

import { BalhehSection } from "./parts";

type Status = "idle" | "sending" | "sent" | "invalid" | "failed";

/**
 * Khối đăng ký cuối trang (HUONG-DAN-WEBSITE.md 4.13): nền đen, logo trắng, bo góc lớn. Nút
 * "Dùng miễn phí" mở balheh.com; nút "Nhận tư vấn" ở đầu trang cuộn tới đây. Ô nhập gửi về
 * /api/biztown-lead với source "balheh" (cùng hộp thư BizTown, tiêu đề email ghi Balheh).
 */
export function BalhehBand({
  content,
  locale,
}: {
  content: BalhehBandContent;
  locale: BalhehLocale;
}) {
  const inputId = useId();
  const messageId = useId();
  const [value, setValue] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const payload = {
      contact: value,
      source: "balheh",
      locale: siteLocale(locale),
      website,
      campaign: "",
    };
    if (validateLead(payload).error) return setStatus("invalid");

    setStatus("sending");
    try {
      const response = await fetch("/api/biztown-lead/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        setStatus("sent");
        setValue("");
        (window as { gtag?: (...args: unknown[]) => void }).gtag?.("event", "generate_lead", {
          lead_source: "balheh",
        });
        return;
      }
      setStatus(response.status === 400 ? "invalid" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  const message = status === "idle" ? null : content.form[status];
  const isError = status === "invalid" || status === "failed";

  return (
    <BalhehSection id="contact">
      <Reveal className="relative mx-auto flex max-w-[1344px] items-center gap-12 overflow-hidden rounded-[40px] bg-[radial-gradient(607px_348px_at_250px_300px,rgba(10,108,255,0.38),transparent),radial-gradient(500px_300px_at_100%_0%,rgba(91,124,255,0.25),transparent),linear-gradient(90deg,#141c38_0%,#23305e_100%)] p-16 max-lg:flex-col max-lg:items-start max-lg:gap-8 max-md:rounded-[28px] max-md:p-8 max-sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-size-[64px_64px]"
        />
        <Image
          src="/images/balheh/balheh-ngang-trang.svg"
          alt="Balheh"
          width={340}
          height={100}
          className="relative h-auto w-[340px] shrink-0 max-lg:w-[220px]"
        />

        <div className="relative flex min-w-0 flex-1 flex-col items-start">
          <h2 className="max-w-[640px] text-[46px] leading-[1.15] font-semibold tracking-[-1.4px] text-balance text-white max-sm:text-[32px] max-sm:leading-10 max-sm:tracking-[-1px]">
            {content.title.lead}
            <span className="bg-[linear-gradient(90deg,#6db6ff,#a9d3ff)] [box-decoration-break:clone] bg-clip-text text-transparent">
              {content.title.kw}
            </span>
            {content.title.tail}
          </h2>

          <a
            href={siteConfig.balhehAppUrl}
            target="_blank"
            rel="noopener"
            className="bt-btn bt-btn-primary mt-6"
          >
            {content.cta}
          </a>

          <p className="mt-8 max-w-[560px] text-[16px] leading-[1.6] text-pretty text-white/80">
            {content.consult}
          </p>
          <form
            noValidate
            onSubmit={onSubmit}
            className="mt-3 flex w-full max-w-[540px] items-center gap-2 rounded-full border border-white bg-white py-[5px] pr-[5px] pl-[22px] focus-within:shadow-[0_0_0_3px_#6db6ff] max-sm:flex-wrap max-sm:rounded-3xl max-sm:p-2"
          >
            <label htmlFor={inputId} className="sr-only">
              {content.inputLabel}
            </label>
            <input
              id={inputId}
              type="text"
              inputMode="email"
              autoComplete="email"
              value={value}
              onChange={(event) => {
                setValue(event.target.value);
                if (status !== "sending") setStatus("idle");
              }}
              placeholder={content.inputLabel}
              aria-invalid={status === "invalid"}
              aria-describedby={message ? messageId : undefined}
              className="min-w-0 flex-1 bg-transparent text-[16px] text-[#1c1c1c] outline-none placeholder:text-[#6b7186] max-sm:px-3 max-sm:py-2.5"
            />
            {/* Bẫy bot: người thật không thấy, không điền. */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
              className="absolute -left-[9999px] size-px opacity-0"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="flex min-h-[46px] items-center justify-center rounded-full bg-[#0a6cff] px-7 text-[15px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#0a5fe6] disabled:opacity-70 max-sm:w-full"
            >
              {content.submit}
            </button>
          </form>
          <p
            id={messageId}
            role="status"
            aria-live="polite"
            className={cn(
              "mt-3 min-h-6 text-[15px] leading-6",
              isError ? "text-[#ffb4b4]" : "text-[#9fe3b8]",
            )}
          >
            {message}
          </p>
        </div>
      </Reveal>
    </BalhehSection>
  );
}
