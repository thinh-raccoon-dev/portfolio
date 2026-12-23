import type { Locale } from '../types/portfolio';

export interface TranslationBundle {
  nav: {
    about: string;
    projects: string;
    skills: string;
    services: string;
    contact: string;
    menuLabel: string;
    closeMenu: string;
    switchToLight: string;
    switchToDark: string;
    switchLang: string;
  };
  hero: {
    availability: string;
    greeting: string;
    headlineLine1: string;
    headlineLine2: string;
    headlineLine3: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaCv: string;
    statProjectsLabel: string;
    statFocusValue: string;
    statFocusLabel: string;
    statModeValue: string;
    statModeLabel: string;
    portraitCaption: string;
    portraitTag: string;
    sealTooltipDark: string;
    sealTooltipLight: string;
    scrollHint: string;
  };
  about: {
    sectionTitle: string;
    manifesto: string;
    storyLead: string;
    storyDetail: string;
    journeyHeading: string;
    certificatesHeading: string;
  };
  projects: {
    sectionTitle: string;
    sectionSubtitle: string;
    flagshipHeading: string;
    flagshipHint: string;
    indexHeading: string;
    indexHint: string;
    tabs: {
      more: string;
      all: string;
      creative: string;
      fullstack: string;
      'media-edtech': string;
    };
    openLive: string;
    viewCode: string;
    inspectDetail: string;
    privateRepoNote: string;
    modalRole: string;
    modalHighlights: string;
    modalStack: string;
    modalClose: string;
  };
  skills: {
    sectionTitle: string;
    sectionSubtitle: string;
    interactiveHint: string;
    proofPrefix: string;
    clearSelection: string;
    emptySelectionHint: string;
    openProjectHint: string;
  };
  services: {
    sectionTitle: string;
    sectionSubtitle: string;
    bookCta: string;
    proofLabel: string;
    workflowHeading: string;
    workflowSubtitle: string;
  };
  contact: {
    sectionTitle: string;
    sectionSubtitle: string;
    channelsHeading: string;
    copyBtn: string;
    copiedLabel: string;
    openBtn: string;
    composerHeading: string;
    composerSubtitle: string;
    intentLabel: string;
    intents: {
      hiring: string;
      landing: string;
      fullstack: string;
      other: string;
    };
    nameLabel: string;
    namePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendGmail: string;
    copyForChat: string;
    openZalo: string;
    openTelegram: string;
    mascotSpeech: {
      idle: string;
      curious: string;
      email: string;
      phone: string;
      zalo: string;
      telegram: string;
      facebook: string;
      github: string;
      copied: string;
    };
    toastCopied: string;
    toastCopyFailed: string;
    toastComposerCopied: string;
  };
  footer: {
    tagline: string;
    backToTop: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationBundle> = {
  vi: {
    nav: {
      about: 'Giới thiệu',
      projects: 'Dự án',
      skills: 'Kỹ năng',
      services: 'Dịch vụ',
      contact: 'Liên hệ',
      menuLabel: 'Mở menu điều hướng',
      closeMenu: 'Đóng menu',
      switchToLight: 'Chuyển sang giao diện Sáng',
      switchToDark: 'Chuyển sang giao diện Tối',
      switchLang: 'Chuyển sang Tiếng Anh',
    },
    hero: {
      availability: 'Sẵn sàng cho Thực tập / Junior & dự án Freelance',
      greeting: 'Lại Văn Thịnh — Creative Full-stack Developer',
      headlineLine1: 'Biến mọi ý tưởng',
      headlineLine2: 'của bạn thành một',
      headlineLine3: 'web thật sáng tạo.',
      lead: 'Mình xây dựng ứng dụng web full-stack chỉn chu và các landing page tương tác mượt 60fps — đủ chiều sâu kỹ thuật cho đội ngũ phát triển, đủ sức hút thẩm mỹ để chốt ấn tượng với khách hàng.',
      ctaPrimary: 'Khám phá 11 dự án live',
      ctaSecondary: 'Trao đổi hợp tác',
      ctaCv: 'Tải CV (PDF)',
      statProjectsLabel: 'Dự án đang chạy live',
      statFocusValue: 'Full-stack',
      statFocusLabel: 'React, Node & Canvas',
      statModeValue: '60fps',
      statModeLabel: 'Ưu tiên mượt & sạch code',
      portraitCaption: 'Lại Văn Thịnh · Raccoon Dev',
      portraitTag: 'Night-Owl Builder',
      sealTooltipDark: 'Chế độ Đêm: Raccoon đang lên đèn code!',
      sealTooltipLight: 'Chế độ Sáng: Lên kính râm sẵn sàng gặp khách!',
      scrollHint: 'Cuộn xuống để xem hành trình',
    },
    about: {
      sectionTitle: 'Giới thiệu & Hành trình',
      manifesto:
        'Một trang web tốt cần nhanh, rõ ràng và mang dấu ấn riêng. Mình thích kết hợp nền tảng lập trình full-stack chắc tay với sự tinh nghịch, sáng tạo trong từng chuyển động để người xem nhớ ngay sau lần ghé đầu tiên.',
      storyLead: 'Đứng giữa hai thế giới: kỹ sư hệ thống và người kể chuyện bằng giao diện.',
      storyDetail:
        'Xuất phát từ chuyên ngành Kỹ thuật Phần mềm tại ĐH FPT và đã hoàn thành kỳ thực tập OJT tại FPT Software — CN Cần Thơ, mình liên tục đưa sản phẩm thật lên tên miền riêng, Cloudflare Workers, Vercel và GitHub Pages — từ nền tảng du lịch thông minh dongthapgo.com, website văn phòng luật sư hai giao diện đến các trang flagship scrollytelling 60fps.',
      journeyHeading: 'Các cột mốc đã đi qua',
      certificatesHeading: 'Chứng chỉ đã xác nhận',
    },
    projects: {
      sectionTitle: 'Dự án đã deploy thực tế',
      sectionSubtitle:
        'Toàn bộ 11 sản phẩm dưới đây đều đang hoạt động trực tuyến — chụp trực tiếp từ bản live và mở kiểm chứng chỉ với một cú bấm.',
      flagshipHeading: '4 dự án tiêu biểu',
      flagshipHint: 'Cuộn qua từng lớp để xem cận cảnh 4 sản phẩm đại diện rõ nhất cho tay nghề Full-stack & Creative UI.',
      indexHeading: 'Danh mục dự án đã triển khai',
      indexHint: 'Di chuột lên từng dòng (hoặc chạm trên di động) để xem trước nhanh và lọc theo mảng bạn quan tâm.',
      tabs: {
        more: 'Các dự án khác',
        all: 'Tất cả',
        creative: 'Creative UI',
        fullstack: 'Full-stack',
        'media-edtech': 'Ứng dụng & Tiện ích',
      },
      openLive: 'Mở trang Live',
      viewCode: 'Xem GitHub',
      inspectDetail: 'Xem chi tiết',
      privateRepoNote: 'Mã nguồn riêng tư — đang vận hành live trên Vercel',
      modalRole: 'Vai trò',
      modalHighlights: 'Điểm nổi bật kỹ thuật',
      modalStack: 'Công nghệ sử dụng',
      modalClose: 'Đóng cửa sổ',
    },
    skills: {
      sectionTitle: 'Kỹ năng & Công nghệ thực chiến',
      sectionSubtitle:
        'Mọi công nghệ liệt kê ở đây đều gắn với dự án đã deploy thật. Bấm vào bất kỳ thẻ kỹ năng nào để xem ngay những sản phẩm sử dụng công nghệ đó.',
      interactiveHint: 'Bấm chọn 1 công nghệ để đối chiếu với 11 dự án live',
      proofPrefix: 'Dự án thực tế dùng',
      clearSelection: 'Bỏ chọn',
      emptySelectionHint: 'Chọn một thẻ kỹ năng phía trên (ví dụ React 19, Canvas 60fps, MongoDB) để kiểm chứng ngay trên các dự án đã deploy.',
      openProjectHint: 'Bấm để mở chi tiết dự án',
    },
    services: {
      sectionTitle: 'Dịch vụ Freelance & Quy trình làm việc',
      sectionSubtitle:
        'Dành cho cá nhân, đội nhóm hoặc doanh nghiệp đang cần một landing page nổi bật hay web app chạy thật nhanh gọn.',
      bookCta: 'Trao đổi gói này',
      proofLabel: 'Dự án minh chứng',
      workflowHeading: '4 bước phối hợp gọn gàng',
      workflowSubtitle: 'Bấm từng bước để xem cách chúng ta đi từ ý tưởng đến bản live.',
    },
    contact: {
      sectionTitle: 'Kết nối với Thịnh',
      sectionSubtitle:
        'Dù bạn là nhà tuyển dụng đang tìm thành viên nhiệt huyết hay khách hàng cần dựng web ấn tượng — cứ chọn kênh tiện nhất bên dưới nhé.',
      channelsHeading: 'Kênh liên hệ trực tiếp',
      copyBtn: 'Chép',
      copiedLabel: 'Đã chép',
      openBtn: 'Mở',
      composerHeading: 'Soạn nhanh lời nhắn',
      composerSubtitle: 'Gửi thẳng qua Gmail hoặc chép mẫu tin nhắn gọn gàng để dán vào Zalo / Telegram.',
      intentLabel: 'Bạn đang quan tâm đến',
      intents: {
        hiring: 'Tuyển dụng / Thực tập',
        landing: 'Làm Landing Page sáng tạo',
        fullstack: 'Phát triển Web App Full-stack',
        other: 'Nâng cấp UI / Trao đổi khác',
      },
      nameLabel: 'Tên của bạn (hoặc công ty)',
      namePlaceholder: 'Ví dụ: Minh Anh — Studio ABC',
      messageLabel: 'Nội dung ngắn gọn',
      messagePlaceholder: 'Chia sẻ nhanh vị trí tuyển dụng hoặc ý tưởng website bạn muốn thực hiện...',
      sendGmail: 'Mở Gmail gửi ngay',
      copyForChat: 'Chép tin nhắn gửi Zalo / Telegram',
      openZalo: 'Nhắn Zalo',
      openTelegram: 'Nhắn Telegram',
      mascotSpeech: {
        idle: 'Chào bạn! Rê vào từng kênh để Raccoon chỉ lối nhé.',
        curious: 'Có ý tưởng hay? Kể Thịnh nghe ngay nào!',
        email: 'Gửi email là Thịnh check kỹ và trả lời sớm lắm!',
        phone: 'Cần gấp cứ gọi thẳng 1 trong 2 số này nha!',
        zalo: 'Zalo 0559 642 921 — rep siêu tốc luôn!',
        telegram: 'Telegram @RaccoonDev0109 luôn online!',
        facebook: 'Ghé Facebook Lại Thịnh giao lưu nhé!',
        github: 'Vào GitHub xem commit & code sạch nhé!',
        copied: 'Đã chép gọn gàng vào bộ nhớ tạm rồi!',
      },
      toastCopied: 'Đã sao chép',
      toastCopyFailed: 'Không thể tự động chép — bạn hãy chọn và chép thủ công nhé.',
      toastComposerCopied: 'Đã chép nội dung lời nhắn — giờ bạn có thể dán vào Zalo hoặc Telegram!',
    },
    footer: {
      tagline: 'Thiết kế & lập trình bởi Lại Văn Thịnh với tinh thần Raccoon lanh lợi.',
      backToTop: 'Lên đầu trang',
      rights: 'Thinh.Raccoon.Dev',
    },
  },
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      services: 'Services',
      contact: 'Contact',
      menuLabel: 'Open navigation menu',
      closeMenu: 'Close menu',
      switchToLight: 'Switch to Light mode',
      switchToDark: 'Switch to Dark mode',
      switchLang: 'Switch to Vietnamese',
    },
    hero: {
      availability: 'Open for Internship / Junior Roles & Freelance',
      greeting: 'Lại Văn Thịnh — Creative Full-stack Developer',
      headlineLine1: 'Turning every idea',
      headlineLine2: 'of yours into a truly',
      headlineLine3: 'creative web product.',
      lead: 'I build dependable full-stack web applications and fluid 60fps interactive landing pages — engineered with clean code for hiring teams and unmistakable craft for freelance clients.',
      ctaPrimary: 'Explore 11 live projects',
      ctaSecondary: "Let's collaborate",
      ctaCv: 'Download CV (PDF)',
      statProjectsLabel: 'Live deployed projects',
      statFocusValue: 'Full-stack',
      statFocusLabel: 'React, Node & Canvas',
      statModeValue: '60fps',
      statModeLabel: 'Smooth motion, clean code',
      portraitCaption: 'Lại Văn Thịnh · Raccoon Dev',
      portraitTag: 'Night-Owl Builder',
      sealTooltipDark: 'Dark mode: Night-owl Raccoon ready to ship!',
      sealTooltipLight: 'Light mode: Shades on, ready for clients!',
      scrollHint: 'Scroll to explore',
    },
    about: {
      sectionTitle: 'About & Journey',
      manifesto:
        'Great web software should feel fast, clear, and unmistakably human. I pair solid full-stack engineering with playful, purposeful motion so every visit leaves a lasting impression.',
      storyLead: 'Working at the intersection of dependable systems and expressive interfaces.',
      storyDetail:
        'Trained in Software Engineering at FPT University with enterprise Frontend OJT experience at FPT Software Can Tho, I ship live deployments across custom domains, Cloudflare Workers, Vercel, and GitHub Pages — spanning dongthapgo.com, a dual-edition law firm showcase, and 60fps scrollytelling flagships.',
      journeyHeading: 'Milestones shipped so far',
      certificatesHeading: 'Verified Certifications',
    },
    projects: {
      sectionTitle: 'Live Deployed Projects',
      sectionSubtitle:
        'All 11 projects below are actively deployed online — captured directly from production and ready to test with one click.',
      flagshipHeading: '4 Flagship Highlights',
      flagshipHint: 'Scroll through the layered deck to inspect the four works that best represent my Full-stack & Creative UI range.',
      indexHeading: 'Full Deployed Index',
      indexHint: 'Hover any row (or tap on mobile) for an instant live preview and filter across disciplines.',
      tabs: {
        more: 'More Projects',
        all: 'All Deployed',
        creative: 'Creative UI',
        fullstack: 'Full-stack',
        'media-edtech': 'Apps & Tools',
      },
      openLive: 'Open Live Site',
      viewCode: 'View GitHub',
      inspectDetail: 'Inspect details',
      privateRepoNote: 'Private repository — deployed live on Vercel',
      modalRole: 'Role',
      modalHighlights: 'Engineering Highlights',
      modalStack: 'Tech Stack',
      modalClose: 'Close dialog',
    },
    skills: {
      sectionTitle: 'Production Tech Stack',
      sectionSubtitle:
        'Every technology listed here is backed by live shipped work. Click any skill pill to immediately highlight the deployed projects powered by it.',
      interactiveHint: 'Select any technology to cross-check against my 11 live deployments',
      proofPrefix: 'Live projects powered by',
      clearSelection: 'Clear',
      emptySelectionHint: 'Pick any skill above (e.g. React 19, Canvas 60fps, MongoDB) to inspect the deployed products behind it.',
      openProjectHint: 'Click to open project details',
    },
    services: {
      sectionTitle: 'Freelance Services & Workflow',
      sectionSubtitle:
        'Tailored for founders, studios, and businesses needing a standout interactive landing page or a dependable full-stack MVP.',
      bookCta: 'Discuss this service',
      proofLabel: 'Proven in',
      workflowHeading: '4 Clear Steps to Launch',
      workflowSubtitle: 'Select any step to see how we move cleanly from brief to production.',
    },
    contact: {
      sectionTitle: 'Get in Touch',
      sectionSubtitle:
        "Whether you're hiring a driven developer or planning a custom web project, pick your preferred channel below.",
      channelsHeading: 'Direct Channels',
      copyBtn: 'Copy',
      copiedLabel: 'Copied',
      openBtn: 'Open',
      composerHeading: 'Quick Message Composer',
      composerSubtitle: 'Launch a pre-filled Gmail draft or copy a clean message ready to paste into Zalo or Telegram.',
      intentLabel: 'What are you reaching out about?',
      intents: {
        hiring: 'Hiring / Internship',
        landing: 'Creative Landing Page',
        fullstack: 'Full-stack Web App',
        other: 'UI Polish / Other',
      },
      nameLabel: 'Your name (or company)',
      namePlaceholder: 'e.g. Alex Tran — Studio ABC',
      messageLabel: 'Short note',
      messagePlaceholder: 'Share the role details or a quick outline of the web project you have in mind...',
      sendGmail: 'Open in Gmail',
      copyForChat: 'Copy for Zalo / Telegram',
      openZalo: 'Open Zalo',
      openTelegram: 'Open Telegram',
      mascotSpeech: {
        idle: 'Hey there! Hover any channel and Raccoon will guide you.',
        curious: 'Got an idea? Tell Thịnh all about it!',
        email: 'Drop an email — great for roles & full briefs!',
        phone: 'Need a quick chat? Call either number directly!',
        zalo: 'Zalo 0559 642 921 — fastest reply!',
        telegram: 'Telegram @RaccoonDev0109 is always ready!',
        facebook: 'Say hi on Facebook Lại Thịnh!',
        github: 'Dive into commits & clean code on GitHub!',
        copied: 'Snatched straight into your clipboard!',
      },
      toastCopied: 'Copied',
      toastCopyFailed: 'Automatic copy is unavailable — please copy the text manually.',
      toastComposerCopied: 'Message copied — ready to paste into Zalo or Telegram!',
    },
    footer: {
      tagline: 'Designed & engineered by Lại Văn Thịnh with nocturnal Raccoon craft.',
      backToTop: 'Back to top',
      rights: 'Thinh.Raccoon.Dev',
    },
  },
};
