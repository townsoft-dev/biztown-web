import { Reveal } from "@/components/home/reveal";
import type {
  BalhehAppCopy,
  BalhehMeetingContent,
  BalhehMoreContent,
} from "@/content/balheh-types";

import { GALLERY_H, GALLERY_W, MeetingShot } from "./app/gallery-screens";
import { BALHEH_PANEL, BalhehSection, BalhehSectionHead } from "./parts";
import { ScaledFrame } from "./scaled-frame";

/**
 * "Họp video" (HUONG-DAN-WEBSITE.md 4.6), cùng khuôn với các khối khác: chip, tiêu đề căn giữa có
 * cụm nhấn, mô tả; màn phòng họp Balheh dựng bằng HTML (MeetingShot, trạng thái tĩnh) đặt trong
 * khung thẻ kiểu trang chủ.
 */
export function BalhehMeeting({
  content,
  app,
  shots,
}: {
  content: BalhehMeetingContent;
  app: BalhehAppCopy;
  shots: BalhehMoreContent["shots"];
}) {
  return (
    <BalhehSection id="meeting">
      <BalhehSectionHead tag={content.tag} title={content.title} lead={content.lead} />
      <Reveal className={`mt-10 ${BALHEH_PANEL}`}>
        <div className="mx-auto max-w-[1100px]">
          <ScaledFrame width={GALLERY_W} height={GALLERY_H} label={content.imageAlt}>
            <MeetingShot app={app} shots={shots} mode="static" />
          </ScaledFrame>
        </div>
      </Reveal>
    </BalhehSection>
  );
}
