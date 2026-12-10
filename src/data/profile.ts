import type {
  CertificationItem,
  ContactChannel,
  JourneyMilestone,
} from '../types/portfolio';

export const PROFILE = {
  fullName: 'Lại Văn Thịnh',
  shortName: 'Thịnh',
  handle: 'Thinh.Raccoon.Dev',
  email: 'thinh.raccoon@gmail.com',
  phones: ['0559642921', '0775068754'] as const,
  zalo: '0559642921',
  telegramHandle: '@RaccoonDev0109',
  telegramUrl: 'https://t.me/RaccoonDev0109',
  facebookUrl: 'https://www.facebook.com/lai.thinh.575321/',
  githubUrl: 'https://github.com/thinh-raccoon-dev',
  githubHandle: 'thinh-raccoon-dev',
  portraitPath: 'images/raccoon-portrait.jpg',
  cvPaths: {
    vi: 'cv/Lai-Van-Thinh-CV-VI.pdf',
    en: 'cv/Lai-Van-Thinh-CV-EN.pdf',
  },
} as const;

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: { vi: 'Email trực tiếp', en: 'Direct Email' },
    displayValue: 'thinh.raccoon@gmail.com',
    copyValue: 'thinh.raccoon@gmail.com',
    href: 'mailto:thinh.raccoon@gmail.com',
    external: false,
    mood: 'email',
    hint: { vi: 'Phản hồi nhanh cho tuyển dụng & báo giá', en: 'Best for hiring & project briefs' },
  },
  {
    id: 'zalo',
    label: { vi: 'Zalo', en: 'Zalo' },
    displayValue: '0559 642 921',
    copyValue: '0559642921',
    href: 'https://zalo.me/0559642921',
    external: true,
    mood: 'zalo',
    hint: { vi: 'Nhắn nhanh & gửi brief tức thì', en: 'Fastest chat for Vietnamese clients' },
  },
  {
    id: 'telegram',
    label: { vi: 'Telegram', en: 'Telegram' },
    displayValue: '@RaccoonDev0109',
    copyValue: '@RaccoonDev0109',
    href: 'https://t.me/RaccoonDev0109',
    external: true,
    mood: 'telegram',
    hint: { vi: 'Trao đổi kỹ thuật & làm việc từ xa', en: 'Great for dev chat & remote work' },
  },
  {
    id: 'facebook',
    label: { vi: 'Facebook', en: 'Facebook' },
    displayValue: 'Lại Thịnh',
    copyValue: 'https://www.facebook.com/lai.thinh.575321/',
    href: 'https://www.facebook.com/lai.thinh.575321/',
    external: true,
    mood: 'facebook',
    hint: { vi: 'Kết nối cá nhân & cập nhật sản phẩm mới', en: 'Social profile & project updates' },
  },
  {
    id: 'phone1',
    label: { vi: 'Điện thoại (Chính)', en: 'Phone (Primary)' },
    displayValue: '0559 642 921',
    copyValue: '0559642921',
    href: 'tel:0559642921',
    external: false,
    mood: 'phone',
    hint: { vi: 'Gọi trực tiếp giờ hành chính', en: 'Direct call during daytime' },
  },
  {
    id: 'phone2',
    label: { vi: 'Điện thoại (Dự phòng)', en: 'Phone (Backup)' },
    displayValue: '0775 068 754',
    copyValue: '0775068754',
    href: 'tel:0775068754',
    external: false,
    mood: 'phone',
    hint: { vi: 'Số phụ luôn sẵn sàng nhận cuộc gọi', en: 'Alternate number anytime' },
  },
  {
    id: 'github',
    label: { vi: 'GitHub', en: 'GitHub' },
    displayValue: 'thinh-raccoon-dev',
    copyValue: 'https://github.com/thinh-raccoon-dev',
    href: 'https://github.com/thinh-raccoon-dev',
    external: true,
    mood: 'github',
    hint: { vi: 'Xem mã nguồn & lịch sử commit thực tế', en: 'Inspect source code & commit history' },
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'fpt-foundation',
    period: { vi: '2022 – 2026 (Dự kiến)', en: '2022 – 2026 (Expected)' },
    title: { vi: 'Kỹ thuật Phần mềm — ĐH FPT', en: 'Software Engineering — FPT University' },
    subtitle: { vi: 'Cơ sở Cần Thơ · Nền tảng hệ thống & sản phẩm', en: 'Can Tho Campus · Systems & product craft' },
    detail: {
      vi: 'Xây dựng nền tảng chắc về cấu trúc dữ liệu, OOP, kiến trúc web hiện đại, cơ sở dữ liệu và lập trình di động (Flutter/Dart) gắn liền với đồ án sản phẩm thật.',
      en: 'Grounded in data structures, OOP, modern web architecture, databases, and mobile development (Flutter/Dart) focused on shipping working software.',
    },
    tags: ['Software Engineering', 'Flutter & Dart', 'Databases'],
  },
  {
    id: 'fpt-software-ojt',
    period: { vi: '09/2025 – 01/2026', en: 'Sep 2025 – Jan 2026' },
    title: {
      vi: 'Thực tập sinh Frontend (OJT) — FPT Software — CN Cần Thơ',
      en: 'Frontend / Web Developer Intern (OJT) — FPT Software Can Tho',
    },
    subtitle: { vi: 'Chứng chỉ OJT · Mã OJT261263', en: 'OJT Certificate · Ref OJT261263' },
    detail: {
      vi: 'Hoàn thành kỳ thực tập On-the-Job Training 4 tháng tại FPT Software — CN Cần Thơ: phát triển giao diện React/TypeScript, ghép REST API và làm việc theo quy trình Agile/Scrum & Git.',
      en: 'Completed a 4-month On-the-Job Training internship at FPT Software Can Tho: building responsive React/TypeScript UIs, integrating REST APIs, and shipping inside an Agile/Scrum & Git workflow.',
    },
    tags: ['FPT Software', 'React', 'TypeScript', 'Agile/Scrum', 'REST API'],
  },
  {
    id: 'fullstack-platforms',
    period: { vi: '06 – 11 / 2026', en: 'Jun – Nov 2026' },
    title: { vi: 'Hệ thống Full-stack, PWA & Công cụ cộng đồng', en: 'Full-stack Platforms, PWAs & Community Tools' },
    subtitle: { vi: 'Đồng Tháp Go · Law Office · GymDay 2027 · PRM393', en: 'Dong Thap Go · Law Office · GymDay 2027 · PRM393' },
    detail: {
      vi: 'Triển khai thực tế nền tảng du lịch thông minh dongthapgo.com (React 19 + Express 5 + MongoDB + QR/GPS), website văn phòng luật sư hai phiên bản giao diện, PWA GymDay và studio 300 câu ôn thi FPT.',
      en: 'Shipped dongthapgo.com (React 19, Express 5, MongoDB, QR/GPS), a dual-edition law firm showcase, the GymDay 2027 health PWA, and a 300-question FPT exam studio.',
    },
    tags: ['React 19', 'Express 5', 'MongoDB', 'PWA', 'Vitest'],
  },
  {
    id: 'creative-dev-now',
    period: { vi: 'Hiện tại', en: 'Present' },
    title: { vi: 'Creative Web 3D/60fps & Sẵn sàng hợp tác', en: '3D/60fps Creative Web & Open to Collaborate' },
    subtitle: { vi: 'ALBA 34 · Solène 3D · KŌBŌ · Nhận Fresher/Junior & Freelance', en: 'ALBA 34 · Solène 3D · KŌBŌ · Open for Roles & Freelance' },
    detail: {
      vi: 'Chế tác các trang flagship scrollytelling và phòng trưng bày 3D tương tác sâu bằng Three.js WebGL, Canvas, SVG động và vật lý chuyển động mượt 60fps — sẵn sàng đồng hành cùng đội ngũ kỹ thuật và khách hàng.',
      en: 'Crafting bespoke 3D galleries and 60fps interactive scrollytelling experiences with Three.js WebGL, Canvas, dynamic SVG, and tactile motion — ready for engineering teams and freelance clients.',
    },
    tags: ['Three.js / WebGL', 'Canvas 60fps', 'GSAP', 'Motion', 'Cloudflare Workers'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ojt-fpt-software',
    title: {
      vi: 'Chứng chỉ On-the-Job Training (OJT)',
      en: 'On-the-Job Training (OJT) Certificate',
    },
    issuer: {
      vi: 'FPT Software — CN Cần Thơ (ĐH FPT cấp)',
      en: 'FPT Software — Can Tho Branch (FPT University)',
    },
    issuedDate: { vi: '03/2026', en: 'Mar 2026' },
    credentialId: 'OJT261263',
  },
  {
    id: 'english-summit-2',
    title: {
      vi: 'Academic Preparatory English — Level 6 (Summit 2)',
      en: 'Academic Preparatory English — Level 6 (Summit 2)',
    },
    issuer: {
      vi: 'Trường Đại học FPT — CN Cần Thơ',
      en: 'FPT University — Can Tho Campus',
    },
    issuedDate: { vi: '11/2023', en: 'Nov 2023' },
    credentialId: 'ENG2310568',
  },
  {
    id: 'coursera-web-design',
    title: {
      vi: 'Web Design for Everybody: Basics of Web Development & Coding',
      en: 'Web Design for Everybody: Basics of Web Development & Coding',
    },
    issuer: {
      vi: 'University of Michigan · Coursera',
      en: 'University of Michigan · Coursera',
    },
    issuedDate: { vi: 'Coursera Specialization', en: 'Coursera Specialization' },
  },
];
