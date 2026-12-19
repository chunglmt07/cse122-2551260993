# Bài 21 — Bố cục trang web 4 vùng (CSS Grid)

## Mô tả

Bài thực hành xây dựng giao diện trang web bố cục 4 vùng chuẩn bằng **CSS Grid** (`banner`, `menu`, `main`, `qc`), kết hợp hỗ trợ responsive trên màn hình nhỏ (`<= 760px`), biến CSS cho bảng màu, và các thuộc tính trợ năng (`aria-label`, `aria-current="page"`).

Trang gồm 4 khu vực chính:
- **Banner (`banner`)**: Thanh tiêu đề trên cùng hiển thị logo (`LogoTT.gif`) và ảnh nền (`Nen_banner.jpg`).
- **Menu chính (`menu`)**: Thanh điều hướng bên trái (rộng `200px`) với danh sách liên kết và trạng thái mục đang chọn.
- **Nội dung chính (`main`)**: Vùng trung tâm chứa tiêu đề, menu con nằm ngang có thể bấm (`Đảo chuỗi`, `Phân tích chuỗi`, `Tìm và thay thế`) và khung nội dung nền họa tiết (`Nen6.GIF`).
- **Quảng cáo (`qc`)**: Cột bên phải (rộng `160px`) hiển thị các banner quảng cáo (`Qcao01.gif`, `Qcao02.gif`).

## Cấu trúc thư mục

```text
ex21/
├── css/
│   └── style.css        # Định nghĩa CSS Grid 4 vùng, biến màu và responsive
├── images/
│   ├── LogoTT.gif       # Logo Trung Tâm Tin học
│   ├── Nen6.GIF         # Ảnh nền họa tiết cho khung nội dung
│   ├── Nen_banner.jpg   # Ảnh nền cho vùng banner
│   ├── Qcao01.gif       # Ảnh quảng cáo 1
│   └── Qcao02.gif       # Ảnh quảng cáo 2
├── js/
│   └── script.js        # Xử lý trạng thái active / aria-current cho menu
├── index.html           # Trang HTML chính
└── README.md            # Tài liệu hướng dẫn
```

## Cách chạy

1. Tải hoặc mở thư mục `ex21/`.
2. Mở trực tiếp tệp `index.html` bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox...), hoặc chạy qua Live Server trong VS Code.

## Công nghệ

- **HTML5**: Cấu trúc ngữ nghĩa (`header`, `nav`, `main`, `aside`) và thuộc tính trợ năng (`aria-label`, `aria-current`).
- **CSS3**: CSS Grid Layout (`grid-template-areas`), CSS Variables (`:root`), Flexbox và Media Queries.
- **JavaScript (ES6)**: Tải bất đồng bộ với `defer`, cập nhật trạng thái mục menu đang chọn.

## Tác giả

- Mã sinh viên: `2551260993` — Học phần `CSE122`

## Ảnh minh họa

Sơ đồ bố cục 4 vùng (`banner`, `menu`, `main`, `qc`):

```text
+-------------------------------------------------------+
|  banner (LogoTT.gif + Nen_banner.jpg, nền #C62828)    |
+-------------+-----------------------------+-----------+
|  menu       |  main                       |  qc       |
|  (200px)    |  - Tiêu đề                  |  (160px)  |
|             |  - menu-con (3 liên kết)    |  Qcao01   |
|             |  - noi-dung-con (Nen6.GIF)  |  Qcao02   |
+-------------+-----------------------------+-----------+
```

> Ghi chú: Mở `index.html` trên trình duyệt và chụp màn hình lưu thành `screenshot.png` nếu muốn nhúng ảnh chụp thực tế vào mục này.
