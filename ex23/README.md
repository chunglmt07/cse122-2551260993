# Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Mô tả

Bài thực hành xây dựng thư viện ảnh dạng lưới (Gallery Grid) bằng **HTML5** và **CSS3**:
- Bố cục lưới responsive (`3` cột trên màn hình lớn, `2` cột trên tablet `<= 760px`, `1` cột trên điện thoại `<= 480px`).
- Khi rê chuột (`:hover`) hoặc di chuyển bằng bàn phím (`:focus-visible`) vào từng thẻ ảnh, ảnh phóng to mượt mà (`transform: scale(1.12)`) trong khung `overflow: hidden` và hiển thị lớp phủ chú thích ở cạnh dưới.

## Cấu trúc thư mục

```text
ex23/
├── css/
│   └── style.css               # Bố cục CSS Grid, biến CSS và hiệu ứng Hover Zoom
├── images/
│   ├── 1-vinh-ha-long.jpg      # Ảnh Vịnh Hạ Long
│   ├── 2-son-doong.jpg         # Ảnh Hang Sơn Đoòng
│   ├── 3-thac-ban-gioc.jpg     # Ảnh Thác Bản Giốc
│   ├── 4-fansipan.jpg          # Ảnh Fansipan
│   ├── 5-mekong.jpg            # Ảnh Đồng bằng sông Cửu Long
│   └── 6-phong-nha.jpg         # Ảnh Động Phong Nha
├── index.html                  # Trang HTML chính
└── README.md                   # Tài liệu hướng dẫn
```

## Cách chạy

1. Mở thư mục `ex23/`.
2. Mở trực tiếp tệp `index.html` bằng trình duyệt web bất kỳ (Chrome, Edge, Firefox...) hoặc chạy qua Live Server trong VS Code.
3. Rê chuột lên từng ảnh hoặc nhấn `Tab` để xem hiệu ứng phóng to và lớp phủ chú thích.

## Công nghệ

- **HTML5**: Cấu trúc ngữ nghĩa (`main`, `header`, `section`, `figure`, `figcaption`) và khai báo sẵn `width`/`height` cho ảnh để tránh nhảy bố cục.
- **CSS3**: CSS Grid (`repeat(3, 1fr)`), CSS Variables (`:root`), `object-fit: cover`, `transition`, `transform` và Media Queries.

## Tác giả

- Mã sinh viên: `2551260993` — Học phần `CSE122`

## Ảnh minh họa

Sơ đồ bố cục lưới thư viện ảnh (`gallery-grid`):

```text
+-------------------------------------------------------------------+
|  header: Thư viện ảnh — Hiệu ứng Hover                            |
+---------------------+---------------------+-----------------------+
|  [1] Vịnh Hạ Long   |  [2] Hang Sơn Đoòng |  [3] Thác Bản Giốc    |
|   (hover: zoom +    |   (hover: zoom +    |   (hover: zoom +      |
|    lớp phủ caption) |    lớp phủ caption) |    lớp phủ caption)   |
+---------------------+---------------------+-----------------------+
|  [4] Fansipan       |  [5] Sông Cửu Long  |  [6] Động Phong Nha   |
+---------------------+---------------------+-----------------------+
```

> Ghi chú: Mở `index.html` trên trình duyệt và chụp màn hình nếu muốn nhúng ảnh chụp thực tế vào mục này.
