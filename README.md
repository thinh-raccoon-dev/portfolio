# portfolio

Portfolio cá nhân của **Lại Văn Thịnh (`Thinh.Raccoon.Dev`)** — Creative Full-stack Developer.

- **Live (Cloudflare Workers):** https://portfolio.thinh-raccoon.workers.dev
- **GitHub:** https://github.com/thinh-raccoon-dev/portfolio

## Điểm nổi bật

- **Nhận diện Nocturnal Raccoon + Light Mode:** Giao diện tối Than Chì / Xanh Navy hòa quyện chân dung gấu mèo vest + chế độ sáng kem ấm đạt chuẩn tương phản WCAG 2.2 AA.
- **Linh thú Raccoon 2 lớp:** Chân dung nghiêng 3D ở Hero + linh thú SVG tương tác (mắt dõi theo chuột, tự đeo/tháo kính râm theo Sáng/Tối, thanh tiến độ cuộn đuôi sọc, thò đầu phản ứng tại mục Liên hệ).
- **Chuyển động không lặp lại:** Sân khấu Poster 100vh + chân dung từ tính `Magnet`, bức tường Marquee 2 hàng ảnh 420×270 trượt ngược chiều theo cuộn, `About Me` sáng chữ từng ký tự + trục hành trình tự vẽ SVG (`GSAP ScrollTrigger` + `Lenis`), tấm `Services` trắng `#FFFFFF` bo góc 60px, 4 thẻ dự án Flagship Bento xếp chồng thu nhỏ, danh mục lọc 11 dự án có ảnh preview nổi bám chuột (`Motion`) và thẻ kỹ năng đối chiếu trực tiếp sang dự án live.
- **11 dự án đã triển khai thực tế:** 4 Flagship (ALBA 34, Solène — Pearl Rituals `nailplus.vercel.app`, Đồng Tháp Go `dongthapgo.com`, Law Office `law-office-alpha.vercel.app`) cùng Kamigo (`thinh-raccoon-dev.github.io/kamigo`), KŌBŌ Flagship Store, GymDay 2027 (`gymday-alpha.vercel.app`), PRM393 Exam Studio, Đồng Tháp Smart Travel, Raccoon.phim và Rimberio Coffee.
- **Song ngữ VI / EN** & **Liên hệ đa kênh không cần backend** (Email, 2 SĐT, Zalo, Telegram, Facebook, GitHub + trình soạn nhanh Gmail/Zalo/Telegram).

## Công nghệ

React 19 · Vite 6 · TypeScript · Tailwind CSS 4 · GSAP ScrollTrigger · Motion · Lenis · Vitest · Cloudflare Workers Static Assets

## Chạy cục bộ & Đóng gói

```bash
npm install
npm run dev        # Chạy local tại http://localhost:5173
npm test           # Chạy 23 unit & component tests (Vitest)
npm run typecheck  # Kiểm tra TypeScript strict
npm run build      # Đóng gói production vào thư mục dist/
```
