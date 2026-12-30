import type { BalhehSection, PageKey } from "@/i18n/config";

import type { StoreBadge } from "./nhalo-types";

/**
 * Nội dung trang Balheh theo ngôn ngữ (src/content/<locale>/balheh.ts). Thứ tự và câu chữ theo
 * HUONG-DAN-WEBSITE.md (23/12/2026), mục 4; component ở src/components/balheh/ chỉ lo hiển thị.
 */

/**
 * Đích liên kết: một section trong trang, một trang khác của site, ứng dụng Balheh
 * (`{ app: true }` → siteConfig.balhehAppUrl), một trang của ứng dụng (`{ app: "privacy" }` →
 * balheh.com/privacy) — hai loại sau mở tab mới — hoặc chưa có (chữ thường).
 */
export type BalhehLink =
  { section: BalhehSection } | { page: PageKey } | { app: true | "privacy" } | null;

/** Tiêu đề có một cụm chữ tô màu: lead + kw + tail (Figma: Highlighted phrase). */
export type KwTitle = { lead: string; kw: string; tail?: string };

export type BalhehContent = {
  header: {
    menu: { label: string; to: BalhehSection }[];
    menuLabel: string;
    openMenu: string;
    closeMenu: string;
    cta: string;
    biztownLabel: string;
  };
  /** Đầu trang (4.2): chữ bên trái, hình 01-mot-cham bên phải. */
  hero: {
    title: KwTitle;
    lead: string;
    cta: string;
    consult: string;
    /** Dòng nhỏ dưới nút: các ý ngăn bằng dấu "·". */
    note: string[];
    imageAlt: string;
  };
  /** "Phim" đầu trang: màn ghim khi cuộn, chương 0 là đầu trang (hero), bốn chương một ngày làm việc. */
  film: BalhehFilmContent;
  /** Khối "Bấm thử": biến một tin nhắn thành việc. */
  tryIt: BalhehTryContent;
  tools: BalhehToolsContent;
  values: BalhehValuesContent;
  features: BalhehFeaturesContent;
  meeting: BalhehMeetingContent;
  mission: BalhehMissionContent;
  audience: BalhehAudienceContent;
  manage: BalhehManageContent;
  more: BalhehMoreContent;
  roles: BalhehRolesContent;
  start: BalhehStartContent;
  download: BalhehDownloadContent;
  faq: BalhehFaqContent;
  band: BalhehBandContent;
  footer: {
    tagline: string;
    /** Tên công ty, MST, địa chỉ: mỗi phần một mục, hiện mỗi mục một dòng. */
    company: string[];
    hotline: { label: string; value: string };
    email: { label: string; value: string };
    /** Link chưa có đích (`to: null`) bị ẩn, không hiện chữ không bấm được. */
    columns: { title: string; links: { label: string; to: BalhehLink }[] }[];
    copyright: string;
    /** Ghi nhận nhãn hiệu cho nút store chính hãng (theo hướng dẫn của Apple / Google). */
    trademarks: string;
  };
  app: BalhehAppCopy;
};

/** Thẻ công việc: cột, nhãn, tiêu đề, % hoàn thành, trạng thái, checklist, bình luận, đính kèm. */
export type BoardCard = {
  col: 0 | 1 | 2;
  labels: { text: string; tone: LabelTone }[];
  title: string;
  progress: number;
  status: CardStatus;
  checks: string;
  comments: number;
  files: number;
  due?: string;
  alarm?: boolean;
  people: Avatar[];
};

export type LabelTone = "purple" | "yellow" | "red" | "green";
/** Trạng thái thẻ như trong app (dropdown: Active, Complete, Pending). */
export type CardStatus = "Active" | "Pending" | "Complete";
/** Màu avatar trong ứng dụng (file mẫu: c1…c5). */
export type Avatar = "blue" | "orange" | "green" | "purple" | "navy";

/**
 * Chữ trong cửa sổ ứng dụng Balheh (mockup trình duyệt). Giao diện Balheh để tiếng Anh như sản
 * phẩm thật (Create, Add new card…); dữ liệu mẫu (tên thẻ, tin nhắn, trang wiki) theo ngôn ngữ.
 */
