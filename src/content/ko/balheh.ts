import type { BalhehContent } from "@/content/balheh-types";

/**
 * Balheh 페이지 — 한국어. Chỉ trang Balheh có bản tiếng Hàn (xem BALHEH_LOCALES trong
 * src/i18n/config.ts). Như bản VI/EN: nhãn giao diện app (trạng thái thẻ, menu khi hover, tên
 * kênh) giữ tiếng Anh như app thật, chỉ dịch nội dung do người dùng nhập.
 */
export const BALHEH: BalhehContent = {
  header: {
    menu: [
      { label: "가치", to: "values" },
      { label: "기능", to: "features" },
      { label: "권한", to: "roles" },
      { label: "시작하기", to: "start" },
      { label: "앱 다운로드", to: "download" },
      { label: "자주 묻는 질문", to: "faq" },
    ],
    menuLabel: "Balheh 메뉴",
    openMenu: "메뉴 열기",
    closeMenu: "메뉴 닫기",
    cta: "무료로 시작하기",
    biztownLabel: "BizTown — 홈",
  },
  hero: {
    title: { lead: "", kw: "한 번의 “터치”", tail: "로 관리" },
    lead: "업무 배정, 채팅, 문서, 일정, 화상 회의까지 팀 전체의 일을 한곳에 모으는 프로젝트 관리 도구입니다.",
    cta: "무료로 시작하기",
    consult: "상담 받기",
    // 데스크톱 앱은 다운로드 링크가 준비될 때까지 숨김.
    note: ["현재 무료", "웹에서 바로 사용, 설치 필요 없음", "iPhone·Android 앱 제공"],
    imageAlt: "손가락이 파란 둥근 사각형을 누르자 주변 사각형들이 함께 연결되는 모습",
  },
  film: {
    eyebrow: "업무 · 채팅 · 문서 · 캘린더 · 화상 회의",
    label: "한 번의 터치",
    chips: [
      { title: "업무 배정", sub: "메시지에서 만든 새 카드" },
      { title: "스프린트 리뷰", sub: "채널에서 바로 열기" },
    ],
    shapeAlt: "체크 표시가 있는 파란 사각형과 퍼져 나가는 물결",
    clockLabel: "하루 업무",
    chapters: [
      {
        label: "09:00 업무",
        eyebrow: "09:00 · 업무 배정",
        title: "모든 업무를\n카드 하나에",
        desc: "담당자, 마감일, 우선순위, 체크리스트와 댓글이 모두 카드 안에 있습니다.",
        log: [
          { time: "09:02", text: "Minh이 Huong에게 “권한 표 추가”를 금요일 마감으로 배정" },
          { time: "09:05", text: "Huong이 카드를 체크리스트 3개로 나눔" },
        ],
        chips: [
          { title: "권한 표 추가", sub: "High · Huong · 금요일 마감" },
          { title: "체크리스트", sub: "작은 업무 3개로 나눔" },
        ],
        shapeAlt: "3열 업무 보드",
      },
      {
        label: "10:30 회의",
        eyebrow: "10:30 · 채팅과 화상 회의",
        title: "채팅하다가\n바로 회의를",
        desc: "채널, 스레드, 캘린더 일정에서 회의를 엽니다. 다른 곳에 링크를 보낼 필요가 없습니다.",
        log: [
          { time: "10:28", text: "Huong: 스프린트 리뷰 회의에 들어와 주세요" },
          { time: "10:30", text: "채널에서 바로 회의가 열리고 화면 공유도 됩니다" },
        ],
        chips: [
          { title: "스프린트 리뷰", sub: "Huong, A Ram, Quan, Tinh" },
          { title: "화면 공유", sub: "Huong이 발표 중" },
        ],
        shapeAlt: "채팅 말풍선",
      },
      {
        label: "14:00 문서",
        eyebrow: "14:00 · 문서",
        title: "문서는 업무\n바로 옆에",
        desc: "위키 페이지를 카드에 연결하세요. 카드를 여는 사람은 찾지 않아도 읽을 문서를 봅니다.",
        log: [
          { time: "14:10", text: "위키 페이지 “권한 표”를 카드에 연결" },
          { time: "14:12", text: "채널 메시지가 새 업무가 됨" },
        ],
        chips: [
          { title: "권한 표", sub: "카드에 연결된 위키 페이지" },
          { title: "메시지 → 업무", sub: "#mobile-board" },
        ],
        shapeAlt: "문서 페이지",
      },
      {
        label: "17:00 진행 상황",
        eyebrow: "17:00 · 진행 상황",
        title: "하루가 끝나면\n열자마자 진행 상황을",
        desc: "프로젝트 대시보드에서 완료한 업무, 기한이 지난 업무, 보드별 진행 상황을 봅니다.",
        log: [{ time: "17:00", text: "업무 128개 · 완료 73개 (57%) · 지연 8개" }],
        chips: [
          { title: "57% 완료", sub: "업무 73 / 128" },
          { title: "지연 8개", sub: "대시보드에 바로 표시" },
        ],
        shapeAlt: "올라가는 진행 차트",
      },
    ],
  },
  tryIt: {
    tag: "직접 해 보기",
    title: { lead: "메시지를 ", kw: "업무로" },
    lead: "아래 메시지를 고친 뒤 업무 만들기를 누르세요. 새 카드는 원래 메시지로 연결됩니다.",
    channel: "#mobile-board",
    inputLabel: "채널 메시지",
    create: "업무 만들기",
    samples: [
      "금요일 전에 Balheh 페이지에 권한 표를 추가해야 합니다.",
      "로그인 화면 디자인을 모바일 팀에 보내 주세요.",
      "월요일 스프린트 리뷰 안건을 준비해 주세요.",
    ],
    columns: ["채널 메시지", "balheh 처리", "보드의 카드"],
    author: "Minh",
    steps: ["보드에 업무 생성", "원래 메시지로 링크 연결", "담당자에게 알림"],
    empty: "아직 카드가 없습니다. 업무 만들기를 누르세요.",
    cardStatus: "To do",
    cardMeta: "#mobile-board · Minh",
  },
  tools: {
    title: "다섯 가지 도구, 하나의 프로젝트",
    items: ["업무", "채팅", "문서", "일정", "화상 회의"],
    note: "멤버 목록과 권한 설정을 하나로 함께 씁니다.",
    imageAlt: "하나의 바탕 위에 놓인 다섯 개의 도구 타일",
  },
  values: {
    tag: "가치",
    items: [
      {
        title: "간결한 관리, 섬세한 운영",
        text: "대시보드를 열면 진행 상황, 기한이 지난 업무, 다가오는 회의가 한눈에 보입니다. 업무 카드마다 담당자, 마감일, 우선순위가 분명하게 표시됩니다.",
        imageAlt:
          "프로젝트 대시보드: 업무 128개, 완료 73개(57%), 기한 초과 8개, 보드별 진행률과 다가오는 마감",
      },
      {
        title: "시간은 아끼고, 절차는 단순하게",
        text: "메시지를 업무로 바꾸고, 채널에서 바로 회의를 열고, 카드에 문서를 연결하세요. 앱 사이를 오가며 정보를 옮겨 적을 필요가 없습니다.",
        imageAlt: "채팅 메시지 메뉴에서 Create a Task를 골라 메시지를 카드의 업무로 바꾸는 화면",
      },
      {
        title: "All-for-one, One-for-all",
        text: "모든 도구를 하나의 프로젝트에. 관리자부터 외부 파트너까지, 팀 전체를 위한 하나의 프로젝트.",
      },
    ],
    allForOne: "All-for-one",
    oneForAll: "One-for-all",
    graphicAlt:
      "업무, 채팅, 문서, 일정, 화상 회의 다섯 가지 도구와 소유자, 관리자, 멤버, 게스트 네 가지 역할이 하나의 프로젝트에 모인 그림",
  },
  features: {
    tag: "기능",
    title: { lead: "업무 배정부터 완료까지,", kw: "프로젝트 안에서 모두" },
    lead: "단계를 선택해 Balheh가 팀을 어떻게 돕는지 확인하세요.",
    tabs: ["배정", "논의", "문서화", "연결"],
    screens: [
      {
        title: "업무에 관한 모든 것을 카드 하나에",
        callouts: [
          "열(컬럼)로 보는 카드 상태",
          "라벨, 멤버, 진행률, 상태",
          "설명, 마감일, 파일, 댓글",
          "체크리스트로 업무 세분화",
          "카드 구독으로 알림 받기",
          "업무별 우선순위, 난이도, 마감일",
          "댓글과 @멘션",
        ],
      },
      {
        title: "채널에서 대화하고, 메시지를 업무와 스레드로",
        callouts: [
          "프로젝트 채널",
          "채널 안의 스레드",
          "파일 공유",
          "메시지에서 시작한 스레드",
          "새 스레드, 필터, 고정",
          "업무로 바뀐 메시지",
          "스레드에서 답장",
          "보내기, 이모지, @멘션",
        ],
      },
      {
        title: "프로젝트 문서를 한곳에, 몇 초 만에 찾기",
        callouts: [
          "위키 전체 검색",
          "일치하는 부분 강조",
          "페이지별로 묶인 결과",
          "여러 문서를 동시에 열기",
          "블록 편집기: 제목, 체크리스트",
          "카드와 연결",
          "색상 태그",
        ],
      },
    ],
    card: {
      title: "제품 페이지 제작",
      checklist1: "체크리스트 001",
      tasks1: [
        { text: "페이지 틀과 메뉴", done: true },
        { text: "기능 섹션", done: true },
        { text: "모바일 레이아웃", done: false, mark: "selected" },
        { text: "속도 점검", done: false, mark: "alarm" },
      ],
      checklist2: "체크리스트 002",
      tasks2: [
        { text: "히어로 문구 작성", done: true },
        { text: "베트남어 번역", done: true },
      ],
      task: "모바일 레이아웃",
      desc: "제품 페이지의 모바일 레이아웃을 마무리하고 iPhone과 Android에서 테스트합니다.",
      file: "mobile-design.png",
      added: "2026년 4월 17일 오전 7:50 추가",
      comment: "메뉴 섹션 검토 완료 @Minh",
      writeComment: "댓글 쓰기...",
      taskPlaceholder: "업무 제목....",
    },
    chat: { reply: "Lan, 확인 부탁드려요. 최종본은 오후 5시까지 보낼게요" },
    search: {
      query: "프로젝트 검토",
      results: "검색 결과 (3)",
      groups: [
        {
          name: "프로젝트 개요",
          count: 2,
          snippets: [
            "세부 사항을 {프로젝트 검토}하여 모듈 간 남은 불일치를 찾고 모든 관계자의 의견을 맞춥니다.",
            "다음 스프린트 전에 진행 상황을 {프로젝트 검토}해야 합니다.",
          ],
        },
        {
          name: "백엔드 / 기술 스택",
          count: 1,
          snippets: ["인수인계 전에 {프로젝트 검토} 후 API 문서를 업데이트합니다."],
        },
      ],
      more: [
        { name: "BA 문서", count: 2 },
        { name: "백엔드 / 메뉴 개요", count: 3 },
      ],
    },
    link: {
      stepsLabel: "연결 단계",
      steps: [
        {
          title: "메시지를 업무로 만들기",
          desc: "채팅 채널에 올라온 Minh의 메시지가 카드의 업무가 되고, 원래 메시지로 돌아가는 링크도 남습니다.",
          action: "업무 만들기",
          done: "업무 생성됨",
        },
        {
          title: "관련 문서 첨부",
          desc: "위키 페이지 “권한표”를 카드에 첨부합니다. 카드를 연 사람은 무엇을 읽어야 하는지 바로 알 수 있습니다.",
          action: "문서 첨부",
          done: "첨부됨",
        },
        {
          title: "카드에서 스레드 시작",
          desc: "카드에서 바로 스레드를 만듭니다. 이 업무에 관한 대화가 카드와 연결된 채 한곳에 모입니다.",
          action: "스레드 만들기",
          done: "스레드 생성됨",
        },
      ],
      reset: "처음부터",
      msg: "금요일 전에 Balheh 페이지에 권한표를 추가해야 해요.",
      newTask: "권한표 추가",
      from: "#mobile board에서",
      docs: "문서",
      page: "권한표",
      rel: "관련 카드:",
      replies: "답장 2개",
      map: {
        title: "Balheh에서 연결할 수 있는 것",
        rows: [
          ["카드", "채팅 스레드"],
          ["메시지", "업무"],
          ["카드, 채널, 스레드", "위키 페이지"],
          ["위키 페이지의 블록", "업무"],
        ],
        note: "연결은 프로젝트 권한을 따릅니다. 각자 역할이 허용하는 것만 열 수 있습니다.",
      },
    },
  },
  more: {
    tag: "더 알아보기",
    title: { lead: "잘 드러나지 않지만 ", kw: "매일 쓰는", tail: " 화면들" },
    lead: "분석, 알림, 최근 활동, 프로젝트 설정, 문서 연결.",
    prevLabel: "이전 화면",
    nextLabel: "다음 화면",
    tabs: [
      {
        screen: "ana",
        label: "분석",
        title: "관리하는 프로젝트를 한눈에",
        points: [
          "프로젝트 상태와 우선순위별 업무",
          "생성, 완료, 기한 초과 추이",
          "멤버별 성과와 업무 난이도",
        ],
      },
      {
        screen: "noti",
        label: "알림",
        title: "프로젝트, Board, Chat, Wiki, Calendar, Meeting별로 묶인 소식",
        points: [
          "읽지 않은 알림만 보기",
          "그룹 또는 전체를 읽음으로 표시",
          "카드의 이전 활동 보기",
        ],
      },
      {
        screen: "act",
        label: "최근 활동",
        title: "방금 무슨 일이 있었는지 바로 확인",
        points: [
          "Board와 Wiki 활동을 탭으로 구분",
          "프로젝트나 보드 이름으로 검색, 프로젝트별 필터",
          "행을 클릭하면 카드나 위키 페이지가 다시 열림",
        ],
      },
      {
        screen: "set",
        label: "프로젝트 설정",
        title: "프로젝트마다 원하는 방식으로",
        points: [
          "프로젝트 상태와 마감일",
          "비공개, 협업, 공개",
          "공개 프로젝트는 로그인 없이 볼 수 있는 보기 전용 링크 제공",
        ],
      },
      {
        screen: "links",
        label: "연결된 문서",
        title: "카드, 파일, 링크와 이어진 문서",
        points: [
          "텍스트를 선택하면 서식 도구 모음 표시",
          "페이지에서 관련 카드 연결",
          "첨부 파일과 외부 링크 보관",
        ],
      },
    ],
    shots: {
      projectDesc:
        "Brandsite는 회사의 제품 웹사이트로 홈페이지, Balheh 페이지, 채용 페이지로 이루어집니다. 디자인, 개발, 콘텐츠 팀이 함께 만들고 단계별로 공개합니다.",
      newReply: "Lan, 확인 부탁드려요. 최종본은 오후 5시까지 보낼게요",
      meeting: "스프린트 리뷰",
    },
  },
  meeting: {
    tag: "화상 회의",
    title: { lead: "채팅하다가 바로 회의를, ", kw: "다른 곳에 링크를 보낼 필요 없이" },
    lead: "채널, 스레드, 캘린더 일정에서 회의실을 열고 들어올 사람을 직접 고르세요. 회의실에서는 화면 공유, 채팅, 손들기, 가상 배경을 쓸 수 있습니다.",
    imageAlt:
      "네 명이 참여한 화상 회의 ‘스프린트 리뷰’와 마이크, 카메라, 화면 공유, 손들기, 채팅 도구 모음",
  },
  mission: {
    tag: "미션",
    title: { lead: "Balheh를 만든 이유", kw: "" },
    mission: {
      label: "미션",
      text: "팀의 업무, 대화, 문서를 한곳에 모아 누구도 여러 앱을 오가며 정보를 찾지 않도록 합니다.",
    },
    vision: {
      label: "비전",
      text: "중소 규모 팀에게 익숙한 공동 업무 공간이 되는 것: 첫날부터 쉽고, 따로 교육이 필요 없습니다.",
    },
    goals: {
      label: "목표",
      items: [
        "흩어진 여러 도구 대신 하나의 프로젝트.",
        "새로 합류한 사람도 첫날부터 업무를 파악.",
        "모든 결정이 관련 업무와 문서에 연결.",
      ],
    },
    imageAlt: "각자 따로 흩어져 있는 업무 도구들",
  },
  audience: {
    tag: "대상",
    title: { lead: "Balheh는 ", kw: "어떤 팀", tail: "에 맞을까요?" },
    items: [
      {
        title: "에이전시·마케팅",
        text: "고객사마다 프로젝트 하나, 고객은 자기 보드만 보도록 초대하세요.",
        imageAlt: "책상에 둘러앉아 이야기하는 에이전시 팀 일러스트",
      },
      {
        title: "소프트웨어·디자인",
        text: "체크리스트로 업무를 쪼개고 난이도와 우선순위를 정한 뒤, 카드 스레드에서 바로 논의하세요.",
        imageAlt: "일하고 있는 소프트웨어·디자인 팀 일러스트",
      },
      {
        title: "운영·행정",
        text: "업무 절차를 위키에 두고, 해야 할 업무에 바로 연결하세요.",
        imageAlt: "일하고 있는 운영·행정 팀 일러스트",
      },
    ],
  },
  manage: {
    tag: "관리",
    title: { lead: "팀이 원활하게 돌아가는 데 필요한 모든 것", kw: "" },
    cards: [
      {
        title: "진행 상황 확인",
        desc: "오늘 할 일을 보는 개인 대시보드와 보드별 진행 상황을 보는 프로젝트 대시보드.",
        link: { label: "무료로 시작하기", to: "download" },
      },
      {
        title: "캘린더와 알림",
        desc: "개인, 회사, 프로젝트 일정. 알림은 앱, 브라우저, 이메일로 받고, 이메일은 즉시, 모아서, 또는 받지 않기 중에서 고를 수 있습니다.",
        link: { label: "시작 방법 보기", to: "start" },
      },
      {
        title: "팀 업무량과 속도",
        desc: "각자 맡은 업무 수, 완료한 업무, 기한이 지난 업무와 난이도를 한눈에 봅니다. 기간별 생성·완료·지연 업무 차트로 팀이 빨라지는지 느려지는지 알 수 있습니다.",
        link: { label: "분석 화면 보기", to: "more" },
      },
    ],
  },
  roles: {
    tag: "권한과 보안",
    title: { lead: "필요한 사람을 ", kw: "알맞은 권한으로 초대" },
    lead: "모든 프로젝트에 기본 역할 네 가지가 준비되어 있습니다. 프로젝트 소유자는 이를 바탕으로 맞춤 역할을 만들 수 있습니다.",
    imageAlt: "Owner, Manager, Member, Guest 역할이 표시된 프로젝트 멤버 목록",
    security: {
      title: "계정 보안",
      items: [
        "인증 앱을 이용한 2단계 인증",
        "Google 또는 Microsoft로 로그인",
        "로그인 세션을 확인하고 모르는 기기 로그아웃",
      ],
      imageAlt: "2단계 인증 켜기: 인증 앱으로 QR 코드를 스캔한 뒤 6자리 코드 입력",
    },
    matrix: {
      title: "역할별 권한",
      featureLabel: "기능",
      roles: [
        { name: "소유자", app: "Owner" },
        { name: "관리자", app: "Manager" },
        { name: "멤버", app: "Member" },
        { name: "게스트", app: "Guest" },
      ],
      rows: [
        {
          label: "보드",
          cells: [
            { level: "full", text: "모든 보드" },
            { level: "full", text: "모든 보드" },
            { level: "full", text: "모든 보드, 허용된 범위에서 편집" },
            { level: "limited", text: "초대받은 보드만" },
          ],
        },
        {
          label: "채팅",
          cells: [
            { level: "full", text: "모든 채널과 스레드" },
            { level: "full", text: "모든 채널과 스레드" },
            { level: "full", text: "Main 채널, 나머지는 초대 시" },
            { level: "limited", text: "초대받은 채널만" },
          ],
        },
        {
          label: "위키",
          cells: [
            { level: "full", text: "전체 권한" },
            { level: "full", text: "전체 권한" },
            { level: "full", text: "모든 폴더와 페이지" },
            { level: "limited", text: "초대받은 페이지만" },
          ],
        },
        {
          label: "멤버",
          cells: [
            { level: "full", text: "초대, 내보내기, 역할 변경, 역할 생성" },
            { level: "full", text: "초대, 내보내기, 역할 변경" },
            { level: "limited", text: "목록 보기" },
            { level: "none", text: "숨김" },
          ],
        },
        {
          label: "프로젝트 설정",
          cells: [
            { level: "full", text: "전체 권한" },
            { level: "full", text: "프로젝트 삭제 외 전체" },
            { level: "none", text: "숨김" },
            { level: "none", text: "숨김" },
          ],
        },
      ],
    },
  },
  start: {
    tag: "시작하기",
    title: { lead: "몇 분이면 ", kw: "바로 시작" },
    cta: "무료로 프로젝트 만들기",
    steps: [
      {
        title: "이메일로 가입",
        desc: "이메일로 인증 코드를 받거나 Google, Microsoft로 로그인하세요.",
      },
      {
        title: "프로젝트 만들기",
        desc: "이름을 정하고 공개 범위를 고르세요. Main 채팅 채널과 Main 위키 폴더가 준비되어 있습니다.",
      },
      { title: "멤버 초대", desc: "이메일이나 링크로 초대하세요." },
      { title: "업무 시작", desc: "보드와 카드를 만들고, 채널에서 대화하고, 문서를 작성하세요." },
    ],
  },
  // ‘데스크톱’ 카드(Windows, macOS, Linux)는 다운로드 링크가 준비될 때까지 숨김.
  download: {
    label: "앱 다운로드",
    web: {
      title: "웹에서 바로 사용",
      desc: "설치할 필요가 없습니다. balheh.com을 열고 가입한 뒤 첫 프로젝트를 만드세요.",
      cta: "무료로 시작하기",
      host: "balheh.com",
    },
    mobile: {
      title: "휴대폰",
      desc: "마감이 다가온 업무를 확인하고, 동료에게 답하고, 새 업무 알림을 받으세요.",
      store: { prefix: "Balheh 다운로드:", lang: "en" },
    },
  },
  faq: {
    tag: "자주 묻는 질문",
    title: { lead: "자주 묻는 ", kw: "질문" },
    items: [
      {
        q: "Balheh는 유료인가요?",
        a: "Balheh는 초기 단계 동안 무료입니다. 유료 요금제는 준비 중입니다.",
      },
      {
        q: "업무, 채팅, 문서 앱을 따로 쓰는 것과 무엇이 다른가요?",
        a: "모든 것이 하나의 프로젝트 안에서 서로 연결됩니다. 메시지는 업무가 되고, 카드는 바로 스레드를 열고, 위키 페이지는 카드에 연결됩니다. 멤버 목록과 권한 설정도 하나만 관리하면 됩니다.",
      },
      {
        q: "어떤 기기에서 Balheh를 쓸 수 있나요?",
        a: "balheh.com에서 브라우저로 바로 쓸 수 있고 설치는 필요 없습니다. 앱을 원하시면 iPhone과 Android용 앱이 있습니다. 모두 같은 계정을 씁니다.",
      },
      {
        q: "외부 파트너를 프로젝트에 초대할 수 있나요?",
        a: "네. 게스트 역할로 초대하면 초대받은 보드, 채널, 페이지만 볼 수 있고 보기 권한만 가집니다.",
      },
      {
        q: "초대할 사람이 아직 계정이 없으면요?",
        a: "그대로 이메일로 초대하세요. 가입 링크가 담긴 메일을 받고, 가입을 마치면 초대받은 모든 권한이 이미 준비되어 있습니다.",
      },
      {
        q: "데이터와 계정은 어떻게 보호되나요?",
        a: "모든 계정에서 2단계 인증을 켜고, 로그인 세션을 확인하고, 낯선 기기를 로그아웃할 수 있습니다. 비밀번호를 바꾸면 다른 세션은 자동으로 로그아웃됩니다. 프로젝트 안에서는 각자 역할에 맞는 내용만 보입니다.",
      },
      {
        q: "Balheh에서 화상 회의를 할 수 있나요?",
        a: "네. 채널이나 스레드에서 바로 회의를 열거나, 캘린더 일정에 화상 회의를 붙일 수 있습니다. 선택한 사람만 회의실에 들어올 수 있습니다.",
      },
      {
        q: "계정이 없는 외부 사람에게 프로젝트를 보여 줄 수 있나요?",
        a: "공개로 설정한 프로젝트라면 가능합니다. 링크가 있는 누구나 로그인 없이 프로젝트의 보드와 위키를 볼 수 있으며, 보기만 가능합니다.",
      },
      {
        q: "직원이 퇴사하면 어떻게 하나요?",
        a: "프로젝트 소유자나 관리자가 그 사람을 프로젝트에서 내보내면, 모든 보드, 채팅 채널, 위키 페이지에 대한 권한이 즉시 사라집니다. 퇴사자가 프로젝트 소유자라면 떠나기 전에 소유권을 넘겨 주세요.",
      },
    ],
  },
  band: {
    title: { lead: "팀 전체를 하나의 프로젝트로. ", kw: "한 번의 “터치”", tail: "면 충분합니다." },
    cta: "무료로 시작하기",
    consult:
      "설정 도움이 필요하신가요? 전화번호나 이메일을 남겨 주시면 Balheh가 연락드려 첫 프로젝트 만들기를 도와드립니다.",
    inputLabel: "전화번호 또는 이메일",
    submit: "상담 받기",
    form: {
      sending: "보내는 중…",
      sent: "정보를 받았습니다. Balheh가 곧 연락드리겠습니다.",
      invalid: "올바른 전화번호나 이메일을 입력해 주세요.",
      failed: "전송하지 못했습니다. 잠시 후 다시 시도하시거나 +84 24 7300 7889로 전화해 주세요.",
    },
  },
  footer: {
    tagline: "업무, 채팅, 문서, 일정, 화상 회의를 하나의 프로젝트에. Townsoft Vina가 만들었습니다.",
    company: [
      "Townsoft Vina Co., Ltd.",
      "사업자 번호 0109151007",
      "6, Lane 7 Le Duc Tho, Tu Liem, Hanoi",
    ],
    hotline: { label: "대표 전화", value: "+84 24 7300 7889" },
    email: { label: "이메일", value: "biztownofficial@townsoftvina.com" },
    // `to: null` 링크는 아직 연결할 곳이 없어 숨깁니다.
    columns: [
      {
        title: "제품",
        links: [
          { label: "가치", to: { section: "values" } },
          { label: "기능", to: { section: "features" } },
          { label: "권한", to: { section: "roles" } },
          { label: "시작하기", to: { section: "start" } },
          { label: "앱 다운로드", to: { section: "download" } },
          { label: "NhàLo — 임대 관리 (영문)", to: { page: "nhalo" } },
          { label: "BizTown 전체 제품 (영문)", to: { page: "home" } },
        ],
      },
      {
        title: "지원",
        links: [
          { label: "자주 묻는 질문", to: { section: "faq" } },
          { label: "사용 가이드", to: null },
          { label: "버그 신고", to: null },
          { label: "BizTown 문의 (영문)", to: { page: "contact" } },
        ],
      },
      {
        title: "계정",
        links: [
          { label: "무료 가입", to: { app: true } },
          { label: "로그인", to: { app: true } },
        ],
      },
      {
        title: "정책",
        links: [
          { label: "이용약관", to: null },
          { label: "개인정보 처리방침", to: { app: "privacy" } },
          { label: "데이터 보호", to: null },
        ],
      },
    ],
    copyright: "© 2026 Balheh, Townsoft Vina",
    trademarks:
      "Apple, Apple 로고, App Store는 Apple Inc.의 상표입니다. Google Play와 Google Play 로고는 Google LLC의 상표입니다.",
  },
  app: {
    board: {
      cols: ["To do", "In Progress", "Done"],
      cards: [
        {
          col: 0,
          labels: [{ text: "Content", tone: "purple" }],
          title: "Balheh 페이지 문구",
          progress: 38,
          status: "Active",
          checks: "3/8",
          comments: 4,
          files: 2,
          due: "금",
          alarm: true,
          people: ["orange", "purple"],
        },
        {
          col: 0,
          labels: [{ text: "Design", tone: "yellow" }],
          title: "제품 스크린샷",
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
          title: "제품 페이지 제작",
          progress: 60,
          status: "Active",
          checks: "6/10",
          comments: 12,
          files: 5,
          due: "어제",
          alarm: true,
          people: ["green", "navy"],
        },
        {
          col: 1,
          labels: [{ text: "Content", tone: "purple" }],
          title: "베트남어 번역",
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
          title: "Balheh 브랜드 키트",
          progress: 100,
          status: "Complete",
          checks: "8/8",
          comments: 6,
          files: 9,
          people: ["orange"],
        },
      ],
      newCard: "보도자료 작성",
    },
    chat: {
      channels: [
        {
          name: "mobile board",
          threads: [
            { name: "활동 기록", count: 3 },
            { name: "테스트", count: 5 },
          ],
        },
        {
          name: "front-end board",
          threads: [
            { name: "홈페이지", count: 2 },
            { name: "메뉴", count: 1 },
          ],
        },
        { name: "back-end board", threads: [{ name: "로그인 / 로그아웃", count: 1 }] },
      ],
      thread: "활동 기록",
      messages: [
        {
          name: "Duong",
          avatar: "blue",
          time: "09:52",
          text: "대시보드 API 업데이트했어요. 확인 부탁드려요.",
          task: "대시보드 API",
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
          text: "@Minh @Ha 새 디자인을 위키에 올렸어요.",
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
        { name: "Huong", role: "Designer", avatar: "orange" },
        { name: "A Ram", role: "CEO", avatar: "navy" },
        { name: "Quan", role: "Frontend", avatar: "blue" },
        { name: "Tinh", role: "Backend", avatar: "green", away: true },
      ],
      hover: [
        "Create a Thread",
        "Create a Task",
        "Pin message",
        "Copy message link",
        "Delete Message",
      ],
      demo: {
        msg: "출시일은 금요일로 확정해요 @Lan",
        task: "출시일 확정",
        taskToast: "업무 생성됨",
        thread: "출시일",
        threadToast: "스레드 생성됨",
        started: "님이 스레드를 시작했습니다:",
        oneMessage: "메시지 1개",
        meeting: "출시일 확정 회의",
        meetingToast: "회의 생성됨",
      },
    },
    wiki: {
      tree: [
        { name: "프로젝트 개요", pages: ["메뉴 목록", "기술 스택", "업무 분담"] },
        { name: "백엔드 문서", pages: ["API", "데이터베이스"] },
        { name: "BA 문서", pages: ["사용자 흐름"] },
      ],
      tabs: ["킥오프 회의", "기술 스택"],
      crumb: "프로젝트 개요 / 킥오프 회의",
      title: "260508 킥오프 회의",
      desc: "Brandsite 프로젝트 킥오프. 팀 전원 참석.",
      h1: "안건",
      todo1: ["팀 소개", "프로젝트 범위 검토"],
      h2: "실행 항목",
      todo2: ["@Dream – 온보딩 화면 디자인", "@Quan – 홈페이지 UI 기본 틀 구현"],
      rel: "관련 카드:",
      task: "리치 텍스트 편집기 구현",
      owner: "Nguyen Thuy Huong",
      role: "QA 팀장",
      created: "2026년 5월 8일",
      edited: "2시간 전 · Dream",
      demo: {
        page: "10/15 회의록",
        attend: "참석자: Huong, Minh, Lan, Duong",
        dec: "결정 사항",
        todos: ["@Minh – 10/18까지 모바일 레이아웃 완료", "@Lan – 베트남어 번역본 전달"],
        saved: "저장됨",
        just: "방금",
      },
    },
    dash: {
      summary:
        "Brandsite는 회사의 제품 웹사이트로 홈페이지, Balheh 페이지, 채용 페이지로 이루어집니다. 디자인, 개발, 콘텐츠 팀이 함께 만들고 단계별로 공개합니다.",
      memos: [
        {
          tone: "yellow",
          title: "주간 보안 점검",
          text: "4분기 릴리스 전에 취약점 스캔 결과를 검토하세요. 우선순위 높은 문제는 모두 금요일까지 해결해야 합니다.",
          meta: "10월 13일 · Nguyen Thuy Huong",
        },
        {
          tone: "green",
          title: "회의: Han 님과 온라인 미팅",
          text: "참석자: @Kieu Duy Quan, @Dream · 10월 16일 14:00 · EAM 연동",
          meta: "10월 13일 · Kieu Duy Quan",
        },
      ],
      upcoming: [
        { left: "1일 남음", title: "제품 스크린샷" },
        { left: "2일 남음", title: "Balheh 페이지 문구" },
        { left: "3일 남음", title: "베트남어 번역" },
      ],
      overdue: [
        { left: "3일 초과", title: "제품 페이지 제작" },
        { left: "1일 초과", title: "속도 점검" },
        { left: "오늘 마감 초과", title: "모바일 레이아웃" },
      ],
      demo: {
        title: "스프린트 리뷰",
        text: "금요일 오후 3시, 2번 회의실, 팀 전원.",
        toast: "메모 생성됨",
        just: "방금",
      },
    },
  },
};
