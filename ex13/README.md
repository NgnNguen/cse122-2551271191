# Bài 13 — Đồng hồ số điện tử thời gian thực (setInterval)

Trang web hiển thị **đồng hồ điện tử LED 7 thanh** theo thời gian thực dưới dạng `hh:mm:ss`, kèm **lời chào theo giờ hệ thống**. Các chữ số được ghép từ ảnh GIF `00.gif` đến `09.gif` và hai dấu hai chấm nhấp nháy dùng ảnh `haicham.gif`.

## 1. Chức năng chính

- **Khung đồng hồ nền đen** (`#000000`) bo góc lớn, hiển thị 6 chữ số:
  - 2 chữ số Giờ (00–23).
  - 2 chữ số Phút (00–59).
  - 2 chữ số Giây (00–59).
- **Dấu hai chấm nhấp nháy**: hai ảnh `haicham.gif` sáng ở giây chẵn và tắt ở giây lẻ, tạo nhịp đồng hồ tự nhiên.
- **Lời chào theo giờ hệ thống** đặt trong thẻ trắng bo góc, chữ đỏ cỡ lớn kiểu Times New Roman:
  - Trước 12 giờ: `Chào buổi sáng`
  - Từ 12 đến 17 giờ: `Chào buổi chiều`
  - Từ 18 giờ trở đi: `Chào buổi tối`
- **Tự cập nhật mỗi giây** bằng `setInterval(capNhat, 1000)`, hiển thị đúng ngay khi tải trang.
- **Hỗ trợ trình đọc màn hình**: có dòng văn bản ẩn mô tả giờ hiện tại dạng `Bây giờ là hh:mm:ss`.

## 2. Cấu trúc thư mục

```text
ex13/
├── index.html          # Trang chính (HTML5 semantic)
├── css/
│   └── style.css       # Toàn bộ CSS: biến màu, khung LED, thẻ lời chào, responsive
├── js/
│   └── script.js       # Toàn bộ JavaScript: tách chữ số, đổi ảnh, lời chào, setInterval
├── images/
│   ├── 00.gif … 09.gif # Bộ ảnh chữ số LED 7 thanh (16×21 px, tài nguyên của đề)
│   └── haicham.gif     # Ảnh dấu hai chấm (16×21 px, tài nguyên của đề)
└── README.md           # Tài liệu bài làm
```

## 3. Kỹ thuật sử dụng

| Kỹ thuật | Vai trò |
|---|---|
| `new Date()` | Lấy giờ, phút, giây và giờ hệ thống hiện tại. |
| `Math.floor(n / 10)` | Tách chữ số hàng chục của giờ/phút/giây. |
| `n % 10` | Tách chữ số hàng đơn vị của giờ/phút/giây. |
| Ánh xạ `00.gif` → `09.gif` | Đổi thuộc tính `src` của 6 thẻ `<img>` theo từng chữ số. |
| `setInterval(capNhat, 1000)` | Gọi hàm cập nhật mỗi 1 giây để đồng hồ tự nhảy. |
| `classList.toggle('an', ...)` | Bật/tắt dấu hai chấm theo nhịp chẵn–lẻ của giây. |
| CSS Custom Properties (`:root`) | Quản lý bảng màu, kích thước chữ số và bo góc tập trung. |
| Flexbox + `clamp()` + Media Queries | Căn giữa khung, co giãn chữ số và thẻ lời chào trên mọi màn hình. |

## 4. Ghi chú về giao diện & responsive

- Khung chính rộng tối đa `760px`, đặt giữa trang.
- Khung đồng hồ cao tối thiểu `230px`, nền đen `#000000`, bo góc tối đa `24px`.
- Chữ số và dấu hai chấm rộng `64px` ở màn hình lớn, tự thu nhỏ theo chiều rộng màn hình (`clamp(26px, 8.4vw, 64px)`), nhờ đó đồng hồ không bị tràn ngang trên điện thoại.
- Thẻ lời chào rộng `88%`, nền trắng, bo góc lớn, chữ đỏ `#c62828` cỡ tối đa `74px`, tự co còn khoảng `32px` trên màn hình nhỏ.
- Có xử lý `prefers-reduced-motion` để tắt hiệu ứng chuyển sắc khi người dùng yêu cầu.

## 5. Cách chạy

Mở trực tiếp `ex13/index.html` bằng trình duyệt, hoặc chạy một máy chủ tĩnh (ví dụ `npx serve ex13` / Live Server trong VS Code) rồi truy cập trang chính.

## 6. Kiểm thử thủ công gợi ý

| Thao tác | Kỳ vọng |
|---|---|
| Mở trang lần đầu | Đồng hồ hiển thị đúng giờ hệ thống, không có ảnh lỗi; lời chào đúng buổi. |
| Quan sát sau mỗi giây | Chữ số giây thay đổi đều; dấu hai chấm nhấp nháy theo nhịp chẵn–lẻ. |
| Thời điểm 08:05:09 | Ảnh hiển thị đúng `08` giờ, `05` phút, `09` giây (đúng từng chữ số). |
| Trước 12 giờ | Hiện `Chào buổi sáng`. |
| Từ 12 đến 17 giờ | Hiện `Chào buổi chiều`. |
| Từ 18 giờ trở đi | Hiện `Chào buổi tối`. |
| Thu nhỏ cửa sổ về 320–390 px | Khung đồng hồ và thẻ lời chào co gọn, không tràn ngang. |

## 7. Tác giả

- Sinh viên: Nguyễn Đức Nguyên — `NGUYEN DUC NGUYEN`
- Lớp: `67ANM1`
- Môn: CSE122 — Phát triển ứng dụng Web cơ bản
- Repo: <https://github.com/NgnNguen/cse122-2551271191>
