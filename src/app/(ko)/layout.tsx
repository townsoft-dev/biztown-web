import type { ReactNode } from "react";

import { RootDocument, rootMetadata, rootViewport } from "@/components/root-document";

// Tiếng Hàn chỉ có trang Balheh (/ko/balheh/), xem BALHEH_LOCALES trong src/i18n/config.ts.
export const metadata = rootMetadata("ko");
export const viewport = rootViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return <RootDocument locale="ko">{children}</RootDocument>;
}
