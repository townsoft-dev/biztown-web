import type { BalhehContent } from "@/content/balheh-types";

/**
 * Balheh 페이지 — 한국어. Chỉ trang Balheh có bản tiếng Hàn (xem BALHEH_LOCALES trong
 * src/i18n/config.ts). Như bản VI/EN: nhãn giao diện app (trạng thái thẻ, menu khi hover, tên
 * kênh) giữ tiếng Anh như app thật, chỉ dịch nội dung do người dùng nhập.
 */
export const BALHEH: BalhehContent = {
  header: {
    menu: [
      { label: "기능", to: "features" },
      { label: "미션", to: "mission" },
      { label: "관리", to: "manage" },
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
    title: { lead: "팀 전체가 ", kw: "하나의 프로젝트에서" },
    lead: "보드에서 업무를 배정하고, 채널에서 대화하고, 위키에 문서를 남기세요. 세 가지가 한곳에 모여 서로 연결됩니다.",
    cta: "무료로 시작하기",
    consult: "상담 받기",
    note: "웹 또는 iOS·Android 앱에서 사용 · 이메일, Google, Microsoft로 로그인",
    chaptersLabel: "Balheh 데모",
    pauseLabel: "일시정지",
    playLabel: "재생",
    chapters: ["업무 보드", "팀 채팅", "문서 위키", "진행 상황 확인"],
  },
  strip: {
    label: "따로 쓰던 세 가지 도구를 하나로",
    items: ["업무 관리 앱", "그룹 채팅", "문서 폴더"],
  },
  features: {
    tag: "Balheh 사용 방식",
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
    lead: "분석, 알림, 최근 활동, 프로젝트 설정, 연결된 문서, 화상 회의.",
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
      {
        screen: "meet",
        label: "화상 회의",
        title: "채널, 스레드, 캘린더 일정에서 바로 화상 회의",
        points: [
          "지금 시작하거나 예약하기, 선택한 사람만 참여 가능",
          "화면 공유, 손 들기, 배경 흐림 또는 변경",
          "호스트는 음소거, 내보내기, 전체 회의 종료 가능",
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
  mission: {
    tag: "미션",
    title: { lead: "Balheh를 만든 이유", kw: "" },
    lead: "팀은 모두가 같은 그림을 볼 때 가장 잘 일합니다. 무엇을 하고 있는지, 누가 하고 있는지, 문서는 어디 있는지.",
    mission: {
      label: "미션",
      text: "팀의 업무, 대화, 문서를 한곳에 모아 누구도 세 개의 앱을 오가며 정보를 찾지 않게 합니다.",
    },
    vision: {
      label: "비전",
      text: "중소 규모 팀이 가장 먼저 찾는 공동 작업 공간이 되는 것. 첫날부터 쉽고, 교육이 필요 없습니다.",
    },
    goals: {
      label: "목표",
      items: [
        "따로 노는 세 가지 도구 대신 하나의 프로젝트",
        "새 멤버도 첫날부터 업무를 파악",
        "모든 결정이 관련 업무와 문서에 연결된 채로 남음",
      ],
    },
    compare: {
      before: "이전",
      after: "Balheh와 함께",
      hint: "슬라이더를 끌어 비교해 보세요",
      tools: [
        { name: "업무 관리 앱", rows: ["홈페이지 수정", "고객에게 데모 보내기"] },
        { name: "그룹 채팅", rows: ["최신 파일 어디 있어요?", "이건 누가 맡았죠?"] },
        { name: "문서 폴더", rows: ["견적서-최종-v3.docx", "견적서-최종-v4.docx"] },
      ],
      sticky: "제품 사진 누가 맡았는지 다시 물어보기!",
    },
  },
  manage: {
    tag: "관리",
    title: { lead: "팀이 원활하게 돌아가는 데 필요한 모든 것", kw: "" },
    cards: [
      {
        title: "진행 상황 확인",
        desc: "오늘 할 일을 보는 개인 대시보드, 보드별 진행 상황을 보는 프로젝트 대시보드, 관리자를 위한 분석까지.",
        link: { label: "무료로 시작하기", to: "download" },
      },
      {
        title: "캘린더와 알림",
        desc: "개인, 회사, 프로젝트 일정에 화상 회의를 붙일 수 있습니다. 알림은 앱, 브라우저, 이메일로 받고, 이메일은 즉시, 모아서, 또는 받지 않기 중에서 고를 수 있습니다.",
        link: { label: "시작 방법 보기", to: "start" },
      },
      {
        title: "계정 보안",
        desc: "2단계 인증, Google 또는 Microsoft 로그인, 로그인 세션 목록에서 원하는 기기 로그아웃.",
        link: { label: "보안 관련 질문", to: "faq" },
      },
    ],
  },
  roles: {
    tag: "권한",
    title: { lead: "필요한 사람을 ", kw: "알맞은 권한으로 초대" },
    lead: "모든 프로젝트에 기본 역할 네 가지가 준비되어 있습니다. 프로젝트 소유자는 이를 바탕으로 맞춤 역할을 만들 수 있습니다.",
    invites: [
      {
        strong: "이메일로 초대",
        rest: "하세요. 아직 계정이 없는 사람도 괜찮습니다. 가입하면 권한이 바로 준비되어 있습니다.",
      },
      { strong: "초대 링크", rest: "에 역할을 담아 여러 사람을 한 번에 초대할 수 있습니다." },
      {
        strong: "보드, 채널, 페이지 하나만 초대",
        rest: "할 수도 있습니다. 외부 협력사는 게스트로 초대하세요.",
      },
    ],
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
    lead: "설치할 필요 없이 브라우저에서 바로 실행됩니다. 휴대폰에서는 iOS 또는 Android 앱을 받으세요.",
    steps: [
      {
        title: "이메일로 가입",
        desc: "이메일로 인증 코드를 받거나 Google 또는 Microsoft로 로그인하세요.",
      },
      {
        title: "프로젝트 만들기",
        desc: "이름을 정하고 공개 범위를 고르세요. Main 채팅 채널과 Main 위키 폴더가 준비됩니다.",
      },
      {
        title: "팀 초대",
        desc: "이메일이나 링크로 초대하세요. 멤버는 모든 보드, 위키, Main 채널에 자동으로 들어옵니다.",
      },
      {
        title: "업무 시작",
        desc: "보드와 카드를 만들고, 채널에서 대화하고, 문서를 쓰세요. 모두 같은 프로젝트 안에서.",
      },
    ],
    cta: "첫 프로젝트 만들기",
  },
  download: {
    tag: "체험하기",
    title: { lead: "Balheh를 ", kw: "웹과 휴대폰에서" },
    lead: "balheh.com을 열어 브라우저에서 바로 시작하거나, iPhone·Android용 Balheh 앱을 받으세요. 계정 하나로 두 곳 모두 사용할 수 있습니다.",
    web: {
      title: "웹에서 체험하기",
      desc: "설치가 필요 없습니다. 이메일, Google, Microsoft로 가입하고 첫 프로젝트를 만드세요.",
      points: [
        "보드, 채팅, 위키, 캘린더, 대시보드 모두 포함",
        "이메일이나 링크로 팀 전체 초대",
        "무료로 사용",
      ],
      cta: "balheh.com에서 체험하기",
      host: "balheh.com",
    },
    mobile: {
      title: "모바일 앱 다운로드",
      desc: "언제 어디서나 업무를 확인하고 팀에 답장하세요. 컴퓨터에서 하던 일을 휴대폰에서 바로 이어서 할 수 있습니다.",
      points: [
        "마감 임박 업무 확인, 이동 중에도 카드 업데이트",
        "메시지, 스레드 답장, 메시지로 업무 만들기",
        "새 업무가 생기면 푸시 알림",
      ],
      // Chưa có huy hiệu App Store / Google Play tiếng Hàn chính hãng: tạm dùng bản tiếng Anh.
      store: { prefix: "Balheh 다운로드:", lang: "en" },
    },
  },
  faq: {
    tag: "자주 묻는 질문",
    title: { lead: "자주 묻는 ", kw: "질문" },
    items: [
      {
        q: "업무, 채팅, 문서 앱을 따로 쓰는 것과 무엇이 다른가요?",
        a: "세 가지가 같은 프로젝트 안에 있고 서로 연결됩니다. 메시지는 업무가 되고, 카드에서 스레드가 열리고, 위키 페이지는 카드에 첨부됩니다. 멤버 목록 하나와 권한 설정 하나로 세 가지를 모두 관리합니다.",
      },
      {
        q: "어떤 기기에서 Balheh를 쓸 수 있나요?",
        a: "Balheh는 balheh.com에서 웹 브라우저로 바로 실행되며 설치가 필요 없습니다. 휴대폰에서는 App Store(iPhone) 또는 Google Play(Android)에서 Balheh 앱을 받아 같은 계정으로 로그인하세요.",
      },
      {
        q: "외부 협력사를 프로젝트에 초대할 수 있나요?",
        a: "네. 게스트로 초대하세요. 초대받은 보드, 채널, 페이지만 볼 수 있고 보기 권한만 가집니다.",
      },
      {
        q: "초대할 사람이 아직 계정이 없다면요?",
        a: "그래도 이메일로 초대하세요. 가입 링크가 담긴 메일이 가고, 가입을 마치면 초대할 때 준 권한이 모두 준비되어 있습니다.",
      },
      {
        q: "데이터와 계정은 어떻게 보호되나요?",
        a: "모든 계정에서 인증 앱을 이용한 2단계 인증을 켤 수 있고, Google이나 Microsoft로 로그인할 수 있으며, 로그인 세션을 확인해 낯선 기기를 로그아웃할 수 있습니다. 비밀번호를 바꾸면 다른 세션은 자동으로 로그아웃됩니다. 프로젝트 안에서는 각자 역할에 맞는 내용만 볼 수 있습니다.",
      },
      {
        q: "Balheh에서 화상 회의를 할 수 있나요?",
        a: "네. 채널이나 스레드에서 바로 회의를 시작하거나 캘린더 일정에 화상 회의를 붙일 수 있습니다. 선택한 사람만 들어올 수 있고, 회의실에서는 화면 공유, 손 들기, 채팅, 배경 변경을 쓸 수 있습니다.",
      },
      {
        q: "계정 없이 외부 사람이 프로젝트를 볼 수 있게 공유할 수 있나요?",
        a: "공개 프로젝트라면 가능합니다. 프로젝트 공유 창에서 공개 링크를 켜면, 링크가 있는 누구나 로그인 없이 프로젝트의 보드와 위키를 보기 전용으로 볼 수 있습니다.",
      },
      {
        q: "직원이 퇴사하면 어떻게 되나요?",
        a: "프로젝트 소유자나 관리자가 그 사람을 프로젝트에서 내보내면, 프로젝트의 모든 보드, 채팅 채널, 위키 페이지에 대한 접근 권한이 즉시 사라집니다. 퇴사하는 사람이 프로젝트 소유자라면 떠나기 전에 소유권을 다른 사람에게 넘기세요.",
      },
    ],
  },
  band: {
    tag: "Balheh로 시작하기",
    title: { lead: "오늘 바로 팀 전체를 ", kw: "하나의 프로젝트로", tail: " 모으세요." },
    cta: "무료로 시작하기",
    consult: "설정 도움이 필요하신가요? 전화번호나 이메일을 남겨 주세요:",
    inputLabel: "전화번호 또는 이메일",
    submit: "상담 받기",
  },
  footer: {
    tagline: "업무 보드, 팀 채팅, 문서 위키를 하나의 프로젝트에. Townsoft Vina가 만들었습니다.",
    taxCode: "사업자 번호(MST): 0109151007",
    address: "베트남 하노이 뜨리엠, 레득토 7골목 6번지",
    columns: [
      {
        title: "제품",
        links: [
          { label: "기능", to: { section: "features" } },
          { label: "미션", to: { section: "mission" } },
          { label: "관리", to: { section: "manage" } },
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
          { label: "문의", to: { section: "contact" } },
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
          progress: 40,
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
