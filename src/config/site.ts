/** Thông tin site — nguồn duy nhất cho chân trang, metadata và sitemap. */
function getSiteUrl() {
  const url = process.env.NEXT_PUBLIC_SITE_URL ?? "https://biztown.vn";
  return url.replace(/\/+$/, "");
}

export const siteConfig = {
  url: getSiteUrl(),
  email: "biztownofficial@townsoftvina.com",
  /** Hotline chung của BizTown và các sản phẩm (chân trang mọi trang, trang Liên hệ, JSON-LD). */
  hotline: { display: "024 7300 7889", tel: "+842473007889" },
  /**
   * Trang chủ Townsoft Vina — doanh nghiệp gốc của BizTown, chuyên outsourcing phần mềm. Mọi nút
   * "Xem dịch vụ" (web & app theo yêu cầu) dẫn ra đây.
   */
  townsoftUrl: "https://townsoftvina.com",
  // Mã xác minh quyền sở hữu biztown.vn trong Google Search Console (thẻ meta ở <head> mọi trang).
  googleSiteVerification: "DxBLIbJzXX7rMZQDC2kBOuvF9J2x7kEhNI3HdwKhIUU",
  themeColor: "#23305e",
  /**
   * Ảnh xem trước khi chia sẻ link (Open Graph / Twitter). Zalo, Facebook, Messenger và
   * LinkedIn đều cần 1200×630 PNG hoặc JPG — không nhận SVG. File nằm ở public/og/,
   * xem public/og/README.md để biết trang nào dùng ảnh nào.
   */
  ogImage: { width: 1200, height: 630 },
  /**
   * Link tải ứng dụng NhàLo. Bỏ tham số theo dõi của nút "Chia sẻ" trên store
   * (`pcampaignid`, `l=vi`) — chúng chỉ phục vụ việc đo nguồn chia sẻ, không nên nằm trong
   * link cố định trên site. Phần slug trong URL App Store không ảnh hưởng, Apple phân giải
   * theo `id`.
   */
  nhaloStores: {
    ios: {
      url: "https://apps.apple.com/vn/app/nh%C3%A0lo/id6812593676",
      appId: "6812593676",
    },
    android: {
      url: "https://play.google.com/store/apps/details?id=com.townsoftvina.biztown.nhalo",
      packageName: "com.townsoftvina.biztown.nhalo",
    },
  },
  /**
   * Ứng dụng Balheh: bản web (mọi nút "Dùng miễn phí" / "Dùng thử" trên trang /balheh/ mở ở tab
   * mới) và app di động trên store. Link store lấy từ tài liệu sản phẩm
   * (apps/FrontEnd/docs/02-features/15-apps-platform.md).
   */
  balhehAppUrl: "https://balheh.com",
  balhehStores: {
    ios: {
      url: "https://apps.apple.com/us/app/balheh/id6833755581",
      appId: "6833755581",
    },
    android: {
      url: "https://play.google.com/store/apps/details?id=com.balheh.app",
      packageName: "com.balheh.app",
    },
  },
  /**
   * Nút "Hỏi qua Zalo" / "Nhắn Messenger" ở đầu trang /nhalo/. Để trống thì nút tạm dẫn tới
   * trang Liên hệ.
   * zalo: link OA dạng https://zalo.me/<id OA>; messenger: https://m.me/<tên fanpage NhàLo>.
   */
  nhaloChat: {
    zalo: "https://zalo.me/3480068870203980748",
    messenger: "https://m.me/1381148068417930",
  },
  /** Zalo OA Chinchu — nút "Nhắn Zalo Chinchu" và mã QR ở trang /chinchu/. */
  chinchuZalo: "https://zalo.me/2800846254705143299",
  /**
   * Mạng xã hội NhàLo (icon ở chân trang). Để trống thì icon vẫn hiện nhưng không bấm được —
   * điền link kênh thật khi có.
   */
  nhaloSocial: {
    facebook: "https://www.facebook.com/1381148068417930",
    zalo: "https://zalo.me/3480068870203980748",
    youtube: "https://www.youtube.com/@nhaloapp",
    tiktok: "https://www.tiktok.com/@biztownofficial",
  },
  /**
   * Mạng xã hội ở chân trang BizTown: Facebook và YouTube là kênh riêng của BizTown; Zalo OA và
   * TikTok (@biztownofficial) dùng chung với NhàLo.
   */
  biztownSocial: {
    facebook: "https://www.facebook.com/profile.php?id=61596238779846",
    zalo: "https://zalo.me/3480068870203980748",
    youtube: "https://www.youtube.com/channel/UCZRbr54Uejxr2jRfwd8t9Xw",
    tiktok: "https://www.tiktok.com/@biztownofficial",
  },
  /**
   * Thông tin pháp nhân, dùng cho JSON-LD Organization (src/lib/structured-data.ts). Tách
   * từng phần thay vì một chuỗi địa chỉ để khai đúng schema.org/PostalAddress.
   *
   * sameAs: địa chỉ các trang mạng xã hội chính thức — tín hiệu xác thực thực thể khá mạnh
   * với Google. Hiện chưa có trang thật nên để rỗng; điền vào đây là JSON-LD tự có ngay.
   */
  company: {
    legalName: { vi: "Công ty TNHH Townsoft Vina", en: "Townsoft Vina Co., Ltd." },
    taxId: "0109151007",
    streetAddress: "6, Ngõ 7 Lê Đức Thọ",
    addressLocality: "Từ Liêm",
    addressRegion: "Hà Nội",
    addressCountry: "VN",
    sameAs: [] as string[],
  },
} as const;
