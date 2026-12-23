import type { BalhehContent } from "@/content/balheh-types";

/** Balheh page — English (Figma "Balheh · Homepage · VI · 1440", copy from the reference HTML). */
export const BALHEH: BalhehContent = {
  header: {
    menu: [
      { label: "Values", to: "values" },
      { label: "Features", to: "features" },
      { label: "Permissions", to: "roles" },
      { label: "Get started", to: "start" },
      { label: "Get the app", to: "download" },
      { label: "FAQ", to: "faq" },
    ],
    menuLabel: "Balheh navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    cta: "Get it free",
    biztownLabel: "BizTown — home",
  },
  hero: {
    title: { lead: "Manage in ", kw: "one “touch”" },
    lead: "A project management tool that brings your team’s tasks, chat, docs, calendar and video meetings into one place.",
    cta: "Get it free",
    consult: "Get advice",
    // Desktop apps hidden until there is a download link.
    note: [
      "Free for now",
      "Works in your browser, nothing to install",
      "Apps for iPhone and Android",
    ],
    imageAlt: "A hand touching a blue rounded square, with the squares around it connecting",
  },
  film: {
    eyebrow: "tasks · chat · docs · calendar · video meetings",
    label: "One touch",
    chips: [
      { title: "Tasks", sub: "a new card from a message" },
      { title: "Sprint review", sub: "opened right in the channel" },
    ],
    shapeAlt: "A blue square with a check mark, ripples spreading out",
    clockLabel: "one working day",
    chapters: [
      {
        label: "09:00 Tasks",
        eyebrow: "09:00 · tasks",
        title: "Every task fits\nin one card",
        desc: "Assignee, due date, priority, checklist and comments all live in the card.",
        log: [
          { time: "09:02", text: "Minh assigns “Add the permissions table” to Huong, due Friday" },
          { time: "09:05", text: "Huong splits the card into 3 checklist items" },
        ],
        chips: [
          { title: "Add the permissions table", sub: "High · Huong · due Friday" },
          { title: "Checklist", sub: "split into 3 small tasks" },
        ],
        shapeAlt: "A three-column task board",
      },
      {
        label: "10:30 Meeting",
        eyebrow: "10:30 · chat and video",
        title: "Chatting? Start\na meeting right there",
        desc: "Open a meeting from a channel, a thread or a calendar event. No link to send anywhere else.",
        log: [
          { time: "10:28", text: "Huong: Everyone, join the sprint review" },
          { time: "10:30", text: "The meeting opens in the channel, with screen sharing" },
        ],
        chips: [
          { title: "Sprint review", sub: "Huong, A Ram, Quan, Tinh" },
          { title: "Screen sharing", sub: "Huong is presenting" },
        ],
        shapeAlt: "A chat bubble",
      },
      {
        label: "14:00 Docs",
        eyebrow: "14:00 · docs",
        title: "Docs sit right\nnext to the work",
        desc: "Attach a wiki page to a card. Whoever opens the card sees what to read, no searching.",
        log: [
          { time: "14:10", text: "Wiki page “Permissions table” attached to the card" },
          { time: "14:12", text: "A message in the channel becomes a new task" },
        ],
        chips: [
          { title: "Permissions table", sub: "wiki page attached to the card" },
          { title: "Message → task", sub: "#mobile-board" },
        ],
        shapeAlt: "A document page",
      },
      {
        label: "17:00 Progress",
        eyebrow: "17:00 · progress",
        title: "End of day, open it\nand see progress",
        desc: "The project dashboard shows what is done, what is overdue and how each board is going.",
        log: [{ time: "17:00", text: "128 tasks · 73 done (57%) · 8 overdue" }],
        chips: [
          { title: "57% done", sub: "73 / 128 tasks" },
          { title: "8 overdue", sub: "right on the dashboard" },
        ],
        shapeAlt: "A rising progress chart",
      },
    ],
  },
  tryIt: {
    tag: "Try it",
    title: { lead: "Turn a message ", kw: "into a task" },
    lead: "Edit the message below and press Create task. The new card links back to the original message.",
    channel: "#mobile-board",
    inputLabel: "Message in the channel",
    create: "Create task",
    samples: [
      "Add the permissions table to the Balheh page before Friday.",
      "Send the login screen design to the mobile team.",
      "Prepare the agenda for Monday's sprint review.",
    ],
    columns: ["message in the channel", "balheh handles it", "card on the board"],
    author: "Minh",
    steps: [
      "Create a task on the board",
      "Link back to the original message",
      "Notify the assignee",
    ],
    empty: "No card yet. Press Create task.",
    cardStatus: "To do",
    cardMeta: "from #mobile-board · Minh",
  },
  tools: {
    title: "Five tools, one project",
    items: ["Tasks", "Chat", "Docs", "Calendar", "Video meetings"],
    note: "One member list and one set of permissions for all of them.",
    imageAlt: "Five tool tiles set on one shared base",
  },
  values: {
    tag: "Values",
    items: [
      {
        title: "Lean management, refined operations",
        text: "Open the dashboard to see progress, overdue tasks and upcoming meetings. Every task card shows who owns it, the due date and the priority.",
        imageAlt:
          "Project dashboard: 128 tasks, 73 completed (57%), 8 overdue, progress by board and upcoming deadlines",
      },
      {
        title: "Save time, simplify the process",
        text: "Turn messages into tasks, start a meeting right in the channel, attach docs to cards. Nobody has to copy information from one app to another.",
        imageAlt:
          "The menu on a chat message, with Create a Task selected to turn the message into a task on a card",
      },
      {
        title: "All-for-one and One-for-all",
        text: "Every tool in one project. One project for the whole team, from managers to outside partners.",
      },
    ],
    allForOne: "All-for-one",
    oneForAll: "One-for-all",
    graphicAlt:
      "Five tools (Tasks, Chat, Docs, Calendar, Video meetings) and four roles (Owner, Manager, Member, Guest) in one project",
  },
  features: {
    tag: "Features",
    title: { lead: "From assigning work to done,", kw: "without leaving the project" },
    lead: "Pick a step to see where Balheh helps your team.",
    tabs: ["Assign", "Discuss", "Document", "Connect"],
    screens: [
      {
        title: "Everything about a task, in one card",
        callouts: [
          "Card status by column",
          "Labels, members, progress, status",
          "Description, due date, files, comments",
          "Checklists break work down",
          "Watch a card to get notified",
          "Priority, difficulty, due date per task",
          "Comments and @mentions",
        ],
      },
      {
        title: "Talk in channels, turn messages into tasks and threads",
        callouts: [
          "Project channels",
          "Threads in a channel",
          "Share files",
          "Thread started from a message",
          "New thread, filter, pins",
          "Message turned into a task",
          "Reply in the thread",
          "Send, emoji, @mentions",
        ],
      },
      {
        title: "Project docs in one place, found in seconds",
        callouts: [
          "Search the whole wiki",
          "Matches highlighted",
          "Results grouped by page",
          "Open several docs at once",
          "Block editor: headings, checklists",
          "Link to a card",
          "Tags with colors",
        ],
      },
    ],
    card: {
      title: "Build the product page",
      checklist1: "Checklist 001",
      tasks1: [
        { text: "Page frame and menu", done: true },
        { text: "Features section", done: true },
        { text: "Mobile layout", done: false, mark: "selected" },
        { text: "Speed check", done: false, mark: "alarm" },
      ],
      checklist2: "Checklist 002",
      tasks2: [
        { text: "Write hero copy", done: true },
        { text: "Translate to Vietnamese", done: true },
      ],
      task: "Mobile layout",
      desc: "Finish the mobile layout for the product page and test on iPhone and Android.",
      file: "mobile-design.png",
      added: "Added Apr 17, 2026, 7:50AM",
      comment: "Menu section reviewed @Minh",
      writeComment: "Write a comment...",
      taskPlaceholder: "Task title....",
    },
    chat: { reply: "Lan, please confirm — I’ll send the final version by 5 PM" },
    search: {
      query: "review project",
      results: "Search results (3)",
      groups: [
        {
          name: "Project Overview",
          count: 2,
          snippets: [
            "{review project} details, identify any remaining inconsistencies across modules, and ensure all stakeholders are aligned.",
            "We need to {review project} progress before the next sprint starts.",
          ],
        },
        {
          name: "Backend / Tech stack",
          count: 1,
          snippets: ["{review project} and update the API docs before handover."],
        },
      ],
      more: [
        { name: "BA Document", count: 2 },
        { name: "Backend / Menu Overview", count: 3 },
      ],
    },
    link: {
      stepsLabel: "Linking steps",
      steps: [
        {
          title: "Turn a message into a task",
          desc: "Minh’s message in the chat channel becomes a task on the card, with a link back to the original message.",
          action: "Create task",
          done: "Task created",
        },
        {
          title: "Attach a related doc",
          desc: "Attach the “Permission table” wiki page to the card. Anyone who opens the card sees what to read.",
          action: "Attach doc",
          done: "Attached",
        },
        {
          title: "Start a thread from the card",
          desc: "Create a thread right from the card. The whole conversation about this work stays in one place, tied to the card.",
          action: "Create thread",
          done: "Thread created",
        },
      ],
      reset: "Start over",
      msg: "We need to add the permission table to the Balheh page before Friday.",
      newTask: "Add the permission table",
      from: "from #mobile board",
      docs: "Docs",
      page: "Permission table",
      rel: "Related card:",
      replies: "2 replies",
      map: {
        title: "Links Balheh supports",
        rows: [
          ["Card", "Chat thread"],
          ["Message", "Task"],
          ["Card, channel, thread", "Wiki page"],
          ["Block in a wiki page", "Task"],
        ],
        note: "Links follow project permissions: each person can only open what their role allows.",
      },
    },
  },
  more: {
    tag: "Explore more",
    title: { lead: "The screens ", kw: "nobody talks about", tail: ", used every day" },
    lead: "Analytics, notifications, recent activity, project settings and linked docs.",
    prevLabel: "Previous screen",
    nextLabel: "Next screen",
    tabs: [
      {
        screen: "ana",
        label: "Analysis",
        title: "The projects you manage, at a glance",
        points: [
          "Project health and tasks by priority",
          "Created, completed and overdue trends",
          "Each member’s performance and task difficulty",
        ],
      },
      {
        screen: "noti",
        label: "Notifications",
        title: "Updates grouped by project, Board, Chat, Wiki, Calendar and Meeting",
        points: [
          "Show unread only",
          "Mark a group or everything as read",
          "See a card’s previous activity",
        ],
      },
      {
        screen: "act",
        label: "Recent activity",
        title: "Catch up on what just happened",
        points: [
          "Board and Wiki activity in separate tabs",
          "Search by project or board name, filter by project",
          "Click a row to reopen the card or wiki page",
        ],
      },
      {
        screen: "set",
        label: "Project settings",
        title: "Each project, set up its own way",
        points: [
          "Project status and due date",
          "Private, collaborative or public",
          "Public projects get a view-only link, no sign-in needed",
        ],
      },
      {
        screen: "links",
        label: "Linked docs",
        title: "Docs connected to cards, files and links",
        points: [
          "Formatting toolbar on selection",
          "Link related cards from the page",
          "Keep attachments and external links",
        ],
      },
    ],
    shots: {
      projectDesc:
        "Brandsite is the company’s product website: the homepage, the Balheh page and the careers page. Design, Dev and Content build it together and release it in phases.",
      newReply: "Lan, please confirm — I’ll send the final version by 5 PM",
      meeting: "Sprint review",
    },
  },
  meeting: {
    tag: "Video meetings",
    title: { lead: "Chatting? Start a meeting ", kw: "without sending a link somewhere else" },
    lead: "Open a meeting room from a channel, a thread or a calendar event, and choose exactly who can join. Inside: screen sharing, chat, raise hand and virtual backgrounds.",
    imageAlt:
      "A video meeting called Sprint review with four people and a toolbar for microphone, camera, screen sharing, raise hand and chat",
  },
  mission: {
    tag: "Mission",
    title: { lead: "Why we built Balheh", kw: "" },
    mission: {
      label: "Mission",
      text: "Bring the team’s work, conversations and docs into one place, so nobody has to hunt for information across different apps.",
    },
    vision: {
      label: "Vision",
      text: "Become the familiar shared workspace for small and mid-sized teams: easy from day one, no training needed.",
    },
    goals: {
      label: "Goals",
      items: [
        "One project instead of many scattered tools.",
        "New members understand the work on their first day.",
        "Every decision is linked to its tasks and docs.",
      ],
    },
    imageAlt: "Work tools scattered apart, each in its own place",
  },
  audience: {
    tag: "Who it’s for",
    title: { lead: "Which teams is Balheh ", kw: "for?" },
    items: [
      {
        title: "Agencies and marketing",
        text: "One project per client; invite clients to see just their own board.",
        imageAlt: "Illustration of an agency team talking around a desk",
      },
      {
        title: "Software and design",
        text: "Break work into checklists, set difficulty and priority, and discuss it in the card’s thread.",
        imageAlt: "Illustration of a software and design team at work",
      },
      {
        title: "Operations and admin",
        text: "Keep processes on the wiki and link them straight to the tasks that need doing.",
        imageAlt: "Illustration of an operations and admin team at work",
      },
    ],
  },
  manage: {
    tag: "Management",
    title: { lead: "Everything your team needs to run smoothly", kw: "" },
    cards: [
      {
        title: "Track progress",
        desc: "A personal dashboard for your work today and a project dashboard for progress by board.",
        link: { label: "Start for free", to: "download" },
      },
      {
        title: "Calendar and notifications",
        desc: "Personal, company and project events. Notifications in the app, in the browser and by email; you choose whether email comes instantly, in batches or not at all.",
        link: { label: "See how to start", to: "start" },
      },
      {
        title: "Team workload & pace",
        desc: "See how many tasks each person holds, how many are done, how many are overdue and how hard they are. A chart of created, completed and overdue tasks over time shows whether the team is speeding up or slowing down.",
        link: { label: "See the analysis screen", to: "more" },
      },
    ],
  },
  roles: {
    tag: "Permissions and security",
    title: { lead: "Invite the right people ", kw: "with the right access" },
    lead: "Four ready-made roles for every project. Project owners can create custom roles based on any of them.",
    imageAlt: "Project member list with Owner, Manager, Member and Guest roles",
    security: {
      title: "Account security",
      items: [
        "Two-factor authentication with an authenticator app",
        "Sign in with Google or Microsoft",
        "See your sign-in sessions and sign out unknown devices",
      ],
      imageAlt:
        "Turning on two-factor authentication: scan the QR code with an authenticator app, then enter the six-digit code",
    },
    matrix: {
      title: "Access by role",
      featureLabel: "Feature",
      roles: [{ name: "Owner" }, { name: "Manager" }, { name: "Member" }, { name: "Guest" }],
      rows: [
        {
          label: "Boards",
          cells: [
            { level: "full", text: "All boards" },
            { level: "full", text: "All boards" },
            { level: "full", text: "All boards, edit as allowed" },
            { level: "limited", text: "Invited boards only" },
          ],
        },
        {
          label: "Chat",
          cells: [
            { level: "full", text: "All channels and threads" },
            { level: "full", text: "All channels and threads" },
            { level: "full", text: "Main channel; others when invited" },
            { level: "limited", text: "Invited channels only" },
          ],
        },
        {
          label: "Wiki",
          cells: [
            { level: "full", text: "Full access" },
            { level: "full", text: "Full access" },
            { level: "full", text: "All folders and pages" },
            { level: "limited", text: "Invited pages only" },
          ],
        },
        {
          label: "Members",
          cells: [
            { level: "full", text: "Invite, remove, change roles, create roles" },
            { level: "full", text: "Invite, remove, change roles" },
            { level: "limited", text: "View the list" },
            { level: "none", text: "Hidden" },
          ],
        },
        {
          label: "Project settings",
          cells: [
            { level: "full", text: "Full access" },
            { level: "full", text: "All except deleting the project" },
            { level: "none", text: "Hidden" },
            { level: "none", text: "Hidden" },
          ],
        },
      ],
    },
  },
  start: {
    tag: "Get started",
    title: { lead: "Up and running ", kw: "in minutes" },
    cta: "Create a project for free",
    steps: [
      {
        title: "Sign up with email",
        desc: "Get a verification code by email, or sign in with Google or Microsoft.",
      },
      {
        title: "Create a project",
        desc: "Name it and choose its visibility. A Main chat channel and a Main wiki folder are ready.",
      },
      { title: "Invite members", desc: "Invite by email or link." },
      { title: "Get to work", desc: "Create boards and cards, talk in channels, write docs." },
    ],
  },
  // The "Desktop" card (Windows, macOS, Linux) is hidden until there is a download link.
  download: {
    label: "Get the app",
    web: {
      title: "Use it on the web",
      desc: "Nothing to install. Open balheh.com, sign up and create your first project.",
      cta: "Get it free",
      host: "balheh.com",
    },
    mobile: {
      title: "Phone",
      desc: "See what’s due, reply to teammates and get notified when there’s new work.",
      store: { prefix: "Get Balheh on", lang: "en" },
    },
  },
  faq: {
    tag: "FAQ",
    title: { lead: "Frequently asked ", kw: "questions" },
    items: [
      {
        q: "Does Balheh cost anything?",
        a: "Balheh is free during its early stage. Paid plans are in development.",
      },
      {
        q: "How is Balheh different from using separate apps for tasks, chat and docs?",
        a: "Everything lives in the same project and links together: messages become tasks, cards open their own thread, wiki pages attach to cards. You manage one member list and one set of permissions.",
      },
      {
        q: "Which devices can I use Balheh on?",
        a: "Use it right in your browser at balheh.com, with nothing to install. If you prefer an app, Balheh has apps for iPhone and Android. They all share one account.",
      },
      {
        q: "Can I invite outside partners to a project?",
        a: "Yes. Invite them as Guests: they only see the boards, channels or pages they are invited to, and they can only view.",
      },
      {
        q: "What if the person I invite doesn’t have an account yet?",
        a: "Invite them by email anyway. They get an email with a sign-up link, and once they sign up, everything they were invited to is ready.",
      },
      {
        q: "How are my data and account protected?",
        a: "Every account can turn on two-factor authentication, see its sign-in sessions and sign out unknown devices. When you change your password, your other sessions are signed out. Inside a project, each person sees only what their role allows.",
      },
      {
        q: "Can we hold video meetings in Balheh?",
        a: "Yes. Start a meeting right in a channel or thread, or attach a video meeting to a calendar event. Only the people you choose can join the room.",
      },
      {
        q: "Can people outside see a project without an account?",
        a: "Yes, for projects set to public. Anyone with the link can view the project’s boards and wiki, view only, without signing in.",
      },
      {
        q: "What happens when someone leaves the company?",
        a: "The project owner or a manager removes them from the project, and they immediately lose access to every board, chat channel and wiki page. If the person leaving is the project owner, transfer ownership before they go.",
      },
    ],
  },
  band: {
    title: {
      lead: "Bring the whole team into one project. It takes ",
      kw: "one “touch”",
      tail: ".",
    },
    cta: "Get it free",
    consult:
      "Want help setting up? Leave your phone number or email and Balheh will get in touch to help your team create its first project.",
    inputLabel: "Phone number or email",
    submit: "Get advice",
    form: {
      sending: "Sending…",
      sent: "Thanks, we got it. Balheh will contact you soon.",
      invalid: "Please enter a valid phone number or email.",
      failed: "That didn’t go through. Please try again in a few minutes or call +84 24 7300 7889.",
    },
  },
  footer: {
    tagline:
      "Tasks, chat, docs, calendar and video meetings in one project. Built by Townsoft Vina.",
    company: [
      "Townsoft Vina Co., Ltd.",
      "Tax code 0109151007",
      "6, Lane 7 Le Duc Tho, Tu Liem, Hanoi",
    ],
    hotline: { label: "Hotline", value: "+84 24 7300 7889" },
    email: { label: "Email", value: "biztownofficial@townsoftvina.com" },
    // Links with `to: null` have no destination yet and are hidden.
    columns: [
      {
        title: "Product",
        links: [
          { label: "Values", to: { section: "values" } },
          { label: "Features", to: { section: "features" } },
          { label: "Permissions", to: { section: "roles" } },
          { label: "Get started", to: { section: "start" } },
          { label: "Get the app", to: { section: "download" } },
          { label: "NhàLo — rental management", to: { page: "nhalo" } },
          { label: "All BizTown products", to: { page: "home" } },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "FAQ", to: { section: "faq" } },
          { label: "User guides", to: null },
          { label: "Report a bug", to: null },
          { label: "Contact BizTown", to: { page: "contact" } },
        ],
      },
      {
        title: "Account",
        links: [
          { label: "Sign up free", to: { app: true } },
          { label: "Sign in", to: { app: true } },
        ],
      },
      {
        title: "Policies",
        links: [
          { label: "Terms of use", to: null },
          { label: "Privacy policy", to: { app: "privacy" } },
          { label: "Data protection", to: null },
        ],
      },
    ],
    copyright: "© 2026 Balheh, Townsoft Vina",
    trademarks:
      "Apple, the Apple logo and App Store are trademarks of Apple Inc. Google Play and the Google Play logo are trademarks of Google LLC.",
  },
  app: {
    board: {
      cols: ["To do", "In Progress", "Done"],
      cards: [
        {
          col: 0,
          labels: [{ text: "Content", tone: "purple" }],
          title: "Balheh page copy",
          progress: 38,
          status: "Active",
          checks: "3/8",
          comments: 4,
          files: 2,
          due: "Fri",
          alarm: true,
          people: ["orange", "purple"],
        },
        {
          col: 0,
          labels: [{ text: "Design", tone: "yellow" }],
          title: "Product screenshots",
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
          title: "Build the product page",
          progress: 60,
          status: "Active",
          checks: "6/10",
          comments: 12,
          files: 5,
          due: "Yesterday",
          alarm: true,
          people: ["green", "navy"],
        },
        {
          col: 1,
          labels: [{ text: "Content", tone: "purple" }],
          title: "Vietnamese translation",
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
          title: "Balheh brand kit",
          progress: 100,
          status: "Complete",
          checks: "8/8",
          comments: 6,
          files: 9,
          people: ["orange"],
        },
      ],
      newCard: "Write the press release",
    },
    chat: {
      channels: [
        {
          name: "mobile board",
          threads: [
            { name: "Activities Log", count: 3 },
            { name: "Testing", count: 5 },
          ],
        },
        {
          name: "front-end board",
          threads: [
            { name: "Homepage", count: 2 },
            { name: "Menu", count: 1 },
          ],
        },
        { name: "back-end board", threads: [{ name: "Login / Logout", count: 1 }] },
      ],
      thread: "Activities Log",
      messages: [
        {
          name: "Duong",
          avatar: "blue",
          time: "09:52",
          text: "Dashboard API is updated — please give it a check.",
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
          text: "@Minh @Ha the new design is up on the Wiki.",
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
        msg: "Let’s lock the launch for Friday @Lan",
        task: "Lock the launch date",
        taskToast: "Task created",
        thread: "Launch date",
        threadToast: "Thread created",
        started: "started a thread:",
        oneMessage: "1 Message",
        meeting: "Launch date sync",
        meetingToast: "Meeting created",
      },
    },
    wiki: {
      tree: [
        { name: "Project Overview", pages: ["Menu list", "Tech Stack", "Task distribution"] },
        { name: "Back-end Document", pages: ["API", "Database"] },
        { name: "BA Document", pages: ["User Flow"] },
      ],
      tabs: ["Kickoff Meeting", "Tech Stack"],
      crumb: "Project Overview / Kickoff Meeting",
      title: "260508 Kickoff Meeting",
      desc: "Project kickoff for Brandsite. Full team attendance.",
      h1: "Agenda",
      todo1: ["Team introductions", "Review project scope"],
      h2: "Action items",
      todo2: ["@Dream – Design onboarding screen", "@Quan – Build the homepage UI shell"],
      rel: "Related card:",
      task: "Implement rich text editor",
      owner: "Nguyen Thuy Huong",
      role: "QA Team Lead",
      created: "May 08, 2026",
      edited: "2h ago · by Dream",
      demo: {
        page: "Meeting notes 10/15",
        attend: "Attendees: Huong, Minh, Lan, Duong",
        dec: "Decisions",
        todos: [
          "@Minh – Finish the mobile layout by 10/18",
          "@Lan – Send the Vietnamese translation",
        ],
        saved: "Saved",
        just: "Just now",
      },
    },
    dash: {
      summary:
        "Brandsite is the company’s product website: the homepage, the Balheh page and the careers page. Design, Dev and Content build it together and release it in phases.",
      memos: [
        {
          tone: "yellow",
          title: "Weekly Security Audit",
          text: "Review the vulnerability scan before the Q4 release. All high-priority issues must be fixed by Friday.",
          meta: "Oct 13 · Nguyen Thuy Huong",
        },
        {
          tone: "green",
          title: "Meeting: Online with Mr. Han",
          text: "Participants: @Kieu Duy Quan, @Dream · Oct 16 14:00 · EAM connection",
          meta: "Oct 13 · Kieu Duy Quan",
        },
      ],
      upcoming: [
        { left: "1 day left", title: "Product screenshots" },
        { left: "2 days left", title: "Balheh page copy" },
        { left: "3 days left", title: "Vietnamese translation" },
      ],
      overdue: [
        { left: "3 days overdue", title: "Build the product page" },
        { left: "1 day overdue", title: "Speed check" },
        { left: "Overdue today", title: "Mobile layout" },
      ],
      demo: {
        title: "Sprint review",
        text: "Friday 3 PM in meeting room 2, whole team.",
        toast: "Memo created",
        just: "Just now",
      },
    },
  },
};