export type BalhehAppCopy = {
  board: {
    cols: [string, string, string];
    cards: BoardCard[];
    /** Thẻ mới gõ trong demo. */
    newCard: string;
  };
  chat: {
    channels: { name: string; threads: { name: string; count: number }[] }[];
    thread: string;
    messages: {
      name: string;
      avatar: Avatar;
      time: string;
      text?: string;
      task?: string;
      file?: string;
      reactions: [string, number][];
      pinned?: boolean;
    }[];
    people: { name: string; role: string; avatar: Avatar; away?: boolean }[];
    hover: [string, string, string, string, string];
    /** Demo: tin nhắn gửi đi, task và thread tạo từ tin nhắn đó, rồi mở họp video trong kênh. */
    demo: {
      msg: string;
      task: string;
      taskToast: string;
      thread: string;
      threadToast: string;
      started: string;
      oneMessage: string;
      /** Tên cuộc họp gõ trong hộp New meeting. */
      meeting: string;
      meetingToast: string;
    };
  };
  wiki: {
    tree: { name: string; pages: string[] }[];
    tabs: [string, string];
    crumb: string;
    title: string;
    desc: string;
    h1: string;
    todo1: string[];
    h2: string;
    todo2: string[];
    rel: string;
    task: string;
    owner: string;
    role: string;
    created: string;
    edited: string;
    /** Demo: trang mới gõ trong wiki. */
    demo: {
      page: string;
      attend: string;
      dec: string;
      todos: [string, string];
      saved: string;
      just: string;
    };
  };
  dash: {
    summary: string;
    memos: { tone: "yellow" | "green"; title: string; text: string; meta: string }[];
    upcoming: { left: string; title: string }[];
    overdue: { left: string; title: string }[];
    /** Demo: memo mới. */
    demo: { title: string; text: string; toast: string; just: string };
  };
};

/** "Năm công cụ, một dự án" (4.3): năm ô biểu tượng + hình 03-gom-ve-mot. */
export type BalhehToolsContent = {
  title: string;
  /** Thứ tự: Giao việc, Chat, Tài liệu, Lịch, Họp video. */
  items: [string, string, string, string, string];
  note: string;
  imageAlt: string;
};

/** Một giá trị trong khối "Ba giá trị" (4.4). */
export type BalhehValue = { title: string; text: string; imageAlt?: string };

/**
 * "Ba giá trị" (4.4): ba phần xen kẽ hình và chữ. Giá trị thứ ba dùng hình tự dựng: năm ô công
 * cụ (lấy từ `tools.items`) màu xanh và bốn ô vai trò (lấy từ `roles.matrix.roles`) màu tím.
 */
export type BalhehValuesContent = {
  tag: string;
  items: [BalhehValue, BalhehValue, BalhehValue];
  /** Nhãn hai hàng ô trong hình tự dựng của giá trị thứ ba. */
  allForOne: string;
  oneForAll: string;
  /** Mô tả hình tự dựng cho trình đọc màn hình. */
  graphicAlt: string;
};

/** "Họp video" (4.6): nền đen, hình app-hop-video lớn. */
export type BalhehMeetingContent = {
  tag: string;
  title: KwTitle;
  lead: string;
  imageAlt: string;
};

/** "Balheh dành cho đội nào?" (4.8): ba thẻ ảnh lớn. */
export type BalhehAudienceContent = {
  tag: string;
  title: KwTitle;
  items: [BalhehAudience, BalhehAudience, BalhehAudience];
};

export type BalhehAudience = { title: string; text: string; imageAlt: string };

/**
 * Section "Cách Balheh hoạt động" (Figma: How it works / Flow): 4 bước Giao việc → Trao đổi →
 * Lưu tài liệu → Kết nối. Ba bước đầu là một màn hình Balheh có chú thích; bước cuối là bản thử
 * nối tin nhắn, thẻ và trang wiki. Dữ liệu dùng chung với hero (kênh, tin nhắn, trang wiki) lấy
 * từ `BalhehAppCopy`; ở đây chỉ có phần riêng của section.
 */
