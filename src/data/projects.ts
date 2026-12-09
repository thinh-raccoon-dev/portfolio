import type { ProjectItem } from '../types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'alba-34',
    tier: 'flagship',
    categories: ['creative'],
    title: 'ALBA 34 — TheBuild',
    subtitle: {
      vi: 'Landing page kiến trúc tương tác 34 tầng',
      en: 'Interactive 34-Floor Architectural Scrollytelling',
    },
    year: '2026',
    deployHost: 'GitHub Pages',
    liveUrl: 'https://thinh-raccoon-dev.github.io/TheBuild/',
    githubUrl: 'https://github.com/thinh-raccoon-dev/TheBuild',
    screenshotPath: 'images/projects/alba-34.png',
    accentHex: '#38BDF8',
    role: {
      vi: 'Creative Frontend Developer (Solo)',
      en: 'Creative Frontend Developer (Solo)',
    },
    summary: {
      vi: 'Trải nghiệm bất động sản hạng sang không dùng framework: rê chuột quét trực tiếp từng tầng tòa tháp 34 tầng với dải sáng 60fps, đường nối SVG động sang HUD mặt bằng và phóng to 6× vào mô hình 3D đất sét cùng thước phim nội thất.',
      en: 'Zero-framework luxury architectural landing page where visitors sweep across all 34 floors at 60fps with object-fit coordinate locking, live SVG leader lines, rolling odometer HUD, and a 6× zoom modal switching between a 3D clay model and 24FPS interior cinema.',
    },
    highlights: {
      vi: [
        'Khóa tọa độ object-fit: cover chuẩn từng pixel cho dải quét 34 tầng nội suy 60fps (lerp).',
        'Modal phóng to 6× gồm 2 chế độ: Mô hình 3D đất sét 6 điểm chạm & Thước phim Ken Burns 24FPS.',
        'Bầu trời hoàng hôn Canvas động, cửa sổ clip-path mở theo cuộn và trục tiến độ 640 ngày vật lý.',
      ],
      en: [
        'Pixel-locked object-fit: cover coordinate math driving a 60fps lerped 34-floor scanner & rolling odometer.',
        '6× zoom 2-mode modal switching between a 6-hotspot clay architectural model and 24FPS Ken Burns cinema.',
        'Procedural golden-hour Canvas sky, scroll-driven clip-path portal, and 640-day physics crane timeline.',
      ],
    },
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'Canvas 60fps', 'Interactive SVG'],
  },
  {
    id: 'kobo',
    tier: 'flagship',
    categories: ['creative'],
    title: 'KŌBŌ Flagship Store',
    subtitle: {
      vi: 'Showroom thời trang & đồ thủ công tối giản tương tác',
      en: 'Interactive Minimalist Fashion & Craft Flagship Store',
    },
    year: '2026',
    deployHost: 'GitHub Pages',
    liveUrl: 'https://thinh-raccoon-dev.github.io/KOBO/',
    githubUrl: 'https://github.com/thinh-raccoon-dev/KOBO',
    screenshotPath: 'images/projects/kobo.png',
    accentHex: '#E8B86D',
    role: {
      vi: 'Creative Frontend Developer (Solo)',
      en: 'Creative Frontend Developer (Solo)',
    },
    summary: {
      vi: 'Cửa hàng flagship toàn màn hình 100vh cho thương hiệu thủ công tối giản: 6 điểm chạm trực tiếp trên vật phẩm trong phòng trưng bày nối đường SVG sang Quick-Shop HUD, giải phẫu chất liệu phóng to 6× và giỏ hàng trượt ngang VND.',
      en: 'Full-bleed 100vh minimalist craft flagship showroom with 6 object-fit-mapped product hotspots linked via dynamic SVG to a Quick-Shop HUD, 6× zoom Material Anatomy & Lookbook film modal, slide-over VND shopping bag, and 48-hour atelier clock.',
    },
    highlights: {
      vi: [
        '6 hotspot đo chuẩn không gian showroom nối SVG động sang bảng Quick-Shop & sơ đồ mặt bằng.',
        'Modal sản phẩm 2 tab: Giải phẫu chất liệu 5 điểm chạm & Thước phim Lookbook 3 góc máy.',
        'Giỏ hàng trượt ngang tính tạm tính VND tức thì và đồng hồ chế tác 48 giờ có đèn xưởng đung đưa.',
      ],
      en: [
        '6 viewport-locked showroom hotspots dynamically wired via SVG to a Quick-Shop HUD and top-down floor plan.',
        'Dual-tab 6× zoom modal with 5-point Material Anatomy inspection and 3-angle Lookbook film player.',
        'Slide-over shopping bag with live VND subtotals plus a physics-lit 48-hour atelier crafting showcase.',
      ],
    },
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'Canvas 60fps', 'Interactive SVG'],
  },
  {
    id: 'dtst-passport',
    tier: 'flagship',
    categories: ['fullstack'],
    title: 'Đồng Tháp Go — Hộ chiếu Trải nghiệm',
    subtitle: {
      vi: 'Nền tảng Du lịch Thông minh & Hộ chiếu số Full-stack',
      en: 'Full-stack Smart Tourism & Digital Experience Passport',
    },
    year: '2026',
    deployHost: 'dongthapgo.com',
    liveUrl: 'https://dongthapgo.com',
    githubUrl: 'https://github.com/thinh-raccoon-dev/DTST_Plan_3',
    screenshotPath: 'images/projects/dtst-passport.png',
    accentHex: '#34D399',
    role: {
      vi: 'Full-stack Web Developer',
      en: 'Full-stack Web Developer',
    },
    summary: {
      vi: 'Ứng dụng web full-stack chạy thực tế tại dongthapgo.com giúp du khách khám phá Đồng Tháp: tìm điểm đến, lập lịch trình thông minh, điểm danh GPS/QR sưu tầm huy hiệu trong hộ chiếu số, kèm trợ lý AI Pé Meko và cổng quản trị thống kê thời gian thực.',
      en: 'Full-stack smart tourism application live at dongthapgo.com featuring destination discovery, itinerary planning, GPS/QR check-in badges inside a digital passport, AI travel assistant, and an admin dashboard backed by live analytics.',
    },
    highlights: {
      vi: [
        'Frontend React 19 + Vite 8 + TypeScript strict + Tailwind 4 + Zustand + Recharts + QR Scanner.',
        'Backend Node.js + Express 5 + MongoDB/Mongoose với JWT HttpOnly cookie, Zod validation & chống trùng điểm thưởng.',
        'Đầy đủ kiểm thử tự động Vitest, Supertest API và Playwright E2E cùng trang quản trị banner & điểm đến.',
      ],
      en: [
        'React 19 + Vite 8 + strict TypeScript + Tailwind 4 + Zustand + Recharts + live QR scanner frontend.',
        'Express 5 + MongoDB/Mongoose API with HttpOnly JWT auth, Zod validation, and idempotent badge unique indexes.',
        'Backed by Vitest, Supertest API tests, Playwright E2E flows, and a real-time admin management portal.',
      ],
    },
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS 4', 'Node.js', 'Express 5', 'MongoDB', 'Vite'],
  },
  {
    id: 'law-office',
    tier: 'flagship',
    categories: ['creative'],
    title: 'Law Office — An Thịnh & Cộng sự',
    subtitle: {
      vi: 'Website Văn phòng Luật sư 2 phiên bản giao diện (Tối giản & Ánh kim)',
      en: 'Dual-Edition Law Firm Showcase (Minimal & Noir Gold)',
    },
    year: '2026',
    deployHost: 'Vercel',
    liveUrl: 'https://law-office-alpha.vercel.app/',
    githubUrl: 'https://github.com/thinh-raccoon-dev/Law-office',
    screenshotPath: 'images/projects/law-office.png',
    accentHex: '#D4AF37',
    role: {
      vi: 'Frontend Developer (Solo)',
      en: 'Frontend Developer (Solo)',
    },
    summary: {
      vi: 'Website giới thiệu Văn phòng Luật sư An Thịnh & Cộng sự chuyên tư vấn pháp lý doanh nghiệp và tranh tụng — thiết kế hệ thống 2 phiên bản giao diện chuyển đổi trực tiếp (Tối giản chuẩn mực giấy hồ sơ & Phiên tòa Đen Ánh Kim sang trọng).',
      en: 'Editorial showcase for An Thinh & Associates Law Office focused on corporate counsel and litigation — engineered with two live switchable visual editions: Minimal Oxford-Blue dossier styling and Obsidian-Gold courtroom atmosphere.',
    },
    highlights: {
      vi: [
        'Chuyển đổi mượt trực tiếp 2 phiên bản giao diện qua thanh chuyển chế độ & URL (?edition=minimal / ?edition=noir).',
        'Xây dựng trên Vite + React 19 + TypeScript với phân cấp chữ sắc nét cho lĩnh vực hành nghề, vụ việc tiêu biểu và đội ngũ luật sư.',
        'Luồng đặt lịch tư vấn sơ bộ rõ ràng, nhấn mạnh cam kết bảo mật và tốc độ tải tức thì trên Vercel.',
      ],
      en: [
        'Instant live switching between two full visual editions synced via query params (?edition=minimal / ?edition=noir).',
        'Built with Vite + React 19 + TypeScript featuring authoritative typography for practice areas, representative cases, and counsel profiles.',
        'Focused consultation booking flow emphasizing legal confidentiality with crisp Vercel production delivery.',
      ],
    },
    techStack: ['React 19', 'TypeScript', 'Vite', 'CSS3', 'Dual-Theme UI'],
  },
  {
    id: 'nailplus',
    tier: 'more',
    categories: ['creative'],
    title: 'Solène — Pearl Rituals',
    subtitle: {
      vi: 'Phòng trưng bày Nail & Botanical Spa 3D cong tương tác bằng Three.js',
      en: 'Interactive 3D Curved Gallery for Nail & Botanical Spa',
    },
    year: '2026',
    deployHost: 'Vercel',
    liveUrl: 'https://nailplus.vercel.app/',
    githubUrl: 'https://github.com/thinh-raccoon-dev/nail_plus',
    screenshotPath: 'images/projects/nailplus.png',
    accentHex: '#D98C86',
    role: {
      vi: 'Creative Frontend Developer (Solo)',
      en: 'Creative Frontend Developer (Solo)',
    },
    summary: {
      vi: 'Trải nghiệm web 3D không dùng framework cho thương hiệu Solène (New York · Sydney · Toronto): dạo bước qua hành lang triển lãm cong dựng bằng Three.js WebGL với 60 khung trưng bày, chuyển cảnh WAAPI mượt sang trang liệu trình, đổi tiền tệ USD/AUD/CAD tức thì và ngăn đặt lịch trượt ngang.',
      en: 'Zero-framework Three.js WebGL editorial showcase for Solène (New York · Sydney · Toronto): walk a curved 3D museum gallery of 60 treatment frames, glide into detail pages via WAAPI transitions, switch USD/AUD/CAD live, and book through a slide-over drawer.',
    },
    highlights: {
      vi: [
        'Phòng trưng bày 3D cong bằng Three.js r160 WebGL kèm bảng chú thích vẽ Canvas theo font serif, tương tác kéo/cuộn có quán tính và zoom camera mượt vào từng liệu trình.',
        'Hỗ trợ 2 chế độ Gallery 3D / Danh sách 9 liệu trình, tìm kiếm nhanh ⌘K, lưu mục yêu thích và chuyển đổi đa tiền tệ (USD, AUD, CAD) thời gian thực.',
        'Ngăn đặt lịch trượt ngang tùy biến cơ sở (SoHo, Paddington, Yorkville), chuyên viên, phụ kiện spa, thẻ quà tặng và tự tính tổng thời lượng lẫn chi phí.',
      ],
      en: [
        'Curved Three.js r160 WebGL gallery with Canvas-rendered serif museum plaques, inertial scroll/drag glide, and smooth camera focus on each ritual.',
        'Dual 3D Gallery & 9-treatment List views, instant ⌘K quick search, saved rituals, and live multi-currency pricing across USD, AUD, and CAD.',
        'Slide-over booking drawer with studio (SoHo, Paddington, Yorkville), specialist, add-on, and gift card customization calculating session duration and subtotals.',
      ],
    },
    techStack: ['Three.js', 'WebGL', 'Vanilla JS', 'WAAPI', 'HTML5', 'CSS3'],
  },
  {
    id: 'gymday',
    tier: 'more',
    categories: ['media-edtech'],
    title: 'GymDay 2027',
    subtitle: {
      vi: 'PWA theo dõi giảm cân, thực đơn 0 tủ lạnh & Auto-Coach sức khỏe',
      en: 'PWA Weight-Loss, No-Fridge Nutrition & Health Auto-Coach App',
    },
    year: '2026',
    deployHost: 'Vercel',
    liveUrl: 'https://gymday-alpha.vercel.app/',
    githubUrl: 'https://github.com/thinh-raccoon-dev/gymday',
    screenshotPath: 'images/projects/gymday.png',
    accentHex: '#15803D',
    role: {
      vi: 'Creator & Frontend Engineer (Solo)',
      en: 'Creator & Frontend Engineer (Solo)',
    },
    summary: {
      vi: 'Ứng dụng web PWA theo dõi giảm mỡ bền vững và tập luyện an toàn khớp gối trước Tết 2027: check-in 5 thói quen trong 10 giây, lưới Heatmap tiến độ, biểu đồ Recharts, Auto-Coach quét chéo cảnh báo sức khỏe, 29 món ăn không cần tủ lạnh và sao lưu JSON/CSV.',
      en: 'Client-side PWA for sustainable fat loss and knee-safe workouts toward Tet 2027: 10-second 5-habit check-ins, progress heatmaps, Recharts analytics, rule-based Auto-Coach health alerts, 29 no-fridge Vietnamese meal plans, and JSON/CSV export.',
    },
    highlights: {
      vi: [
        '100% Client-side PWA cài trực tiếp lên màn hình điện thoại, lưu bền vững trên trình duyệt kèm xuất/nhập JSON & CSV Excel tiếng Việt.',
        '5 tab thực chiến: Check-in 10 giây & bộ đếm Micro-break 60 phút, biểu đồ Recharts + Auto-Coach 5 quy tắc, 29 món ăn không tủ lạnh và đồng hồ tập 15 phút an toàn khớp gối.',
        'Xây dựng với React 19, TypeScript strict, Tailwind CSS 4, Vite và kiểm thử tự động bằng Vitest.',
      ],
      en: [
        'Installable offline-ready client-side PWA with persistent browser storage plus JSON backup/restore and Vietnamese-friendly CSV export.',
        '5 practical modules: 10-second habit check-in & floating 60m micro-break timer, Recharts + rule-based Auto-Coach, 29 no-fridge meal plans, and knee-safe 15-minute workout timer.',
        'Built with React 19, strict TypeScript, Tailwind CSS 4, Vite, and Vitest automated test coverage.',
      ],
    },
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS 4', 'Recharts', 'Vite', 'PWA'],
  },
  {
    id: 'prm393-studio',
    tier: 'more',
    categories: ['media-edtech'],
    title: 'PRM393 Exam Studio',
    subtitle: {
      vi: 'Web ôn thi 300 câu trắc nghiệm Flutter & Dart cho SV ĐH FPT',
      en: '300-Question Flutter & Dart Exam Studio for FPT Students',
    },
    year: '2026',
    deployHost: 'GitHub Pages',
    liveUrl: 'https://thinh-raccoon-dev.github.io/-nPRM393/',
    githubUrl: 'https://github.com/thinh-raccoon-dev/-nPRM393',
    screenshotPath: 'images/projects/prm393-studio.png',
    accentHex: '#3B82F6',
    role: {
      vi: 'Creator & Frontend Developer',
      en: 'Creator & Frontend Developer',
    },
    summary: {
      vi: 'Công cụ luyện thi 100% tiếng Anh phủ trọn 9 chương môn PRM393 (Mobile Development — Flutter & Dart): gồm 70 câu đọc code có highlight cú pháp, 112 câu bẫy hay ra thi, chế độ Luyện tập giải thích chi tiết và Thi thử SEB chấm thang 10.',
      en: 'English exam-prep studio covering all 9 chapters of FPT University PRM393 (Flutter & Dart), featuring 70 syntax-highlighted code questions, 112 exam-trap filters, instant Practice explanations, and timed SEB Exam simulation.',
    },
    highlights: {
      vi: [
        'Ngân hàng 300 câu hỏi bám sát 9 chương FPT cùng bộ lọc câu đọc code, câu bẫy và câu từng làm sai.',
        '2 chế độ linh hoạt: Luyện tập giải thích ngay & Thi thử đếm ngược SEB phân tích tỷ lệ đúng từng chương.',
        'Lưu tiến độ thông minh ngay trên trình duyệt, tốc độ tải tức thì trên GitHub Pages.',
      ],
      en: [
        '300 curated English questions across 9 chapters with smart filters for code reading, exam traps, and missed items.',
        'Dual Practice mode with immediate explanations and timed SEB Exam mode with per-chapter analytics.',
        'Zero-latency static architecture with client-side progress persistence on GitHub Pages.',
      ],
    },
    techStack: ['JavaScript', 'HTML5', 'CSS3', 'Flutter & Dart'],
  },
  {
    id: 'dtst-landing',
    tier: 'more',
    categories: ['creative'],
    title: 'Đồng Tháp Smart Travel',
    subtitle: {
      vi: 'Landing page giới thiệu sản phẩm & đăng ký Beta du lịch số',
      en: 'Product Launch & Beta Sign-up Landing Page',
    },
    year: '2026',
    deployHost: 'Vercel',
    liveUrl: 'https://dtst-landing-page.vercel.app',
    githubUrl: 'https://github.com/thinh-raccoon-dev/DTST_LandingPage',
    screenshotPath: 'images/projects/dtst-landing.png',
    accentHex: '#10B981',
    role: {
      vi: 'Frontend Developer (Nhóm GRC490)',
      en: 'Frontend Developer (GRC490 Team)',
    },
    summary: {
      vi: 'Trang giới thiệu trực quan cho sáng kiến Du lịch Thông minh Đồng Tháp (GRC490), làm nổi bật bản sắc Đất Sen Hồng qua bố cục kể chuyện mạch lạc, thẻ lịch trình mẫu, huy hiệu QR và luồng đăng ký trải nghiệm Beta.',
      en: 'Product marketing and beta launch page for the GRC490 Dong Thap Smart Travel initiative, blending regional visual storytelling with itinerary previews, QR mission highlights, and validated beta onboarding.',
    },
    highlights: {
      vi: [
        'Xây dựng nhanh, nhẹ trên React 19 + Vite 8 + Tailwind CSS 4 với cấu trúc component tái sử dụng.',
        'Thiết kế thẻ giao diện minh họa lịch trình, quét mã QR và mở khóa huy hiệu sinh động.',
        'Luồng đăng ký Beta validate đầy đủ phía client, sẵn sàng nối endpoint thu thập người dùng thật.',
      ],
      en: [
        'Fast React 19 + Vite 8 + Tailwind CSS 4 build with clean reusable storytelling sections.',
        'Illustrative floating cards spotlighting daily itineraries, QR mission scanning, and badge unlocks.',
        'Client-validated Beta sign-up flow ready for live HTTPS submission endpoints.',
      ],
    },
    techStack: ['React 19', 'Vite', 'Tailwind CSS 4', 'JavaScript'],
  },
  {
    id: 'raccoon-phim',
    tier: 'more',
    categories: ['media-edtech', 'fullstack'],
    title: 'Raccoon.phim',
    subtitle: {
      vi: 'Ứng dụng xem phim online Vietsub HD & nhánh Full-stack',
      en: 'Vietsub HD Online Movie Streaming App & Full-stack Edition',
    },
    year: '2026',
    deployHost: 'Vercel',
    liveUrl: 'https://raccoon-phim-v1-0-0.vercel.app',
    githubUrl: 'https://github.com/thinh-raccoon-dev/Raccoon.phimV1.0.0',
    screenshotPath: 'images/projects/raccoon-phim.png',
    accentHex: '#C084FC',
    role: {
      vi: 'Full-stack Developer (Solo)',
      en: 'Full-stack Developer (Solo)',
    },
    summary: {
      vi: 'Dự án web xem phim cá nhân mang thương hiệu Raccoon: tìm kiếm nhanh phim lẻ, phim bộ, anime Vietsub HD không quảng cáo qua OPhim API, đồng thời cung cấp kiến trúc backend Express + MongoDB cho kho dữ liệu riêng.',
      en: 'Raccoon-branded Vietsub HD streaming app supporting instant search across movies, series, and anime via OPhim API alongside a full-stack Next.js + Express + MongoDB backend architecture.',
    },
    highlights: {
      vi: [
        'Tìm kiếm phim tức thì theo từ khóa, thể loại, quốc gia với giao diện rạp chiếu tối mượt mà.',
        'Cung cấp song song luồng dữ liệu OPhim API và backend REST Express + Mongoose + MongoDB.',
        'Tối ưu trải nghiệm xem phim mượt trên cả máy tính lẫn điện thoại, deploy trực tiếp trên Vercel.',
      ],
      en: [
        'Fast movie and anime search across genres and regions wrapped in a responsive dark cinema UI.',
        'Supports both OPhim API integration and a full-stack Express + Mongoose + MongoDB backend branch.',
        'Responsive video playback layout deployed live on Vercel.',
      ],
    },
    techStack: ['Next.js', 'JavaScript', 'Express 5', 'MongoDB', 'REST API'],
  },
  {
    id: 'rimberio-coffee',
    tier: 'more',
    categories: ['creative'],
    title: 'Rimberio Coffee',
    subtitle: {
      vi: 'Landing page thương hiệu cà phê thủ công tối giản',
      en: 'Minimalist Artisanal Coffee Brand Landing Page',
    },
    year: '2026',
    deployHost: 'GitHub Pages',
    liveUrl: 'https://thinh-raccoon-dev.github.io/RimberioCoffee/',
    githubUrl: 'https://github.com/thinh-raccoon-dev/RimberioCoffee',
    screenshotPath: 'images/projects/rimberio-coffee.png',
    accentHex: '#C89B6E',
    role: {
      vi: 'Frontend Developer (Solo)',
      en: 'Frontend Developer (Solo)',
    },
    summary: {
      vi: 'Landing page giới thiệu quán cà phê mang sắc kem ấm áp, chú trọng bố cục gọn gàng, tốc độ tải siêu nhanh thuần HTML/CSS/JS và trải nghiệm mượt mà trên di động.',
      en: 'Warm cream-toned coffee brand landing page built with clean semantic HTML, CSS, and vanilla JavaScript for instant loading and balanced mobile responsiveness.',
    },
    highlights: {
      vi: [
        'Bảng màu nâu cà phê – kem ấm dịu mắt cùng minh họa tách cà phê bốc khói mềm mại.',
        'Code thuần HTML5/CSS3/JS siêu nhẹ, đạt tốc độ tải gần như tức thì trên GitHub Pages.',
        'Bố cục responsive gọn gàng cho thực đơn, câu chuyện thương hiệu và nút đặt hàng nhanh.',
      ],
      en: [
        'Warm espresso-and-cream palette paired with clean illustrated hero framing.',
        'Lightweight zero-dependency HTML5/CSS3/JS codebase delivering near-instant loads on GitHub Pages.',
        'Responsive menu, story, and ordering CTA layout adapted across desktop and mobile.',
      ],
    },
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
  },
];
