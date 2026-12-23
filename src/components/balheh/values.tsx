import type { ReactNode } from "react";

import { Reveal } from "@/components/home/reveal";
import { TagChip } from "@/components/ui/tag-chip";
import type { BalhehAppCopy, BalhehValuesContent } from "@/content/balheh-types";
import { cn } from "@/lib/utils";

import { AppWindow } from "./app/app-ui";
import { ChatView } from "./app/chat-view";
import { DashView } from "./app/dash-view";
import { IconTile, ROLE_ICONS, TOOL_ICONS } from "./line-icons";
import { BALHEH_PANEL, BalhehSection } from "./parts";
import { ScaledFrame } from "./scaled-frame";
import { ValueTabs, type ValueTab } from "./value-tabs";

/** Khổ gốc cửa sổ ứng dụng Balheh dựng bằng HTML (AppWindow). */
const WINDOW_W = 1120;
const WINDOW_H = 590;

/**
 * "Ba giá trị" (HUONG-DAN-WEBSITE.md 4.4) trong một khung thẻ kiểu trang chủ: danh sách ba giá
 * trị bên trái, màn hình tương ứng bên phải, tự chuyển (ValueTabs). Hai giá trị đầu dùng màn hình
 * Balheh dựng bằng HTML (dashboard dự án; menu trên tin nhắn đang chọn "Create a Task"); giá trị
 * thứ ba dùng hình tự dựng: năm ô công cụ màu xanh (All-for-one) và bốn ô vai trò màu tím
 * (One-for-all).
 */
export function BalhehValues({
  content,
  app,
  tools,
  roles,
}: {
  content: BalhehValuesContent;
  app: BalhehAppCopy;
  tools: readonly string[];
  roles: readonly string[];
}) {
  const [dash, chat, all] = content.items;
  const frame = (label: string, child: ReactNode) => (
    <ScaledFrame width={WINDOW_W} height={WINDOW_H} label={label}>
      {child}
    </ScaledFrame>
  );
  const items: ValueTab[] = [
    {
      title: dash.title,
      text: dash.text,
      screen: frame(
        dash.imageAlt ?? dash.title,
        <AppWindow view="dash">
          <DashView t={app.dash} owner={app.wiki.owner} />
        </AppWindow>,
      ),
    },
    {
      title: chat.title,
      text: chat.text,
      screen: frame(
        chat.imageAlt ?? chat.title,
        <AppWindow view="chat">
          <ChatView
            t={app.chat}
            me={app.chat.people[0].name}
            sent
            menu={{ open: "menu", hover: 1 }}
          />
        </AppWindow>,
      ),
    },
    {
      title: all.title,
      text: all.text,
      screen: <AllForOne content={content} tools={tools} roles={roles} />,
    },
  ];
  return (
    <BalhehSection id="values">
      <Reveal className="flex justify-center">
        <TagChip label={content.tag} />
      </Reveal>
      <Reveal className={cn("mt-8", BALHEH_PANEL)}>
        <ValueTabs items={items} />
      </Reveal>
    </BalhehSection>
  );
}

/** Hình tự dựng cho "All-for-one và One-for-all": hàng công cụ xanh, hàng vai trò tím. */
function AllForOne({
  content,
  tools,
  roles,
}: {
  content: BalhehValuesContent;
  tools: readonly string[];
  roles: readonly string[];
}) {
  return (
    <figure
      role="img"
      aria-label={content.graphicAlt}
      className="flex flex-col gap-6 rounded-[24px] border border-line bg-card p-8 max-sm:p-5"
    >
      <TileRow label={content.allForOne}>
        {tools.map((tool, index) => (
          <Tile key={tool} label={tool}>
            <IconTile name={TOOL_ICONS[index] ?? "board"} size={52} />
          </Tile>
        ))}
      </TileRow>
      <div aria-hidden="true" className="flex items-center gap-3 text-[13px] text-ink-muted">
        <span className="h-px flex-1 bg-line" />
        <IconTile name="board" tone="dark" size={36} />
        <span className="h-px flex-1 bg-line" />
      </div>
      <TileRow label={content.oneForAll}>
        {roles.map((role, index) => (
          <Tile key={role} label={role}>
            <IconTile name={ROLE_ICONS[index] ?? "user"} tone="purple" size={52} />
          </Tile>
        ))}
      </TileRow>
    </figure>
  );
}

function TileRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div aria-hidden="true" className="flex flex-col gap-3">
      <span className="text-[13px] font-semibold tracking-[0.06em] text-ink-muted uppercase">
        {label}
      </span>
      <div className="flex flex-wrap gap-3 max-sm:grid max-sm:grid-cols-5 max-sm:gap-1">
        {children}
      </div>
    </div>
  );
}

function Tile({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="flex w-[84px] flex-col items-center gap-2 text-center max-sm:w-full">
      {children}
      <span className="text-[13px] leading-[1.35] font-medium text-ink max-sm:text-[12px]">
        {label}
      </span>
    </span>
  );
}