export type BalhehFeaturesContent = {
  tag: string;
  /** Hai dòng: `lead` rồi xuống dòng `kw` (Figma không tô cụm chữ ở tiêu đề này). */
  title: KwTitle;
  lead: string;
  /** Nhãn 4 bước trên thanh tiến trình. */
  tabs: [string, string, string, string];
  /** Tiêu đề + chú thích của 3 màn hình (Giao việc, Trao đổi, Lưu tài liệu), theo thứ tự số. */
  screens: [BalhehFeaturesScreen, BalhehFeaturesScreen, BalhehFeaturesScreen];
  /** Màn chi tiết thẻ (bước Giao việc). */
  card: {
    title: string;
    checklist1: string;
    tasks1: BalhehCheckItem[];
    checklist2: string;
    tasks2: BalhehCheckItem[];
    /** Việc đang mở bên phải. */
    task: string;
    desc: string;
    file: string;
    added: string;
    comment: string;
    writeComment: string;
    taskPlaceholder: string;
  };
  /** Màn Channels có thread mở bên phải (bước Trao đổi). */
  chat: { reply: string };
  /** Màn tìm kiếm Wiki (bước Lưu tài liệu). */
  search: {
    query: string;
    results: string;
    /** Đoạn trích: cụm trong {ngoặc nhọn} được tô sáng. */
    groups: { name: string; count: number; snippets: string[] }[];
    more: { name: string; count: number }[];
  };
  /** Bước Kết nối: thử nối tin nhắn → việc, tài liệu → thẻ, thẻ → thread. */
  link: {
    /** Tên vùng các bước (cho trình đọc màn hình). */
    stepsLabel: string;
    steps: [BalhehLinkStep, BalhehLinkStep, BalhehLinkStep];
    reset: string;
    /** Tin nhắn của Minh được biến thành việc. */
    msg: string;
    newTask: string;
    from: string;
    docs: string;
    /** Trang wiki được gắn vào thẻ. */
    page: string;
    rel: string;
    replies: string;
    map: { title: string; rows: [string, string][]; note: string };
  };
};

export type BalhehFeaturesScreen = { title: string; callouts: string[] };

/** Một dòng checklist: chữ, đã xong chưa, dòng đang chọn / có chuông hạn chót. */
export type BalhehCheckItem = { text: string; done: boolean; mark?: "selected" | "alarm" };

export type BalhehLinkStep = { title: string; desc: string; action: string; done: string };

/** Màn hình trong thư viện "Khám phá thêm" (file mẫu: GSHOT). */
export type BalhehMoreScreen = "ana" | "noti" | "act" | "set" | "links" | "meet";

/**
 * Section "Khám phá thêm" (Figma: Section · Khám phá thêm + Explore more / Gallery): 5 tab, mỗi tab
 * một chú thích bên trái và một ảnh chụp ứng dụng bên phải.
 */
export type BalhehMoreContent = {
  tag: string;
  title: KwTitle;
  lead: string;
  prevLabel: string;
  nextLabel: string;
  tabs: {
    screen: BalhehMoreScreen;
    /** Chữ trên nút tab. */
    label: string;
    /** Tiêu đề thẻ chú thích bên trái. */
    title: string;
    points: [string, string, string];
  }[];
  /** Dữ liệu mẫu riêng của các màn hình này (phần còn lại lấy từ BalhehAppCopy). */
  shots: {
    /** Mô tả dự án ở màn Cài đặt; câu đầu được bôi chọn ở màn Liên kết tài liệu. */
    projectDesc: string;
    /** Tin trả lời mới hiện trong bảng thông báo. */
    newReply: string;
    /** Tên cuộc họp video ở màn Họp. */
    meeting: string;
  };
};

/**
 * "Tại sao Balheh ra đời?" (4.7): hình 02-roi-rac một bên, sứ mệnh / tầm nhìn / mục tiêu một bên.
 */
export type BalhehMissionContent = {
  tag: string;
  title: KwTitle;
  mission: { label: string; text: string };
  vision: { label: string; text: string };
  goals: { label: string; items: [string, string, string] };
  imageAlt: string;
};

/**
 * "Mọi thứ để đội chạy đều mỗi ngày" (Figma: Section · Quản lý): ba thẻ, mỗi thẻ một hình minh
 * hoạ ứng dụng (dashboard, lịch + thông báo, xác thực hai lớp) và một liên kết tới section khác.
 * Chữ trong hình minh hoạ để tiếng Anh như sản phẩm thật nên nằm trong component.
 */
export type BalhehManageContent = {
  tag: string;
  /** Figma để vạch Highlight trong suốt ở tiêu đề này nên `kw` rỗng (không tô). */
  title: KwTitle;
  cards: [ManageCard, ManageCard, ManageCard];
};

export type ManageCard = {
  title: string;
  desc: string;
  link: { label: string; to: BalhehSection };
};

/** Một ô trong bảng quyền: đủ quyền (có dấu ✓), giới hạn (chữ thường) hoặc không có quyền. */
export type BalhehPermissionCell = { level: "full" | "limited" | "none"; text: string };

/** Cột vai trò: tên theo ngôn ngữ trang + tên vai trò trong ứng dụng (bỏ trống nếu trùng). */
export type BalhehRoleHead = { name: string; app?: string };

type Four<T> = [T, T, T, T];

