# Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Mô tả

Bài thực hành thiết kế bảng giá dịch vụ gồm 3 gói (**Starter**, **Pro**, **Team**) hoàn toàn bằng **HTML5** và **CSS3 thuần** (không dùng Bootstrap):
- Gói **Pro** (*Phổ biến nhất*) được làm nổi bật bằng viền, đổ bóng và hiệu ứng nâng lên (`translateY(-14px)`), cùng nội dung cập nhật **Bootstrap 6**.
- Bố cục lưới 3 cột bằng CSS Grid trên desktop, tự động xếp thành 1 cột trên màn hình nhỏ (`<= 760px`).

## Cấu trúc thư mục

```text
ex24/
├── css/
│   └── style.css    # Bố cục CSS Grid, biến CSS và hiệu ứng hover/nổi bật
├── index.html       # Trang HTML chính chứa bảng giá 3 gói
└── README.md        # Tài liệu hướng dẫn
```

## Cách chạy

1. Mở thư mục `ex24/`.
2. Mở trực tiếp tệp `index.html` bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox...) hoặc chạy qua Live Server trong VS Code.

## Công nghệ

- **HTML5**: Cấu trúc ngữ nghĩa (`main`, `header`, `section`, `article`, `ul`, `button`).
- **CSS3 thuần**: CSS Grid (`repeat(3, 1fr)`), CSS Variables (`:root`), `transition`, `transform` và Media Queries.

## Tác giả

- Mã sinh viên: `2551260993` — Học phần `CSE122`

## Ảnh minh họa

Sơ đồ bố cục bảng giá 3 gói (`pricing-grid`):

```text
+-----------------------------------------------------------------------+
|                  header: Bảng giá khoá học                            |
+-----------------------+-----------------------+-----------------------+
|  Starter (Cơ bản)     |  Pro (Phổ biến nhất)  |  Team (Nâng cao)      |
|  0 đ                  |  499 k/tháng          |  1.2 tr/tháng         |
|  - 12 bài HTML/CSS    |  - 30 bài HTML/CSS/JS |  - Mọi quyền lợi Pro  |
|  - Video hướng dẫn    |  - Bootstrap 6        |  - Dự án nhóm         |
|  - Hỗ trợ qua email   |  - Chấm bài + phản hồi|  - Mentor riêng       |
|  [     Bắt đầu     ]  |  - Hỗ trợ 1-1         |  [      Liên hệ     ] |
|                       |  [   Đăng ký ngay   ] |                       |
+-----------------------+-----------------------+-----------------------+
```

> Ghi chú: Mở `index.html` trên trình duyệt và chụp màn hình nếu muốn nhúng ảnh chụp thực tế vào mục này.
