import type { ServiceItem, WorkflowStep } from '../types/portfolio';

export const SERVICES: ServiceItem[] = [
  {
    id: 'landing',
    intent: 'landing',
    badge: { vi: 'Gói nổi bật', en: 'Signature' },
    title: {
      vi: 'Landing Page Sáng Tạo & Tương Tác',
      en: 'Interactive & Scrollytelling Landing Pages',
    },
    summary: {
      vi: 'Thiết kế & lập trình trang giới thiệu thương hiệu, bất động sản, thời trang hoặc sự kiện có chuyển động mượt 60fps để giữ chân khách hàng ngay từ 3 giây đầu.',
      en: 'Bespoke product, flagship store, or brand landing pages engineered with smooth 60fps choreography to capture attention within the first three seconds.',
    },
    deliverables: {
      vi: [
        'Bố cục kể chuyện riêng theo nhận diện thương hiệu (không rập khuôn template).',
        'Hiệu ứng cuộn, SVG/Canvas tương tác mượt trên desktop và gọn nhẹ trên di động.',
        'Tối ưu SEO cơ bản & triển khai hoàn chỉnh lên Vercel hoặc tên miền riêng.',
      ],
      en: [
        'Tailored storytelling layout aligned with your brand identity — never cookie-cutter.',
        'Fluid scroll choreography and interactive SVG/Canvas tuned for desktop & mobile.',
        'Core SEO setup and turnkey deployment to Vercel or your custom domain.',
      ],
    },
    proofProjectIds: ['alba-34', 'nailplus', 'kamigo', 'kobo', 'law-office'],
  },
  {
    id: 'fullstack',
    intent: 'fullstack',
    badge: { vi: 'Sản phẩm hoàn chỉnh', en: 'End-to-End' },
    title: {
      vi: 'Ứng Dụng Web Full-stack & MVP',
      en: 'Full-stack Web Applications & MVPs',
    },
    summary: {
      vi: 'Xây dựng web app thực chiến từ giao diện React/Next.js đến API Node.js/Express, cơ sở dữ liệu MongoDB, phân quyền đăng nhập và trang quản trị.',
      en: 'Ship working web applications from React/Next.js frontends to Node.js/Express APIs, MongoDB schemas, secure authentication, and admin dashboards.',
    },
    deliverables: {
      vi: [
        'Kiến trúc TypeScript chặt chẽ, dễ bàn giao và mở rộng về sau.',
        'Xác thực người dùng, quản lý dữ liệu thực và tích hợp QR/Media/Upload khi cần.',
        'Tài liệu hướng dẫn vận hành & chạy kiểm thử trước khi bàn giao.',
      ],
      en: [
        'Strict TypeScript architecture structured for clean handoff and future scaling.',
        'Authentication, real database persistence, and QR/media/upload workflows.',
        'Clear deployment documentation and automated verification before launch.',
      ],
    },
    proofProjectIds: ['dtst-passport', 'raccoon-phim'],
  },
  {
    id: 'polish',
    intent: 'other',
    badge: { vi: 'Nâng cấp trải nghiệm', en: 'UI Upgrade' },
    title: {
      vi: 'Nâng Cấp Giao Diện & Chuyển Động UI',
      en: 'UI Craft, Responsive & Motion Polish',
    },
    summary: {
      vi: 'Biến website hoặc bản thiết kế Figma hiện có thành giao diện sắc nét, chạy mượt trên mọi kích thước màn hình với micro-interaction tự nhiên và chỉn chu.',
      en: 'Transform existing websites or Figma designs into responsive, accessible interfaces elevated by crisp micro-interactions and smooth state transitions.',
    },
    deliverables: {
      vi: [
        'Cắt Figma chuẩn pixel sang React / Tailwind CSS với chế độ Sáng/Tối & song ngữ.',
        'Rà soát độ tương phản, bàn phím, tốc độ tải ảnh và xử lý vỡ layout di động.',
        'Bổ sung chuyển động phản hồi tương tác có kiểm soát, tôn trọng reduced-motion.',
      ],
      en: [
        'Pixel-accurate Figma-to-React/Tailwind builds with Dark/Light themes and i18n.',
        'Accessibility, keyboard flow, asset performance, and mobile responsive cleanup.',
        'Restrained, tactile interaction polish with full prefers-reduced-motion support.',
      ],
    },
    proofProjectIds: ['law-office', 'dtst-landing', 'prm393-studio'],
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: { vi: 'Lắng nghe & Chốt phạm vi', en: 'Discovery & Scope' },
    summary: {
      vi: 'Trao đổi nhanh qua Zalo, Telegram hoặc Email để hiểu rõ mục tiêu sản phẩm, đối tượng xem, thời gian và danh sách tính năng cốt lõi.',
      en: 'Quick call or chat via Zalo, Telegram, or Email to align on goals, audience, timeline, and exact deliverables.',
    },
    deliverable: {
      vi: 'Đầu ra: Bản tóm tắt phạm vi, cấu trúc trang & mốc thời gian rõ ràng.',
      en: 'Output: Clear scope brief, sitemap, and milestone schedule.',
    },
  },
  {
    number: '02',
    title: { vi: 'Định hình giao diện & Chuyển động', en: 'Visual & Motion Prototype' },
    summary: {
      vi: 'Chốt bảng màu, kiểu chữ, nhịp chuyển động từng khu vực để tránh lặp lại nhàm chán trước khi viết code chi tiết.',
      en: 'Lock palette, typography, and section-by-section motion language before deep engineering begins.',
    },
    deliverable: {
      vi: 'Đầu ra: Hướng thẩm mỹ & bản dựng sớm xem trực tiếp trên trình duyệt.',
      en: 'Output: Visual direction and clickable early browser preview.',
    },
  },
  {
    number: '03',
    title: { vi: 'Lập trình chuẩn & Kiểm thử đa thiết bị', en: 'Clean Build & Multi-Device QA' },
    summary: {
      vi: 'Code sạch bằng TypeScript, kiểm tra kỹ trên cả màn hình máy tính lẫn điện thoại, đảm bảo tốc độ tải nhanh và không lỗi hiển thị.',
      en: 'Strict TypeScript implementation tested across desktop and mobile viewports for smooth 60fps performance.',
    },
    deliverable: {
      vi: 'Đầu ra: Link preview test thật để bạn duyệt và góp ý tinh chỉnh.',
      en: 'Output: Live staging link for interactive review and refinements.',
    },
  },
  {
    number: '04',
    title: { vi: 'Deploy Live & Bàn giao gọn gàng', en: 'Production Deploy & Handoff' },
    summary: {
      vi: 'Đưa sản phẩm lên production (Vercel / GitHub Pages / hosting riêng), bàn giao mã nguồn sạch và hỗ trợ điều chỉnh sau ra mắt.',
      en: 'Deploy live to Vercel, GitHub Pages, or custom hosting with clean source code handoff and post-launch support.',
    },
    deliverable: {
      vi: 'Đầu ra: Website chạy ổn định, repo mã nguồn & hướng dẫn cập nhật.',
      en: 'Output: Live production URL, clean repository, and update guide.',
    },
  },
];
