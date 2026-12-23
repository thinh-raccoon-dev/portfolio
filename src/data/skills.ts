import type { SkillGroup } from '../types/portfolio';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: { vi: 'Frontend & UI Engineering', en: 'Frontend & UI Engineering' },
    description: {
      vi: 'Giao diện sắc nét, kiến trúc component dễ bảo trì và tốc độ phản hồi nhanh.',
      en: 'Crisp interfaces, maintainable component architecture, and fast interaction loops.',
    },
    skills: [
      { name: 'React 19', projectIds: ['dtst-passport', 'law-office', 'gymday', 'dtst-landing'] },
      { name: 'Next.js', projectIds: ['raccoon-phim'] },
      { name: 'TypeScript', projectIds: ['dtst-passport', 'law-office', 'gymday'] },
      { name: 'JavaScript', projectIds: ['alba-34', 'kobo', 'nailplus', 'kamigo', 'prm393-studio', 'dtst-landing', 'raccoon-phim', 'rimberio-coffee'] },
      { name: 'Tailwind CSS 4', projectIds: ['dtst-passport', 'gymday', 'dtst-landing'] },
      { name: 'HTML5 / CSS3', projectIds: ['alba-34', 'kobo', 'law-office', 'nailplus', 'kamigo', 'prm393-studio', 'rimberio-coffee'] },
    ],
  },
  {
    id: 'motion',
    title: { vi: 'Chuyển động & Trải nghiệm sáng tạo', en: 'Creative Motion & Visual Craft' },
    description: {
      vi: 'Chuyển động 60fps có chủ đích giúp sản phẩm nổi bật mà không gây rối mắt.',
      en: 'Purposeful 60fps motion that elevates storytelling without hurting usability.',
    },
    skills: [
      { name: 'Three.js / WebGL', projectIds: ['nailplus'] },
      { name: 'Canvas 60fps', projectIds: ['alba-34', 'kobo', 'nailplus', 'kamigo'] },
      { name: 'Interactive SVG', projectIds: ['alba-34', 'kobo', 'kamigo'] },
      { name: 'Dual-Theme UI', projectIds: ['law-office', 'dtst-passport', 'gymday', 'prm393-studio'] },
      { name: 'GSAP / Scroll', projectIds: ['alba-34', 'kobo'] },
      { name: 'Responsive UI', projectIds: ['law-office', 'nailplus', 'kamigo', 'dtst-passport', 'gymday', 'dtst-landing', 'prm393-studio', 'rimberio-coffee'] },
    ],
  },
  {
    id: 'backend',
    title: { vi: 'Backend, Dữ liệu & Tích hợp', en: 'Backend, Data & Integrations' },
    description: {
      vi: 'API chuẩn xác, xác thực an toàn và cơ sở dữ liệu thực tế cho ứng dụng full-stack.',
      en: 'Reliable APIs, secure auth flows, and real persistence for full-stack apps.',
    },
    skills: [
      { name: 'Node.js & Express 5', projectIds: ['dtst-passport', 'raccoon-phim'] },
      { name: 'MongoDB / Mongoose', projectIds: ['dtst-passport', 'raccoon-phim'] },
      { name: 'REST API', projectIds: ['dtst-passport', 'raccoon-phim'] },
      { name: 'QR & GPS Check-in', projectIds: ['dtst-passport', 'dtst-landing'] },
      { name: 'JWT & Zod Validation', projectIds: ['dtst-passport'] },
    ],
  },
  {
    id: 'workflow',
    title: { vi: 'Quy trình, Kiểm thử & Hệ sinh thái', en: 'Workflow, Testing & Ecosystem' },
    description: {
      vi: 'Đóng gói gọn, kiểm thử tự động và triển khai thực tế lên Vercel, GitHub Pages & tên miền riêng.',
      en: 'Clean bundling, automated tests, and reliable deployments to Vercel, GitHub Pages & custom domains.',
    },
    skills: [
      { name: 'Vite', projectIds: ['dtst-passport', 'law-office', 'gymday', 'dtst-landing'] },
      { name: 'Vercel & GitHub Pages', projectIds: ['alba-34', 'kobo', 'dtst-passport', 'law-office', 'nailplus', 'kamigo', 'gymday', 'prm393-studio', 'dtst-landing', 'raccoon-phim', 'rimberio-coffee'] },
      { name: 'Vitest & Playwright', projectIds: ['dtst-passport', 'gymday'] },
      { name: 'Flutter & Dart', projectIds: ['prm393-studio'] },
      { name: 'Git / GitHub', projectIds: ['alba-34', 'kobo', 'dtst-passport', 'law-office', 'nailplus', 'kamigo', 'gymday', 'prm393-studio', 'dtst-landing', 'raccoon-phim', 'rimberio-coffee'] },
    ],
  },
];
