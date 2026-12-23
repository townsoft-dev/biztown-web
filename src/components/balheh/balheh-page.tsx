import type { BalhehContent } from "@/content/balheh-types";
import type { BalhehLocale } from "@/i18n/config";

import { BalhehAudience } from "./audience";
import { BalhehBand } from "./band";
import { BalhehDownload } from "./download";
import { BalhehFaq } from "./faq";
import { BalhehFeatures } from "./features";
import { BalhehFilm } from "./film";
import { BalhehManage } from "./manage";
import { BalhehMeeting } from "./meeting";
import { BalhehMission } from "./mission";
import { BalhehMore } from "./more";
import { BalhehRoles } from "./roles";
import { BalhehStart } from "./start";
import { BalhehTools } from "./tools";
import { BalhehTry } from "./try-message";
import { BalhehValues } from "./values";

/**
 * Trang sản phẩm Balheh, thứ tự khối theo HUONG-DAN-WEBSITE.md (23/12/2026) mục 4. Đầu trang là
 * "phim" kể chuyện khi cuộn (film.tsx), ngay sau là khối "Bấm thử" (try-message.tsx).
 */
export function BalhehPage({ content, locale }: { content: BalhehContent; locale: BalhehLocale }) {
  return (
    <>
      <BalhehFilm hero={content.hero} film={content.film} />
      <BalhehTry content={content.tryIt} />
      <BalhehTools content={content.tools} />
      <BalhehValues
        content={content.values}
        app={content.app}
        tools={content.tools.items}
        roles={content.roles.matrix.roles.map((role) => role.name)}
      />
      <BalhehFeatures content={content.features} app={content.app} />
      <BalhehMeeting content={content.meeting} app={content.app} shots={content.more.shots} />
      <BalhehMission content={content.mission} />
      <BalhehAudience content={content.audience} />
      <BalhehManage content={content.manage} />
      <BalhehMore content={content.more} app={content.app} />
      <BalhehRoles content={content.roles} />
      <BalhehStart content={content.start} />
      <BalhehDownload content={content.download} />
      <BalhehFaq content={content.faq} />
      <BalhehBand content={content.band} locale={locale} />
    </>
  );
}
