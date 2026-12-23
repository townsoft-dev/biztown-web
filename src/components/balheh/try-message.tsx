"use client";

import { useId, useState } from "react";

import { Reveal } from "@/components/home/reveal";
import type { BalhehContent } from "@/content/balheh-types";
import { BALHEH_SECTIONS } from "@/i18n/config";
import { cn } from "@/lib/utils";

/**
 * "Bấm thử" (tham khảo khối "Gõ thử" của chatnow.vn): người xem sửa một tin nhắn trong kênh hoặc
 * chọn câu mẫu, bấm "Tạo việc" thì thẻ việc hiện trên bảng, kèm ba bước Balheh làm. Chỉ chạy trên
 * trang, không gửi đi đâu. Khung nền tối như phim đầu trang, ở cả chế độ sáng và tối.
 */
export function BalhehTry({ content }: { content: BalhehContent["tryIt"] }) {
  const inputId = useId();
  const [msg, setMsg] = useState(content.samples[0]);
  const [created, setCreated] = useState(false);

  const pick = (text: string) => {
    setMsg(text);
    setCreated(false);
  };

  return (
    <section id={BALHEH_SECTIONS.tryIt} className="py-12 max-sm:py-9">
      <div className="bt-wrap">
        <Reveal className="rounded-[32px] border border-white/10 bg-[#0b0d12] bg-[image:radial-gradient(600px_360px_at_10%_0%,rgba(10,108,255,0.22),transparent_70%),radial-gradient(500px_300px_at_100%_100%,rgba(123,77,255,0.18),transparent_70%)] p-12 text-[#f4f6fb] max-md:p-6 max-sm:rounded-[24px] max-sm:p-5">
          <span className="font-mono text-[13px] text-[#6db6ff]">{content.tag}</span>
          <h2 className="mt-3 text-[48px] leading-[1.1] font-medium tracking-[-0.03em] text-balance max-md:text-[34px] max-sm:text-[28px]">
            {content.title.lead}
            <span className="bg-[linear-gradient(90deg,#4aa3ff,#a98bff)] bg-clip-text text-transparent">
              {content.title.kw}
            </span>
            {content.title.tail}
          </h2>
          <p className="mt-3 max-w-[640px] text-[17px] leading-[1.6] font-light text-[#b4bacb]">
            {content.lead}
          </p>

          <form
            className="mt-8 flex flex-wrap items-center gap-3 rounded-[20px] border border-white/10 bg-[#1c1c1c] py-2.5 pr-2.5 pl-5 max-sm:pl-4"
            onSubmit={(event) => {
              event.preventDefault();
              if (msg.trim()) setCreated(true);
            }}
          >
            <label htmlFor={inputId} className="font-mono text-[13px] text-[#6db6ff]">
              <span className="sr-only">{content.inputLabel} </span>
              {content.channel}
            </label>
            <input
              id={inputId}
              value={msg}
              maxLength={160}
              onChange={(event) => {
                setMsg(event.target.value);
                setCreated(false);
              }}
              className="min-w-0 flex-[1_1_280px] bg-transparent py-2.5 text-[17px] text-white outline-none placeholder:text-[#7d8499]"
            />
            <button type="submit" className="bt-btn bt-btn-primary gap-2 max-sm:w-full">
              {content.create} <span aria-hidden="true">→</span>
            </button>
          </form>

          <div className="mt-4 flex flex-wrap gap-2">
            {content.samples.map((text) => (
              <button
                key={text}
                type="button"
                onClick={() => pick(text)}
                className={cn(
                  "min-h-11 rounded-full border px-4 py-2 text-left text-[14px] transition-colors",
                  text === msg
                    ? "border-[#6db6ff]/60 bg-[#0a6cff]/15 text-white"
                    : "border-white/10 bg-white/5 text-[#c3c8d6] hover:bg-white/10",
                )}
              >
                {text}
              </button>
            ))}
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            <div className="min-h-[170px] rounded-[20px] border border-white/8 bg-[#15171d] p-5">
              <span className="font-mono text-[12px] text-[#6db6ff]">● {content.columns[0]}</span>
              <div className="mt-4 flex gap-2.5">
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-[#b45309] text-[12px] font-semibold"
                >
                  {content.author.slice(0, 2).toUpperCase()}
                </span>
                <p className="min-w-0 text-[15px] leading-[1.55] break-words">
                  <b className="font-semibold">{content.author}</b>
                  <br />
                  <span className="text-[#d5d9e4]">{msg}</span>
                </p>
              </div>
            </div>
            <div className="min-h-[170px] rounded-[20px] border border-white/8 bg-[#15171d] p-5">
              <span className="font-mono text-[12px] text-[#a98bff]">● {content.columns[1]}</span>
              <ul className="mt-4 grid gap-2.5 text-[15px] text-[#d5d9e4]">
                {content.steps.map((step) => (
                  <li key={step} className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid size-5 shrink-0 place-items-center rounded-full border text-[11px] transition-colors",
                        created
                          ? "border-[#4ade80] bg-[#4ade80]/15 text-[#4ade80]"
                          : "border-white/25 text-transparent",
                      )}
                    >
                      ✓
                    </span>
                    {step}
                  </li>
                ))}
              </ul>
            </div>
            <div
              aria-live="polite"
              className={cn(
                "min-h-[170px] rounded-[20px] border p-5 transition-colors",
                created
                  ? "border-[#6db6ff]/45 bg-[#15171d] bg-[image:radial-gradient(300px_200px_at_50%_0%,rgba(10,108,255,0.3),transparent_70%)]"
                  : "border-white/8 bg-[#15171d]",
              )}
            >
              <span className="font-mono text-[12px] text-[#6db6ff]">● {content.columns[2]}</span>
              {created ? (
                <div className="bh-pop mt-3.5 rounded-[14px] bg-white p-3.5 text-[#1d1f24]">
                  <span className="rounded-md bg-[#eaf3ff] px-2 py-0.5 text-[11px] font-semibold text-[#0a62eb]">
                    {content.cardStatus}
                  </span>
                  <p className="mt-2.5 mb-2 text-[15px] leading-[1.4] font-semibold break-words">
                    {msg}
                  </p>
                  <span className="text-[12px] text-[#4b5563]">{content.cardMeta}</span>
                </div>
              ) : (
                <p className="mt-4 text-[15px] text-[#8c93a8]">{content.empty}</p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
