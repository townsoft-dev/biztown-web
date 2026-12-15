import { siteConfig } from "@/config/site";
import type { ChinchuContent } from "@/content/chinchu-types";
import { NHALO_SECTIONS } from "@/i18n/config";

export const CHINCHU: ChinchuContent = {
  hero: {
    tag: "Chinchu · Web + App · Sắp ra mắt",
    title: "Tìm phòng cho thuê chính chủ, 0đ môi giới",
    lead: "Chinchu giúp người thuê tìm phòng trọ, chung cư mini, căn hộ dịch vụ, nhà nguyên căn trên cả nước. Giá hiển thị đã gồm tiền phòng, phí dịch vụ và gửi 1 xe máy — không phát sinh bất ngờ.",
    bullets: [
      "Giá cố định, đã gồm các khoản phí",
      "Liên hệ thẳng với người đăng tin",
      "0đ môi giới cho người thuê",
      "Hẹn lịch xem phòng ngay trên web",
    ],
    primary: "Nhận tin khi ra mắt",
    secondary: "Chủ nhà? Xem NhàLo",
    note: "Chinchu đang chạy thử. Trang chi tiết sẽ cập nhật khi ra mắt chính thức.",
    visual: {
      search: "Tìm phòng gần nơi làm việc…",
      button: "Tìm phòng",
      chips: ["Dưới 5 triệu", "Chung cư mini", "Khép kín", "Có thang máy", "Giờ giấc tự do"],
      rooms: [
        { title: "Phòng khép kín 25m² · Cầu Giấy", price: "4.200.000 đ/tháng" },
        { title: "Chung cư mini 30m² · Thanh Xuân", price: "5.500.000 đ/tháng" },
        { title: "Căn hộ dịch vụ 1PN · Nam Từ Liêm", price: "7.800.000 đ/tháng" },
      ],
      verified: "Chính chủ · xác minh qua NhàLo",
      note: "Giá hiển thị là chi phí cố định hằng tháng, chưa gồm điện nước. Ảnh minh hoạ.",
    },
  },
  why: {
    tag: "Vì sao chọn Chinchu",
    title: "Phòng thật. Chủ thật. 0đ môi giới.",
    lead: "Tin đăng do chủ nhà đăng trực tiếp trên Chinchu hoặc qua ứng dụng NhàLo — người thuê thấy đúng giá, gọi đúng người.",
    items: [
      {
        icon: "account_balance_wallet",
        title: "Giá đã gồm phí cố định",
        desc: "Tiền phòng, phí dịch vụ, gửi 1 xe máy đã cộng sẵn. Chỉ còn điện nước theo thực tế.",
      },
      {
        icon: "chat",
        title: "Liên hệ thẳng người đăng",
        desc: "Gọi hoặc nhắn trực tiếp chủ nhà, không qua trung gian.",
      },
      {
        icon: "person",
        title: "0đ môi giới",
        desc: "Người thuê không mất phí môi giới khi thuê qua Chinchu.",
      },
      {
        icon: "calendar_month",
        title: "Hẹn xem phòng trên web",
        desc: "Chọn giờ xem phòng ngay trên trang, chủ nhà xác nhận lịch.",
      },
    ],
  },
  price: {
    tag: "Giá minh bạch",
    title: "Nhìn giá là biết tháng này trả bao nhiêu",
    lead: "Chinchu cộng sẵn các khoản cố định vào giá hiển thị. Không còn cảnh đến xem phòng mới biết thêm phí dịch vụ, phí gửi xe.",
    before: {
      label: "Tin đăng thông thường",
      items: [
        "Ghi “3,5 triệu”, đến nơi mới biết thêm phí dịch vụ",
        "Phí gửi xe, wifi, vệ sinh báo sau",
        "Qua môi giới, mất thêm nửa đến 1 tháng tiền phòng",
      ],
    },
    after: {
      label: "Trên Chinchu",
      items: [
        "Giá hiển thị đã gồm tiền phòng, phí dịch vụ, gửi 1 xe máy",
        "Chỉ còn điện, nước tính theo số thực tế",
        "Người thuê không mất phí môi giới",
      ],
    },
    example: {
      title: "Ví dụ: Phòng khép kín 25m² · Cầu Giấy",
      lines: [
        { label: "Tiền phòng", value: "3.500.000 đ" },
        { label: "Phí dịch vụ (rác, wifi, vệ sinh)", value: "500.000 đ" },
        { label: "Gửi 1 xe máy", value: "200.000 đ" },
      ],
      totalLabel: "Giá hiển thị trên Chinchu",
      total: "4.200.000 đ/tháng",
      utilities: "Điện, nước: tính theo số thực tế hằng tháng, chủ nhà ghi rõ đơn giá trong tin.",
    },
  },
  steps: {
    tag: "Cách dùng",
    title: "Tìm được phòng ưng ý trong 3 bước",
    lead: "Không cần tài khoản để xem phòng. Đăng nhập khi muốn lưu phòng hoặc hẹn lịch xem.",
    items: [
      {
        title: "Tìm theo khu vực, trường, giá",
        desc: "Gõ địa điểm hoặc tên trường, chọn loại nhà và mức giá. Lọc nhanh: khép kín, có thang máy, không chung chủ, giờ giấc tự do.",
      },
      {
        title: "Xem kỹ và lưu phòng",
        desc: "Ảnh thật, giá đã gồm phí cố định, tiện ích và nội quy ghi rõ. Lưu lại các phòng ưng ý để so sánh.",
      },
      {
        title: "Hẹn xem, gặp thẳng chủ nhà",
        desc: "Đặt lịch xem phòng ngay trên web hoặc gọi, nhắn trực tiếp người đăng. Không qua môi giới.",
      },
    ],
  },
  types: {
    tag: "Loại hình",
    title: "Đủ loại hình, đúng nhu cầu",
    lead: "Từ phòng trọ cho sinh viên đến căn hộ dịch vụ cho người đi làm, nhà nguyên căn cho gia đình.",
    items: [
      {
        icon: "storefront",
        title: "Phòng trọ",
        desc: "Giá mềm, gần trường, gần chỗ làm. Hợp sinh viên và người mới đi làm.",
        price: "Thường 2–4 triệu/tháng",
      },
      {
        icon: "apartment",
        title: "Chung cư mini",
        desc: "Khép kín, có thang máy, khoá vân tay. Riêng tư hơn phòng trọ.",
        price: "Thường 4–7 triệu/tháng",
      },
      {
        icon: "bolt",
        title: "Căn hộ dịch vụ",
        desc: "Đủ nội thất, có dọn phòng. Xách vali vào ở ngay.",
        price: "Thường 6–12 triệu/tháng",
      },
      {
        icon: "home",
        title: "Nhà nguyên căn",
        desc: "Không chung chủ, nhiều phòng. Hợp gia đình hoặc nhóm bạn.",
        price: "Tuỳ khu vực, diện tích",
      },
    ],
  },
  landlord: {
    kicker: "Chủ nhà có phòng trống?",
    title: "Đăng phòng lên Chinchu chỉ với một nút trong app NhàLo",
    desc: "Miễn phí, không mất phí môi giới. Phòng trống trong NhàLo hiện ngay trên Chinchu cho người thuê tìm.",
    cta: "Tìm hiểu NhàLo",
    safety:
      "An toàn khi thuê: luôn đi xem phòng tận nơi trước khi đặt cọc, không chuyển tiền cho ai trước khi gặp chủ nhà.",
  },
  guide: {
    tag: "Cẩm nang",
    title: "Cẩm nang thuê phòng",
    lead: "Đọc 2 phút trước khi đi xem phòng để không bỏ sót điều gì.",
    readTime: "2 phút đọc · Sắp đăng",
    items: [
      { label: "Đi xem phòng", title: "Đi xem phòng cần kiểm tra những gì?" },
      { label: "Chi phí", title: "Tính tiền cần chuẩn bị khi vào ở" },
      {
        label: "Loại hình",
        title: "Phòng trọ, chung cư mini, căn hộ dịch vụ khác nhau thế nào?",
      },
    ],
  },
  faq: {
    tag: "Hỏi đáp",
    title: "Câu hỏi thường gặp",
    lead: "Chưa thấy câu trả lời? Nhắn Zalo Chinchu, đội ngũ trả lời trong giờ hành chính.",
    items: [
      {
        q: "Chinchu có thu phí người thuê không?",
        a: "Không. Người thuê không mất phí môi giới khi tìm và thuê phòng qua Chinchu.",
      },
      {
        q: "“Giá đã gồm phí cố định” nghĩa là gì?",
        a: "Giá hiển thị đã cộng tiền phòng, phí dịch vụ và gửi 1 xe máy. Điện, nước tính theo số thực tế mỗi tháng.",
      },
      {
        q: "Tin đăng trên Chinchu do ai đăng?",
        a: "Chủ nhà đăng trực tiếp trên Chinchu hoặc qua ứng dụng NhàLo.",
      },
      {
        q: "Khi nào Chinchu ra mắt chính thức?",
        a: "Chinchu đang chạy thử. Để lại liên hệ hoặc nhắn Zalo Chinchu để nhận tin khi ra mắt.",
      },
      {
        q: "Chủ nhà muốn đăng phòng thì làm thế nào?",
        a: "Cài app NhàLo, đánh dấu phòng trống rồi bấm đăng lên Chinchu. Hoàn toàn miễn phí.",
      },
    ],
  },
  zalo: {
    title: "Cần hỏi gì về Chinchu? Nhắn Zalo ngay",
    desc: "Hỏi về phòng, cách tìm phòng hoặc đăng ký nhận tin khi Chinchu ra mắt. Nhắn Zalo OA Chinchu hoặc để lại liên hệ, BizTown gọi lại.",
    zaloCta: "Nhắn Zalo Chinchu",
    contactCta: "Gửi liên hệ",
    qrTitle: "Quét mã để nhắn",
    qrSub: "Zalo OA Chinchu",
    qrAlt: "Mã QR mở Zalo OA Chinchu",
  },
  footer: {
    tagline:
      "Tìm phòng trọ, chung cư mini, căn hộ dịch vụ chính chủ. Giá đã gồm phí cố định, 0đ môi giới cho người thuê.",
    maker: "Một sản phẩm của BizTown, phát triển bởi Townsoft Vina.",
    taxCode: "MST: 0109151007",
    address: "6, Ngõ 7 Lê Đức Thọ, Từ Liêm, Hà Nội",
    social: "Chinchu trên mạng xã hội",
    zaloLabel: "Zalo OA Chinchu",
    columns: [
      {
        title: "Chinchu",
        links: [
          { label: "Vì sao chọn Chinchu", to: { section: "why" } },
          { label: "Giá minh bạch", to: { section: "price" } },
          { label: "Cách tìm phòng", to: { section: "steps" } },
          { label: "Câu hỏi thường gặp", to: { section: "faq" } },
        ],
      },
      {
        title: "Chủ nhà",
        links: [
          { label: "Đăng phòng qua NhàLo", to: { page: "nhalo" } },
          { label: "Tải app NhàLo", to: { page: "nhalo", hash: NHALO_SECTIONS.download } },
        ],
      },
      {
        title: "Hỗ trợ",
        links: [
          { label: "Nhắn Zalo Chinchu", to: { external: siteConfig.chinchuZalo } },
          { label: "Liên hệ BizTown", to: { page: "contact" } },
          { label: "Trung tâm hỗ trợ", to: { page: "support" } },
        ],
      },
    ],
    copyright: "© 2026 Chinchu, Townsoft Vina",
  },
};
