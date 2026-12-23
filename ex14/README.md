# Bài 14 — Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

Trang giới thiệu **6 kỳ quan thiên nhiên Việt Nam** dưới dạng lưới thẻ 3 cột × 2 hàng. Toàn bộ thẻ được **kết xuất từ mảng dữ liệu đối tượng JavaScript**, kết hợp lưới CSS Grid và giao diện xanh lá – vàng nổi bật.

## 1. Chức năng chính

- **Dải tiêu đề** `<header>` nền xanh lá đậm `#2E7D32`, tiêu đề chữ vàng tươi `#FFEB3B` căn giữa.
- **Đoạn dẫn nhập** `.dan-nhap` chữ xanh đậm `#1b5e20`, in nghiêng, có đường kẻ ngăn cách bên dưới màu `#e0e6df`.
- **Lưới 6 kỳ quan** `.luoi-ky-quan`: CSS Grid `repeat(3, 1fr)`, `gap: 18px`, `padding: 20px 24px`.
- **6 thẻ kỳ quan** `<article class="the">`:
  - Ảnh cao `150px`, `object-fit: cover`, viền đáy `3px solid #2E7D32`.
  - Tiêu đề đánh số từ `1.` đến `6.`.
  - Đoạn mô tả ngắn gọn theo đúng đề bài.
- **Dữ liệu JS**: mảng `danhSachKyQuan` gồm 6 đối tượng (số thứ tự, tên, đường dẫn ảnh, mô tả); hàm `taoTheKyQuan()` tạo DOM bằng `document.createElement` và `textContent`.

## 2. Danh sách kỳ quan

| STT | Tên kỳ quan | Ảnh | Mô tả |
|---|---|---|---|
| 1 | Vịnh Hạ Long | `images/1-vinh-ha-long.jpg` | Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh. |
| 2 | Hang Sơn Đoòng | `images/2-son-doong.jpg` | Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình. |
| 3 | Thác Bản Giốc | `images/3-thac-ban-gioc.jpg` | Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng. |
| 4 | Fansipan | `images/4-fansipan.jpg` | “Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai. |
| 5 | Đồng bằng sông Cửu Long | `images/5-mekong.jpg` | Vựa lúa, miệt vườn sông nước trù phú miền Nam. |
| 6 | Động Phong Nha | `images/6-phong-nha.jpg` | Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới. |

## 3. Cấu trúc thư mục

```text
ex14/
├── index.html          # Trang chính: header, đoạn dẫn nhập, khung lưới rỗng, nạp JS
├── css/
│   └── style.css       # Toàn bộ CSS: biến màu, header, lưới Grid, thẻ, responsive
├── js/
│   └── script.js       # Mảng dữ liệu và hàm kết xuất 6 thẻ kỳ quan
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── README.md           # Tài liệu bài làm
```

## 4. Kỹ thuật sử dụng

| Kỹ thuật | Vai trò |
|---|---|
| Mảng đối tượng JavaScript | Lưu trữ dữ liệu 6 kỳ quan (STT, tên, ảnh, mô tả) tách khỏi phần hiển thị. |
| `document.createElement` + `textContent` | Kết xuất thẻ an toàn, tránh chèn HTML ngoài ý muốn. |
| `DocumentFragment` | Gom đủ 6 thẻ rồi chèn một lần, giảm thao tác DOM. |
| CSS Grid `repeat(3, 1fr)` | Tạo lưới 3 cột × 2 hàng, khoảng cách 18px. |
| `object-fit: cover` | Ảnh luôn lấp đầy khung cao 150px mà không bị méo. |
| CSS Custom Properties (`:root`) | Quản lý bảng màu, kích thước, bóng đổ tập trung. |
| Media Queries + `prefers-reduced-motion` | Tự chuyển 2 cột / 1 cột trên màn hình nhỏ và tôn trọng lựa chọn giảm chuyển động. |

## 5. Ghi chú về giao diện & responsive

- Nội dung chính giới hạn `760px`, căn giữa; dải tiêu đề xanh trải rộng toàn trang.
- Ảnh có viền đáy xanh lá `3px solid #2E7D32`, thẻ bo góc `8px`, viền `1px solid #e0e6df`.
- Hiệu ứng nổi nhẹ khi rê chuột lên thẻ (`translateY(-3px)` + bóng đổ xanh).
- Responsive:
  - Từ `700px` trở xuống: lưới còn 2 cột.
  - Từ `480px` trở xuống: lưới còn 1 cột, giảm padding cho gọn.
- Khi tắt JavaScript, trang hiển thị thông báo nhắc bật JavaScript trong thẻ `<noscript>`.

## 6. Cách chạy

Mở trực tiếp `ex14/index.html` bằng trình duyệt, hoặc chạy máy chủ tĩnh (ví dụ `npx serve ex14` / Live Server trong VS Code).

## 7. Kiểm thử thủ công gợi ý

| Thao tác | Kỳ vọng |
|---|---|
| Mở trang | Header xanh lá – chữ vàng; đoạn dẫn nhập in nghiêng xanh đậm có đường kẻ dưới. |
| Quan sát lưới | Đủ 6 thẻ xếp 3 cột × 2 hàng, ảnh cao 150px, viền đáy xanh lá 3px. |
| Kiểm tra tiêu đề | Lần lượt `1. Vịnh Hạ Long` đến `6. Động Phong Nha`. |
| Thu nhỏ cửa sổ | Dưới 700px còn 2 cột; dưới 480px còn 1 cột, không tràn ngang. |
| Rê chuột lên thẻ | Thẻ nổi nhẹ lên và bóng đổ đậm hơn. |

## 8. Tác giả

- Sinh viên: Nguyễn Đức Nguyên — `NGUYEN DUC NGUYEN`
- Lớp: `67ANM1`
- Môn: CSE122 — Phát triển ứng dụng Web cơ bản
- Repo: <https://github.com/NgnNguen/cse122-2551271191>
