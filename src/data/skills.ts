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
      { name: 'React 19', projectIds: ['dtst-passport', 'anivsub', 'dtst-landing'] },
      { name: 'Next.js', projectIds: ['anivsub', 'raccoon-phim'] },
      { name: 'TypeScript', projectIds: ['dtst-passport', 'anivsub'] },
      { name: 'JavaScript', projectIds: ['alba-34', 'kobo', 'prm393-studio', 'dtst-landing', 'raccoon-phim', 'rimberio-coffee'] },
      { name: 'Tailwind CSS 4', projectIds: ['dtst-passport', 'anivsub', 'dtst-landing'] },
      { name: 'HTML5 / CSS3', projectIds: ['alba-34', 'kobo', 'prm393-studio', 'rimberio-coffee'] },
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
      { name: 'Canvas 60fps', projectIds: ['alba-34', 'kobo'] },
      { name: 'Interactive SVG', projectIds: ['alba-34', 'kobo'] },
      { name: 'Motion', projectIds: ['anivsub'] },
      { name: 'GSAP / Scroll', projectIds: ['alba-34', 'kobo'] },
      { name: 'Responsive UI', projectIds: ['dtst-passport', 'dtst-landing', 'prm393-studio', 'rimberio-coffee'] },
    ],
  },
  {
    id: 'backend',
    title: { vi: 'Backend, Dữ liệu & Media', en: 'Backend, Data & Media' },
    description: {
      vi: 'API chuẩn xác, xác thực an toàn và lưu trữ thực tế cho ứng dụng full-stack.',
      en: 'Reliable APIs, secure auth flows, and real storage pipelines for full-stack apps.',
    },
    skills: [
      { name: 'Node.js & Express 5', projectIds: ['dtst-passport', 'raccoon-phim'] },
      { name: 'MongoDB / Mongoose', projectIds: ['dtst-passport', 'anivsub', 'raccoon-phim'] },
      { name: 'REST API', projectIds: ['dtst-passport', 'anivsub', 'raccoon-phim'] },
      { name: 'AWS S3 & HLS.js', projectIds: ['anivsub'] },
      { name: 'Auth & Validation', projectIds: ['dtst-passport', 'anivsub'] },
    ],
  },
  {
    id: 'workflow',
    title: { vi: 'Quy trình, Kiểm thử & Hệ sinh thái', en: 'Workflow, Testing & Ecosystem' },
    description: {
      vi: 'Đóng gói gọn, kiểm thử tự động và triển khai thực tế lên Vercel & GitHub Pages.',
      en: 'Clean bundling, automated tests, and reliable deployments to Vercel & GitHub Pages.',
    },
    skills: [
      { name: 'Vite', projectIds: ['dtst-passport', 'dtst-landing'] },
      { name: 'Vercel & GitHub Pages', projectIds: ['alba-34', 'kobo', 'dtst-passport', 'anivsub', 'prm393-studio', 'dtst-landing', 'raccoon-phim', 'rimberio-coffee'] },
      { name: 'Vitest & Playwright', projectIds: ['dtst-passport'] },
      { name: 'Flutter & Dart', projectIds: ['prm393-studio'] },
      { name: 'Git / GitHub', projectIds: ['alba-34', 'kobo', 'dtst-passport', 'prm393-studio', 'dtst-landing', 'raccoon-phim', 'rimberio-coffee'] },
    ],
  },
];
