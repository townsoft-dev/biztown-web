import { LocalePage } from "@/components/locale-page";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("ko", "balheh");

export default function Page() {
  return <LocalePage locale="ko" page="balheh" />;
}
