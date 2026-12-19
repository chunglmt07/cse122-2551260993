# Bài 22 — Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Mô tả

Bài thực hành xây dựng tính năng chuyển đổi giao diện **Sáng / Tối (Light / Dark Mode)** bằng **CSS Variables** và **JavaScript**:
- Toàn bộ bảng màu được khai báo trong `:root` và ghi đè khi `<body>` có class `.dark`.
- Nút gạt (toggle switch) cho phép chuyển đổi mượt mà nhờ thuộc tính `transition`.
- Trạng thái giao diện được lưu lại bằng `localStorage` để giữ nguyên lựa chọn khi tải lại trang.

## Cấu trúc thư mục

```text
ex22/
├── css/
│   └── style.css    # Định nghĩa CSS Variables, giao diện Sáng/Tối và hiệu ứng chuyển màu
├── js/
│   └── script.js    # Xử lý bật/tắt class .dark và lưu trạng thái vào localStorage
├── index.html       # Trang HTML chính
└── README.md        # Tài liệu hướng dẫn
```

## Cách chạy

1. Mở thư mục `ex22/`.
2. Mở trực tiếp tệp `index.html` bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox...) hoặc chạy qua Live Server trong VS Code.
3. Nhấn nút gạt ở góc trên bên phải để chuyển đổi qua lại giữa chế độ Sáng và Tối.

## Công nghệ

- **HTML5**: Cấu trúc ngữ nghĩa (`main`, `header`, `section`) và thuộc tính trợ năng (`aria-label`, `aria-live="polite"`).
- **CSS3**: CSS Variables (`:root`, `body.dark`), Flexbox, `transition` và `:focus-visible`.
- **JavaScript (ES6)**: Nạp bằng `defer`, thao tác DOM và `localStorage`.

## Tác giả

- Mã sinh viên: `2551260993` — Học phần `CSE122`