/** Section "Phân quyền" (4.10): hình app-thanh-vien + bảng quyền (điện thoại: 4 thẻ). */
export type BalhehRolesContent = {
  tag: string;
  title: KwTitle;
  lead: string;
  imageAlt: string;
  /** Dải "Bảo mật tài khoản" dưới bảng quyền: ba ý + hình bật xác thực hai lớp. */
  security: { title: string; items: [string, string, string]; imageAlt: string };
  matrix: {
    title: string;
    /** Tên cột đầu (tính năng) — chỉ cho trình đọc màn hình. */
    featureLabel: string;
    /** Thứ tự cột: Chủ dự án, Quản lý, Thành viên, Khách. */
    roles: Four<BalhehRoleHead>;
    rows: { label: string; cells: Four<BalhehPermissionCell> }[];
  };
};

/** Section "Hướng dẫn" (4.11) — 4 bước bắt đầu, ngay sau là các thẻ tải ứng dụng. */
export type BalhehStartContent = {
  tag: string;
  title: KwTitle;
  lead?: string;
  /** Thứ tự: đăng ký, tạo dự án, mời thành viên, bắt tay vào việc (mỗi bước một ảnh ứng dụng). */
  steps: [BalhehStartStep, BalhehStartStep, BalhehStartStep, BalhehStartStep];
  /** Nút dưới bốn bước, mở balheh.com. */
  cta: string;
};

export type BalhehStartStep = { title: string; desc: string };

/**
 * Thẻ tải ứng dụng (4.11): bản web (nút mở balheh.com) và app điện thoại (App Store, Google
 * Play). Link ở siteConfig.balhehAppUrl / balhehStores. Thẻ máy tính tạm ẩn đến khi có link tải.
 */
export type BalhehDownloadContent = {
  /** Tiêu đề nhóm thẻ, chỉ cho trình đọc màn hình (khối Hướng dẫn đã có tiêu đề hiển thị). */
  label: string;
  web: { title: string; desc: string; cta: string; host: string };
  mobile: { title: string; desc: string; store: StoreBadge };
};

/** Section Hỏi đáp của trang Balheh (Figma: Section · Hỏi đáp). Câu đầu tiên mở sẵn. */
export type BalhehFaqContent = {
  tag: string;
  title: KwTitle;
  items: { q: string; a: string }[];
};

/**
 * Khối đăng ký cuối trang (4.13). `cta` mở balheh.com ở tab mới; nút "Nhận tư vấn" trên trang
 * cuộn tới đây. Ô nhập gửi về /api/biztown-lead (cùng hộp thư BizTown, tiêu đề ghi Balheh).
 * `inputLabel` vừa là nhãn ẩn vừa là placeholder.
 */
export type BalhehBandContent = {
  title: KwTitle;
  cta: string;
  consult: string;
  inputLabel: string;
  submit: string;
  /** Thông báo sau khi gửi. */
  form: { sending: string; sent: string; invalid: string; failed: string };
};

/** Thẻ kính nổi trên hình hạt sáng: tên + một dòng phụ. */
export type BalhehFilmChip = { title: string; sub: string };

/** Một chương của phim đầu trang (sau chương 0 là đầu trang). */
export type BalhehFilmChapter = {
  /** Nhãn trên thanh chương, vd "09:00 Giao việc". */
  label: string;
  /** Dòng nhỏ kiểu chữ máy phía trên tiêu đề. */
  eyebrow: string;
  /** Tiêu đề, "\n" là xuống dòng. */
  title: string;
  desc: string;
  /** Thẻ nhật ký có giờ. */
  log: { time: string; text: string }[];
  chips: [BalhehFilmChip, BalhehFilmChip];
  /** Mô tả hình hạt sáng cho trình đọc màn hình. */
  shapeAlt: string;
};

export type BalhehFilmContent = {
  /** Dòng nhỏ trên slogan ở chương 0. */
  eyebrow: string;
  /** Nhãn chương 0 trên thanh chương. */
  label: string;
  chips: [BalhehFilmChip, BalhehFilmChip];
  shapeAlt: string;
  /** Nhãn cạnh đồng hồ. */
  clockLabel: string;
  chapters: [BalhehFilmChapter, BalhehFilmChapter, BalhehFilmChapter, BalhehFilmChapter];
};

export type BalhehTryContent = {
  tag: string;
  title: KwTitle;
  lead: string;
  channel: string;
  inputLabel: string;
  create: string;
  samples: [string, string, string];
  /** Nhãn ba ô: tin nhắn, Balheh xử lý, thẻ trên bảng. */
  columns: [string, string, string];
  author: string;
  steps: [string, string, string];
  empty: string;
  cardStatus: string;
  cardMeta: string;
};
