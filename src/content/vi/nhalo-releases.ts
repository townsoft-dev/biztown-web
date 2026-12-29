import type { NhaloReleasesContent } from "../nhalo-releases-types";

export const NHALO_RELEASES: NhaloReleasesContent = {
  tag: "Có gì mới",
  title: { lead: "NhàLo luôn được", mark: "cập nhật miễn phí" },
  lead: "Mỗi bản mới giúp việc quản lý nhà trọ nhẹ nhàng hơn. Cập nhật app trên điện thoại để dùng ngay các tính năng mới.",
  store: { prefix: "Tải trên", lang: "vi" },
  versionLabel: "Bản",
  latest: "Mới nhất",
  upcoming: "Sắp ra mắt",
  releases: [
    {
      version: "0.1.5",
      date: "2026-12-29",
      title: "Gửi hoá đơn tháng sau sớm, có video hướng dẫn ngay trong app",
      points: [
        "Ghi xong chỉ số là tạo và gửi được hoá đơn tháng sau, không phải chờ tới ngày 1. Hạn thanh toán vẫn theo hợp đồng.",
        "Tạo & gửi một hoá đơn: chọn gửi qua Zalo, Email hoặc tự gửi.",
        "Video hướng dẫn ngay trong app: bấm nút ? ở màn đăng nhập, thêm nhà, phòng, cho thuê và Thu tiền.",
        "Nhắc ghi chỉ số và gửi hoá đơn theo hạn thanh toán của từng nhà; các nhà cùng hạn gom vào một thông báo.",
        "Tiện ích chung của nhà có sẵn ở phòng tạo sau; sửa tiện ích nhà thì phòng chưa sửa riêng cũng cập nhật theo.",
      ],
    },
    {
      version: "0.1.4",
      date: "2026-12-24",
      title: "Ghi chỉ số tháng sau ngày nào cũng được",
      points: [
        "Kỳ tháng sau ghi được chỉ số điện nước vào bất kỳ ngày nào trong tháng, không cần chờ tới ngày 25 — hợp với nhà chốt số sớm.",
        "Sửa phòng hiện đủ các khoản phí cố định (wifi, rác, gửi xe…).",
        "Phòng tính giá riêng sửa, thêm, xoá phí ngay khi sửa phòng, không còn bị lặp phí.",
      ],
    },
    {
      version: "0.1.3",
      date: "2026-12-12",
      title: "Ghi bù chỉ số một lượt, hoá đơn rõ số cũ → số mới",
      points: [
        "Thiếu chỉ số nhiều tháng: ghi bù tất cả trên một màn, rõ từng tháng.",
        "Hợp đồng có từ trước khi dùng NhàLo: các tháng cũ không bị tính là còn thiếu.",
        "Hoá đơn ghi rõ số cũ → số mới để người thuê tự kiểm.",
        "Tự gửi hoá đơn: tải ảnh hoặc chép link, gửi qua kênh quen dùng.",
        "Trả phòng gọn hơn, tiền điện nước khớp hoá đơn.",
        "Nhắc kiểm số điện thoại trước khi gửi Zalo, tránh gửi nhầm người.",
      ],
    },
    {
      version: "0.1.2",
      date: "2026-12-05",
      title: "Tính tiền linh hoạt hơn, xuất báo cáo Excel / PDF",
      points: [
        "Người thuê vào hoặc trả phòng giữa tháng: chọn tính đủ tháng hoặc chia theo số ngày ở.",
        "Thêm khoản phát sinh (cộng thêm) hoặc khấu trừ (giảm bớt) ngay khi tạo hoá đơn và khi trả phòng, sửa lại được từng khoản.",
        "Xuất dữ liệu ra Excel và báo cáo tổng hợp PDF, gửi về email hoặc chia sẻ qua Zalo.",
        "Báo trước lịch bảo trì hệ thống.",
      ],
    },
    {
      version: "0.1.1",
      date: "2026-11-20",
      title: "Chụp ảnh đồng hồ, NhàLo tự đọc số điện nước",
      points: [
        "Chụp đồng hồ hoặc chọn ảnh người thuê gửi qua Zalo, AI đọc số và điền sẵn, chủ nhà chỉ cần kiểm lại.",
        "Mất sóng vẫn ghi số được, có mạng NhàLo tự gửi.",
        "Nhắc việc hằng tháng: tới kỳ ghi số, nhà đủ số để tạo hoá đơn, hợp đồng vừa hết hạn.",
        "Cảnh báo khi đơn giá điện cao hơn giá điện sinh hoạt bậc 2 theo biểu giá mới.",
        "Liên hệ NhàLo nhanh qua Zalo ngay trong app.",
      ],
    },
    {
      version: "0.1.0",
      date: "2026-11-03",
      title: "NhàLo ra mắt: quản lý nhà trọ gọn trên điện thoại",
      points: [
        "Quản lý nhà, phòng, người thuê và hợp đồng ở một nơi.",
        "Ghi số điện nước, NhàLo tự tính tiền và tạo hoá đơn.",
        "Gửi hoá đơn cho người thuê qua Zalo và email, kèm mã QR chuyển khoản.",
        "Trả phòng: tự tính tiền cọc hoàn lại hoặc số người thuê còn phải trả.",
        "Thêm người quản lý để cùng trông nhà.",
      ],
    },
  ],
};
