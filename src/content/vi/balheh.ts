import type { BalhehContent } from "@/content/balheh-types";

/** Trang Balheh — tiếng Việt, theo HUONG-DAN-WEBSITE.md (23/12/2026) mục 4. */
export const BALHEH: BalhehContent = {
  header: {
    menu: [
      { label: "Giá trị", to: "values" },
      { label: "Tính năng", to: "features" },
      { label: "Phân quyền", to: "roles" },
      { label: "Hướng dẫn", to: "start" },
      { label: "Tải ứng dụng", to: "download" },
      { label: "Hỏi đáp", to: "faq" },
    ],
    menuLabel: "Điều hướng Balheh",
    openMenu: "Mở menu",
    closeMenu: "Đóng menu",
    cta: "Dùng miễn phí",
    biztownLabel: "BizTown — trang chủ",
  },
  hero: {
    title: { lead: "Quản trị ", kw: "một “chạm”" },
    lead: "Công cụ quản lý dự án gom giao việc, chat, tài liệu, lịch và họp video của cả đội về một nơi.",
    cta: "Dùng miễn phí",
    consult: "Nhận tư vấn",
    // Tạm ẩn "máy tính" đến khi có link tải app Windows, macOS, Linux.
    note: [
      "Hiện miễn phí",
      "Dùng ngay trên web, không cần cài đặt",
      "Có app cho iPhone và Android",
    ],
    imageAlt: "Bàn tay chạm vào một ô vuông màu xanh, các ô xung quanh kết nối theo",
  },
  film: {
    eyebrow: "giao việc · chat · tài liệu · lịch · họp video",
    label: "Một chạm",
    chips: [
      { title: "Giao việc", sub: "thẻ mới từ tin nhắn" },
      { title: "Họp review sprint", sub: "mở ngay trong kênh" },
    ],
    shapeAlt: "Ô vuông xanh có dấu tích, sóng lan ra xung quanh",
    clockLabel: "một ngày làm việc",
    chapters: [
      {
        label: "09:00 Giao việc",
        eyebrow: "09:00 · giao việc",
        title: "Mỗi việc nằm\ngọn trong một thẻ",
        desc: "Ai làm, hạn chót, mức ưu tiên, checklist và bình luận đều ở trong thẻ.",
        log: [
          { time: "09:02", text: "Minh giao “Bổ sung bảng phân quyền” cho Hương, hạn thứ Sáu" },
          { time: "09:05", text: "Hương chia thẻ thành 3 việc nhỏ trong checklist" },
        ],
        chips: [
          { title: "Bổ sung bảng phân quyền", sub: "High · Hương · hạn thứ Sáu" },
          { title: "Checklist", sub: "chia thành 3 việc nhỏ" },
        ],
        shapeAlt: "Bảng công việc ba cột",
      },
      {
        label: "10:30 Họp",
        eyebrow: "10:30 · chat và họp video",
        title: "Đang chat thì\nmở họp luôn",
        desc: "Mở phòng họp từ kênh, thread hoặc sự kiện trên lịch. Không cần gửi link sang nơi khác.",
        log: [
          { time: "10:28", text: "Hương: Mọi người vào họp review sprint nhé" },
          { time: "10:30", text: "Phòng họp mở ngay trong kênh, có chia sẻ màn hình" },
        ],
        chips: [
          { title: "Họp review sprint", sub: "Hương, A Ram, Quân, Tình" },
          { title: "Chia sẻ màn hình", sub: "Hương đang trình bày" },
        ],
        shapeAlt: "Bong bóng chat",
      },
      {
        label: "14:00 Tài liệu",
        eyebrow: "14:00 · tài liệu",
        title: "Tài liệu nằm\ncạnh công việc",
        desc: "Gắn trang wiki vào thẻ. Ai mở thẻ cũng thấy tài liệu cần đọc, không phải đi tìm.",
        log: [
          { time: "14:10", text: "Gắn trang wiki “Bảng phân quyền” vào thẻ" },
          { time: "14:12", text: "Tin nhắn trong kênh trở thành một đầu việc mới" },
        ],
        chips: [
          { title: "Bảng phân quyền", sub: "trang wiki, gắn vào thẻ" },
          { title: "Tin nhắn → đầu việc", sub: "#mobile-board" },
        ],
        shapeAlt: "Trang tài liệu",
      },
      {
        label: "17:00 Tiến độ",
        eyebrow: "17:00 · tiến độ",
        title: "Cuối ngày, mở ra\nlà thấy tiến độ",
        desc: "Dashboard dự án cho thấy việc đã xong, việc quá hạn và tiến độ từng bảng.",
        log: [{ time: "17:00", text: "128 việc · hoàn thành 73 (57%) · quá hạn 8" }],
        chips: [
          { title: "Hoàn thành 57%", sub: "73 / 128 việc" },
          { title: "Quá hạn 8", sub: "hiện ngay trên dashboard" },
        ],
        shapeAlt: "Biểu đồ tiến độ đi lên",
      },
    ],
  },
  tryIt: {
    tag: "Bấm thử",
    title: { lead: "Biến một tin nhắn ", kw: "thành việc" },
    lead: "Sửa tin nhắn bên dưới rồi bấm Tạo việc. Thẻ mới giữ liên kết ngược về tin nhắn gốc.",
    channel: "#mobile-board",
    inputLabel: "Tin nhắn trong kênh",
    create: "Tạo việc",
    samples: [
      "Cần bổ sung bảng phân quyền vào trang Balheh trước thứ Sáu.",
      "Gửi bản thiết kế màn đăng nhập cho đội mobile.",
      "Chuẩn bị nội dung họp review sprint thứ Hai.",
    ],
    columns: ["tin nhắn trong kênh", "balheh xử lý", "thẻ trên bảng"],
    author: "Minh",
    steps: ["Tạo đầu việc trên bảng", "Gắn liên kết về tin nhắn gốc", "Báo cho người được giao"],
    empty: "Chưa có thẻ. Bấm Tạo việc.",
    cardStatus: "To do",
    cardMeta: "từ #mobile-board · Minh",
  },
  tools: {
    title: "Năm công cụ, một dự án",
    items: ["Giao việc", "Chat", "Tài liệu", "Lịch", "Họp video"],
    note: "Dùng chung một danh sách thành viên và một bộ quyền.",
    imageAlt: "Năm ô công cụ ghép trên cùng một nền",
  },
  values: {
    tag: "Giá trị",
    items: [
      {
        title: "Quản lý tinh gọn, vận hành tinh tế",
        text: "Mở dashboard là thấy tiến độ, việc quá hạn và cuộc họp sắp tới. Mỗi thẻ việc ghi rõ ai làm, hạn chót và mức ưu tiên.",
        imageAlt:
          "Dashboard dự án: 128 việc, hoàn thành 73 (57%), quá hạn 8, tiến độ của từng bảng và hạn chót sắp tới",
      },
      {
        title: "Tối ưu thời gian, tối giản quy trình",
        text: "Biến tin nhắn thành việc, mở họp ngay trong kênh, gắn tài liệu vào thẻ. Cả đội không phải chép thông tin từ ứng dụng này sang ứng dụng khác.",
        imageAlt:
          "Menu trên một tin nhắn trong kênh chat, chọn Create a Task để biến tin nhắn thành việc trên thẻ",
      },
      {
        title: "All-for-one và One-for-all",
        text: "Mọi công cụ về một dự án. Một dự án cho cả đội, từ người quản lý đến đối tác bên ngoài.",
      },
    ],
    allForOne: "All-for-one",
    oneForAll: "One-for-all",
    graphicAlt:
      "Năm công cụ Giao việc, Chat, Tài liệu, Lịch, Họp video và bốn vai trò Chủ dự án, Quản lý, Thành viên, Khách trong cùng một dự án",
  },
  features: {
    tag: "Tính năng",
    title: { lead: "Từ giao việc đến hoàn thành,", kw: "không rời dự án" },
    lead: "Chọn từng bước để xem Balheh giúp đội của bạn ở đâu.",
    tabs: ["Giao việc", "Trao đổi", "Lưu tài liệu", "Kết nối"],
    screens: [
      {
        title: "Mọi thông tin của một việc nằm gọn trong một thẻ",
        callouts: [
          "Trạng thái thẻ theo cột",
          "Nhãn, người làm, tiến độ, trạng thái",
          "Mô tả, hạn chót, tệp, bình luận",
          "Checklist chia nhỏ đầu việc",
          "Theo dõi thẻ để nhận thông báo",
          "Ưu tiên, độ khó, hạn chót từng việc",
          "Bình luận và @nhắc tên",
        ],
      },
      {
        title: "Trao đổi theo kênh, tạo việc và thread ngay từ tin nhắn",
        callouts: [
          "Kênh của dự án",
          "Thread trong kênh",
          "Gửi tệp",
          "Thread mở từ tin nhắn",
          "Tạo thread, lọc, ghim tin",
          "Tin nhắn thành việc (TASK)",
          "Trả lời trong thread",
          "Gửi tin, emoji, @nhắc tên",
        ],
      },
      {
        title: "Tài liệu dự án ở một nơi, tìm được trong vài giây",
        callouts: [
          "Tìm trong toàn bộ wiki",
          "Từ khoá được tô sáng",
          "Kết quả gom theo từng trang",
          "Mở nhiều tài liệu cùng lúc",
          "Soạn bằng khối: tiêu đề, checklist",
          "Liên kết tới thẻ",
          "Gắn tag, chọn màu",
        ],
      },
    ],
    card: {
      title: "Dựng trang giới thiệu",
      checklist1: "Checklist 001",
      tasks1: [
        { text: "Khung trang và menu", done: true },
        { text: "Phần tính năng", done: true },
        { text: "Bản mobile", done: false, mark: "selected" },
        { text: "Kiểm tra tốc độ", done: false, mark: "alarm" },
      ],
      checklist2: "Checklist 002",
      tasks2: [
        { text: "Viết nội dung hero", done: true },
        { text: "Dịch sang tiếng Anh", done: true },
      ],
      task: "Bản mobile",
      desc: "Hoàn thiện bố cục mobile cho trang giới thiệu, kiểm tra trên iPhone và Android.",
      file: "anh-thiet-ke-mobile.png",
      added: "Thêm 17/04/2026, 7:50",
      comment: "Mình review xong phần menu rồi nhé @Minh",
      writeComment: "Viết bình luận...",
      taskPlaceholder: "Tiêu đề việc....",
    },
    chat: { reply: "Lan xác nhận giúp mình nhé, mình gửi bản cuối trước 17h" },
    search: {
      query: "rà soát dự án",
      results: "Search results (3)",
      groups: [
        {
          name: "Tổng quan dự án",
          count: 2,
          snippets: [
            "{rà soát dự án} để xác định các điểm chưa thống nhất giữa các module và đảm bảo mọi bên đã đồng thuận trước khi triển khai.",
            "Chúng ta cần {rà soát dự án} trước sprint tiếp theo.",
          ],
        },
        {
          name: "Back-end / Tech stack",
          count: 1,
          snippets: ["{rà soát dự án} và cập nhật tài liệu API trước khi bàn giao."],
        },
      ],
      more: [
        { name: "Tài liệu BA", count: 2 },
        { name: "Back-end / Menu Overview", count: 3 },
      ],
    },
    link: {
      stepsLabel: "Các bước kết nối",
      steps: [
        {
          title: "Biến tin nhắn thành việc",
          desc: "Tin nhắn của Minh trong kênh chat trở thành một đầu việc trên thẻ, kèm liên kết ngược về tin nhắn gốc.",
          action: "Tạo việc",
          done: "Đã tạo việc",
        },
        {
          title: "Gắn tài liệu liên quan",
          desc: "Gắn trang wiki “Bảng phân quyền” vào thẻ. Ai mở thẻ cũng thấy tài liệu cần đọc.",
          action: "Gắn tài liệu",
          done: "Đã gắn",
        },
        {
          title: "Mở thread từ thẻ",
          desc: "Tạo thread ngay từ thẻ. Cuộc trao đổi về việc này nằm gọn trong một chỗ và luôn gắn với thẻ.",
          action: "Tạo thread",
          done: "Đã tạo thread",
        },
      ],
      reset: "Xem lại từ đầu",
      msg: "Cần bổ sung bảng phân quyền vào trang Balheh trước thứ Sáu.",
      newTask: "Bổ sung bảng phân quyền",
      from: "từ #mobile board",
      docs: "Tài liệu",
      page: "Bảng phân quyền",
      rel: "Thẻ liên quan:",
      replies: "2 trả lời",
      map: {
        title: "Những liên kết Balheh hỗ trợ",
        rows: [
          ["Thẻ", "Thread chat"],
          ["Tin nhắn", "Đầu việc"],
          ["Thẻ, kênh, thread", "Trang wiki"],
          ["Khối trong trang wiki", "Đầu việc"],
        ],
        note: "Liên kết đi theo quyền trong dự án: mỗi người chỉ mở được nội dung đúng với vai trò của mình.",
      },
    },
  },
  more: {
    tag: "Khám phá thêm",
    title: { lead: "Những màn hình ", kw: "ít ai kể đến", tail: ", nhưng dùng mỗi ngày" },
    lead: "Phân tích, thông báo, hoạt động gần đây, cài đặt dự án và liên kết tài liệu.",
    prevLabel: "Màn hình trước",
    nextLabel: "Màn hình sau",
    tabs: [
      {
        screen: "ana",
        label: "Phân tích",
        title: "Toàn cảnh các dự án bạn quản lý",
        points: [
          "Sức khoẻ dự án, việc theo mức ưu tiên",
          "Xu hướng tạo mới, hoàn thành, quá hạn",
          "Hiệu suất và độ khó việc của từng người",
        ],
      },
      {
        screen: "noti",
        label: "Thông báo",
        title: "Cập nhật gom theo dự án, Board, Chat, Wiki, Lịch và Họp",
        points: [
          "Chỉ xem tin chưa đọc",
          "Đánh dấu đã đọc từng nhóm hoặc tất cả",
          "Xem lại hoạt động trước đó của thẻ",
        ],
      },
      {
        screen: "act",
        label: "Hoạt động gần đây",
        title: "Xem lại những gì vừa diễn ra",
        points: [
          "Hoạt động Board và Wiki tách riêng hai tab",
          "Tìm theo tên dự án, tên bảng; lọc theo dự án",
          "Bấm một dòng để mở lại thẻ hoặc trang wiki",
        ],
      },
      {
        screen: "set",
        label: "Cài đặt dự án",
        title: "Mỗi dự án một cấu hình riêng",
        points: [
          "Trạng thái và hạn chót của dự án",
          "Riêng tư, cộng tác hoặc công khai",
          "Dự án công khai có link chỉ xem, không cần đăng nhập",
        ],
      },
      {
        screen: "links",
        label: "Liên kết tài liệu",
        title: "Tài liệu nối với thẻ, tệp và đường dẫn ngoài",
        points: [
          "Thanh định dạng khi bôi chọn chữ",
          "Gắn thẻ liên quan ngay trong trang",
          "Lưu tệp đính kèm và liên kết ngoài",
        ],
      },
    ],
    shots: {
      projectDesc:
        "Brandsite là trang giới thiệu các sản phẩm của công ty, gồm trang chủ, trang Balheh và trang tuyển dụng. Dự án do ba đội Design, Dev và Content cùng thực hiện, phát hành theo từng giai đoạn.",
      newReply: "Lan xác nhận giúp mình nhé, mình gửi bản cuối trước 17h",
      meeting: "Họp review sprint",
    },
  },
  meeting: {
    tag: "Họp video",
    title: { lead: "Đang chat thì mở họp, ", kw: "không cần gửi link sang nơi khác" },
    lead: "Mở phòng họp từ kênh, thread hoặc sự kiện trên lịch, và chọn đúng người được vào. Trong phòng có chia sẻ màn hình, chat, giơ tay và nền ảo.",
    imageAlt:
      "Phòng họp video Họp review sprint có bốn người, thanh công cụ micro, camera, chia sẻ màn hình, giơ tay và chat",
  },
  mission: {
    tag: "Sứ mệnh",
    title: { lead: "Tại sao Balheh ra đời?", kw: "" },
    mission: {
      label: "Sứ mệnh",
      text: "Đưa công việc, trao đổi và tài liệu của cả đội về một nơi, để không ai phải đi tìm thông tin ở nhiều ứng dụng khác nhau.",
    },
    vision: {
      label: "Tầm nhìn",
      text: "Trở thành không gian làm việc chung quen thuộc của các đội nhỏ và vừa: dễ dùng từ ngày đầu, không cần đào tạo.",
    },
    goals: {
      label: "Mục tiêu",
      items: [
        "Một dự án thay cho nhiều công cụ rời rạc.",
        "Người mới vào dự án nắm được việc ngay ngày đầu.",
        "Mọi quyết định đều gắn với việc và tài liệu liên quan.",
      ],
    },
    imageAlt: "Các công cụ làm việc nằm rời rạc, mỗi thứ một nơi",
  },
  audience: {
    tag: "Dành cho ai",
    title: { lead: "Balheh dành cho ", kw: "đội nào?" },
    items: [
      {
        title: "Agency và marketing",
        text: "Mỗi khách hàng một dự án, mời khách vào xem đúng bảng của họ.",
        imageAlt: "Ảnh minh hoạ một đội agency đang trao đổi quanh bàn làm việc",
      },
      {
        title: "Phần mềm và thiết kế",
        text: "Chia nhỏ việc theo checklist, đặt độ khó và mức ưu tiên, trao đổi ngay trong thread của thẻ.",
        imageAlt: "Ảnh minh hoạ một đội phần mềm và thiết kế đang làm việc",
      },
      {
        title: "Vận hành và hành chính",
        text: "Để quy trình trên wiki, gắn thẳng vào việc cần làm.",
        imageAlt: "Ảnh minh hoạ một đội vận hành và hành chính đang làm việc",
      },
    ],
  },
  manage: {
    tag: "Quản lý",
    title: { lead: "Mọi thứ để đội chạy đều mỗi ngày", kw: "" },
    cards: [
      {
        title: "Theo dõi tiến độ",
        desc: "Dashboard cá nhân cho việc của bạn hôm nay, dashboard dự án cho tiến độ từng bảng.",
        link: { label: "Bắt đầu miễn phí", to: "download" },
      },
      {
        title: "Lịch và thông báo",
        desc: "Sự kiện cá nhân, công ty và dự án. Thông báo trong ứng dụng, trên trình duyệt và qua email; email nhận ngay, theo đợt hay tắt là do bạn chọn.",
        link: { label: "Xem cách bắt đầu", to: "start" },
      },
      {
        title: "Khối lượng & nhịp độ đội",
        desc: "Xem mỗi người đang giữ bao nhiêu việc, đã xong bao nhiêu, quá hạn bao nhiêu và độ khó ra sao. Biểu đồ việc tạo mới, hoàn thành, quá hạn theo thời gian cho thấy đội đang tăng tốc hay chậm lại.",
        link: { label: "Xem màn hình phân tích", to: "more" },
      },
    ],
  },
  roles: {
    tag: "Phân quyền và bảo mật",
    title: { lead: "Mời đúng người, ", kw: "cho đúng quyền" },
    lead: "Bốn vai trò có sẵn cho mỗi dự án. Chủ dự án có thể tạo thêm vai trò riêng dựa trên vai trò gốc.",
    imageAlt: "Danh sách thành viên dự án với vai trò Owner, Manager, Member và Guest",
    security: {
      title: "Bảo mật tài khoản",
      items: [
        "Xác thực hai lớp bằng ứng dụng xác thực",
        "Đăng nhập bằng Google hoặc Microsoft",
        "Xem các phiên đăng nhập, đăng xuất thiết bị lạ",
      ],
      imageAlt: "Bật xác thực hai lớp: quét mã QR bằng ứng dụng xác thực rồi nhập mã sáu số",
    },
    matrix: {
      title: "Quyền theo từng vai trò",
      featureLabel: "Tính năng",
      roles: [
        { name: "Chủ dự án", app: "Owner" },
        { name: "Quản lý", app: "Manager" },
        { name: "Thành viên", app: "Member" },
        { name: "Khách", app: "Guest" },
      ],
      rows: [
        {
          label: "Bảng công việc",
          cells: [
            { level: "full", text: "Mọi bảng" },
            { level: "full", text: "Mọi bảng" },
            { level: "full", text: "Mọi bảng, sửa theo quyền" },
            { level: "limited", text: "Chỉ bảng được mời" },
          ],
        },
        {
          label: "Chat",
          cells: [
            { level: "full", text: "Mọi kênh và thread" },
            { level: "full", text: "Mọi kênh và thread" },
            { level: "full", text: "Kênh Main; kênh khác khi được mời" },
            { level: "limited", text: "Chỉ kênh được mời" },
          ],
        },
        {
          label: "Wiki",
          cells: [
            { level: "full", text: "Toàn quyền" },
            { level: "full", text: "Toàn quyền" },
            { level: "full", text: "Mọi thư mục và trang" },
            { level: "limited", text: "Chỉ trang được mời" },
          ],
        },
        {
          label: "Thành viên",
          cells: [
            { level: "full", text: "Mời, xoá, đổi quyền, tạo vai trò" },
            { level: "full", text: "Mời, xoá, đổi quyền" },
            { level: "limited", text: "Chỉ xem danh sách" },
            { level: "none", text: "Không" },
          ],
        },
        {
          label: "Cài đặt dự án",
          cells: [
            { level: "full", text: "Toàn quyền" },
            { level: "full", text: "Trừ xoá dự án" },
            { level: "none", text: "Không" },
            { level: "none", text: "Không" },
          ],
        },
      ],
    },
  },
  start: {
    tag: "Hướng dẫn",
    title: { lead: "Vào việc ", kw: "trong vài phút" },
    cta: "Tạo dự án miễn phí",
    steps: [
      {
        title: "Đăng ký bằng email",
        desc: "Nhận mã xác minh qua email, hoặc đăng nhập bằng Google, Microsoft.",
      },
      {
        title: "Tạo dự án",
        desc: "Đặt tên, chọn chế độ hiển thị. Kênh chat Main và thư mục wiki Main có sẵn.",
      },
      { title: "Mời thành viên", desc: "Mời bằng email hoặc liên kết." },
      {
        title: "Bắt tay vào việc",
        desc: "Tạo bảng và thẻ, trao đổi trong kênh, viết tài liệu.",
      },
    ],
  },
  // Thẻ "Máy tính" (Windows, macOS, Linux) tạm ẩn đến khi có link tải.
  download: {
    label: "Tải ứng dụng",
    web: {
      title: "Dùng ngay trên web",
      desc: "Không cần cài đặt. Mở balheh.com, đăng ký rồi tạo dự án đầu tiên.",
      cta: "Dùng miễn phí",
      host: "balheh.com",
    },
    mobile: {
      title: "Điện thoại",
      desc: "Xem việc đến hạn, trả lời đồng đội và nhận thông báo khi có việc mới.",
      store: { prefix: "Tải Balheh trên", lang: "vi" },
    },
  },
  faq: {
    tag: "Hỏi đáp",
    title: { lead: "Câu hỏi ", kw: "thường gặp" },
    items: [
      {
        q: "Balheh có mất phí không?",
        a: "Hiện Balheh miễn phí trong giai đoạn đầu. Gói trả phí đang được phát triển.",
      },
      {
        q: "Balheh khác gì so với dùng riêng ứng dụng giao việc, chat và tài liệu?",
        a: "Mọi thứ nằm trong cùng một dự án và liên kết với nhau: tin nhắn thành đầu việc, thẻ mở thẳng thread, trang wiki gắn vào thẻ. Bạn chỉ quản lý một danh sách thành viên và một bộ quyền.",
      },
      {
        // Tạm bỏ Windows, macOS, Linux đến khi có link tải app máy tính.
        q: "Tôi dùng Balheh trên thiết bị nào?",
        a: "Bạn dùng ngay trên trình duyệt tại balheh.com, không cần cài đặt. Nếu muốn dùng ứng dụng, Balheh có bản cho iPhone và Android. Tất cả dùng chung một tài khoản.",
      },
      {
        q: "Có mời đối tác bên ngoài vào dự án được không?",
        a: "Được. Mời họ với vai trò Khách: họ chỉ thấy đúng bảng, kênh hoặc trang được mời và chỉ có quyền xem.",
      },
      {
        q: "Nếu người được mời chưa có tài khoản thì sao?",
        a: "Cứ mời bằng email. Họ nhận thư kèm liên kết đăng ký, và khi đăng ký xong thì mọi quyền đã được mời có sẵn.",
      },
      {
        q: "Dữ liệu và tài khoản được bảo vệ thế nào?",
        a: "Mỗi tài khoản có thể bật xác thực hai lớp, xem các phiên đăng nhập và đăng xuất thiết bị lạ. Khi đổi mật khẩu, các phiên khác tự đăng xuất. Trong dự án, mỗi người chỉ thấy nội dung đúng với vai trò của mình.",
      },
      {
        q: "Có họp video trong Balheh được không?",
        a: "Được. Mở họp ngay trong kênh hoặc thread, hoặc gắn họp video vào sự kiện trên lịch. Chỉ những người được chọn mới vào được phòng.",
      },
      {
        q: "Có chia sẻ dự án cho người ngoài xem mà không cần tài khoản không?",
        a: "Có, với dự án ở chế độ công khai. Ai có link đều xem được bảng và wiki của dự án, chỉ xem, không cần đăng nhập.",
      },
      {
        q: "Khi nhân viên nghỉ việc thì sao?",
        a: "Chủ dự án hoặc Quản lý xoá người đó khỏi dự án, họ mất quyền vào mọi bảng, kênh chat và trang wiki ngay lập tức. Nếu người nghỉ là chủ dự án, hãy chuyển quyền sở hữu trước khi họ rời đi.",
      },
    ],
  },
  band: {
    title: { lead: "Đưa cả đội về một dự án. Chỉ cần ", kw: "một “chạm”", tail: "." },
    cta: "Dùng miễn phí",
    consult:
      "Cần hướng dẫn thiết lập? Để lại số điện thoại hoặc email, Balheh sẽ liên hệ để giúp đội của bạn tạo dự án đầu tiên.",
    inputLabel: "Số điện thoại hoặc email",
    submit: "Nhận tư vấn",
    form: {
      sending: "Đang gửi…",
      sent: "Đã nhận thông tin. Balheh sẽ liên hệ với bạn sớm.",
      invalid: "Vui lòng nhập số điện thoại hoặc email hợp lệ.",
      failed: "Chưa gửi được. Bạn thử lại sau ít phút hoặc gọi 024 7300 7889.",
    },
  },
  footer: {
    tagline:
      "Giao việc, chat, tài liệu, lịch và họp video trong một dự án. Phát triển bởi Townsoft Vina.",
    company: [
      "Công ty TNHH Townsoft Vina",
      "MST 0109151007",
      "6, Ngõ 7 Lê Đức Thọ, Từ Liêm, Hà Nội",
    ],
    hotline: { label: "Hotline", value: "024 7300 7889" },
    email: { label: "Email", value: "biztownofficial@townsoftvina.com" },
    // Link `to: null` chưa có đích nên bị ẩn; điền link khi có (Hướng dẫn sử dụng, Báo lỗi,
    // Điều khoản sử dụng, Bảo vệ dữ liệu).
    columns: [
      {
        title: "Sản phẩm",
        links: [
          { label: "Giá trị", to: { section: "values" } },
          { label: "Tính năng", to: { section: "features" } },
          { label: "Phân quyền", to: { section: "roles" } },
          { label: "Hướng dẫn", to: { section: "start" } },
          { label: "Tải ứng dụng", to: { section: "download" } },
          { label: "NhàLo — quản lý nhà trọ", to: { page: "nhalo" } },
          { label: "Tất cả sản phẩm BizTown", to: { page: "home" } },
        ],
      },
      {
        title: "Hỗ trợ",
        links: [
          { label: "Hỏi đáp", to: { section: "faq" } },
          { label: "Hướng dẫn sử dụng", to: null },
          { label: "Báo lỗi", to: null },
          { label: "Liên hệ BizTown", to: { page: "contact" } },
        ],
      },
      {
        title: "Tài khoản",
        links: [
          { label: "Đăng ký miễn phí", to: { app: true } },
          { label: "Đăng nhập", to: { app: true } },
        ],
      },
      {
        title: "Chính sách",
        links: [
          { label: "Điều khoản sử dụng", to: null },
          { label: "Chính sách bảo mật", to: { app: "privacy" } },
          { label: "Bảo vệ dữ liệu", to: null },
        ],
      },
    ],
    copyright: "© 2026 Balheh, Townsoft Vina",
    trademarks:
      "Apple, logo Apple và App Store là nhãn hiệu của Apple Inc. Google Play và logo Google Play là nhãn hiệu của Google LLC.",
  },
  app: {
    board: {
      cols: ["Cần làm", "Đang làm", "Hoàn thành"],
      cards: [
        {
          col: 0,
          labels: [{ text: "Content", tone: "purple" }],
          title: "Nội dung trang Balheh",
          progress: 38,
          status: "Active",
          checks: "3/8",
          comments: 4,
          files: 2,
          due: "Th 6",
          alarm: true,
          people: ["orange", "purple"],
        },
        {
          col: 0,
          labels: [{ text: "Design", tone: "yellow" }],
          title: "Ảnh chụp màn hình",
          progress: 20,
          status: "Pending",
          checks: "1/5",
          comments: 2,
          files: 1,
          people: ["blue"],
        },
        {
          col: 1,
          labels: [
            { text: "Dev", tone: "red" },
            { text: "Web", tone: "yellow" },
          ],
          title: "Dựng trang giới thiệu",
          progress: 60,
          status: "Active",
          checks: "6/10",
          comments: 12,
          files: 5,
          due: "Hôm qua",
          alarm: true,
          people: ["green", "navy"],
        },
        {
          col: 1,
          labels: [{ text: "Content", tone: "purple" }],
          title: "Bản dịch tiếng Anh",
          progress: 50,
          status: "Active",
          checks: "2/4",
          comments: 3,
          files: 0,
          people: ["purple"],
        },
        {
          col: 2,
          labels: [{ text: "Brand", tone: "green" }],
          title: "Bộ nhận diện Balheh",
          progress: 100,
          status: "Complete",
          checks: "8/8",
          comments: 6,
          files: 9,
          people: ["orange"],
        },
      ],
      newCard: "Viết thông cáo báo chí",
    },
    chat: {
      channels: [
        {
          name: "mobile board",
          threads: [
            { name: "Nhật ký hoạt động", count: 3 },
            { name: "Kiểm thử", count: 5 },
          ],
        },
        {
          name: "front-end board",
          threads: [
            { name: "Trang chủ", count: 2 },
            { name: "Menu", count: 1 },
          ],
        },
        { name: "back-end board", threads: [{ name: "Đăng nhập", count: 1 }] },
      ],
      thread: "Nhật ký hoạt động",
      messages: [
        {
          name: "Dương",
          avatar: "blue",
          time: "09:52",
          text: "Đã cập nhật API cho dashboard, mọi người kiểm tra giúp nhé.",
          task: "Dashboard API",
          reactions: [
            ["👍", 4],
            ["🚀", 2],
          ],
          pinned: true,
        },
        {
          name: "Lan",
          avatar: "green",
          time: "12:12",
          text: "@Minh @Hà bản thiết kế mới đã có trên Wiki.",
          reactions: [],
        },
        {
          name: "Minh",
          avatar: "purple",
          time: "15:11",
          file: "database_update_1010.pdf",
          reactions: [["👍", 3]],
        },
      ],
      people: [
        { name: "Hường", role: "Designer", avatar: "orange" },
        { name: "A Ram", role: "CEO", avatar: "navy" },
        { name: "Quân", role: "Frontend", avatar: "blue" },
        { name: "Tính", role: "Backend", avatar: "green", away: true },
      ],
      hover: [
        "Create a Thread",
        "Create a Task",
        "Pin message",
        "Copy message link",
        "Delete Message",
      ],
      demo: {
        msg: "Chốt lịch ra mắt vào thứ Sáu nhé @Lan",
        task: "Chốt lịch ra mắt",
        taskToast: "Đã tạo task",
        thread: "Lịch ra mắt",
        threadToast: "Đã tạo thread",
        started: "đã tạo thread:",
        oneMessage: "1 tin nhắn",
        meeting: "Họp chốt lịch ra mắt",
        meetingToast: "Đã tạo cuộc họp",
      },
    },
    wiki: {
      tree: [
        {
          name: "Tổng quan dự án",
          pages: ["Danh sách menu", "Công nghệ sử dụng", "Phân chia công việc"],
        },
        { name: "Tài liệu Back-end", pages: ["API", "Cơ sở dữ liệu"] },
        { name: "Tài liệu BA", pages: ["Luồng người dùng"] },
      ],
      tabs: ["Họp khởi động", "Công nghệ sử dụng"],
      crumb: "Tổng quan dự án / Họp khởi động",
      title: "Họp khởi động 08/05",
      desc: "Khởi động dự án Brandsite. Cả đội tham dự.",
      h1: "Nội dung",
      todo1: ["Giới thiệu thành viên", "Rà soát phạm vi dự án"],
      h2: "Việc cần làm",
      todo2: ["@Dream – Thiết kế màn hình onboarding", "@Quân – Dựng khung giao diện trang chủ"],
      rel: "Thẻ liên quan:",
      task: "Trình soạn thảo văn bản",
      owner: "Nguyễn Thúy Hường",
      role: "QA Team Lead",
      created: "08/05/2026",
      edited: "2 giờ trước, Dream",
      demo: {
        page: "Biên bản họp 15/10",
        attend: "Tham dự: Hường, Minh, Lan, Dương",
        dec: "Quyết định",
        todos: ["@Minh – Hoàn thiện bản mobile trước 18/10", "@Lan – Gửi bản dịch tiếng Anh"],
        saved: "Đã lưu",
        just: "Vừa xong",
      },
    },
    dash: {
      summary:
        "Brandsite là trang giới thiệu các sản phẩm của công ty, gồm trang chủ, trang Balheh và trang tuyển dụng. Dự án do ba đội Design, Dev và Content cùng thực hiện, phát hành theo từng giai đoạn.",
      memos: [
        {
          tone: "yellow",
          title: "Kiểm tra bảo mật hàng tuần",
          text: "Rà soát kết quả quét lỗ hổng trước khi phát hành bản Q4. Mọi lỗi mức cao cần xử lý trước thứ Sáu.",
          meta: "13/10 · Nguyễn Thúy Hường",
        },
        {
          tone: "green",
          title: "Họp online với anh Han",
          text: "Thành phần: @Kiều Duy Quân, @Dream · 16/10 14:00 · Kết nối hệ thống EAM",
          meta: "13/10 · Kiều Duy Quân",
        },
      ],
      upcoming: [
        { left: "Còn 1 ngày", title: "Ảnh chụp màn hình sản phẩm" },
        { left: "Còn 2 ngày", title: "Nội dung trang Balheh" },
        { left: "Còn 3 ngày", title: "Bản dịch tiếng Anh" },
      ],
      overdue: [
        { left: "Quá hạn 3 ngày", title: "Dựng trang giới thiệu" },
        { left: "Quá hạn 1 ngày", title: "Kiểm tra tốc độ" },
        { left: "Quá hạn hôm nay", title: "Bản mobile" },
      ],
      demo: {
        title: "Họp review sprint",
        text: "Thứ Sáu 15:00 tại phòng họp 2, cả đội tham dự.",
        toast: "Đã tạo memo",
        just: "Vừa xong",
      },
    },
  },
};
