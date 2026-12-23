# Bài 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

Trang web mô phỏng một **tờ lịch bloc truyền thống** kết hợp biểu mẫu tra cứu: người dùng nhập Ngày, Tháng, Năm và bấm **In lịch**, tờ lịch cập nhật ngay lập tức mà **không tải lại trang**.

## 1. Chức năng chính

- **Tờ lịch bloc** hiển thị căn giữa 4 dòng thông tin:
  - Năm (chữ đỏ `#C62828`, 14px).
  - Tháng (chữ xanh `#1565C0`, 18px), ví dụ `Tháng 12`.
  - Số ngày (chữ đỏ `#C62828`, 52px, in đậm).
  - Thứ trong tuần (chữ xanh `#1565C0`, 18px), tự động tính chính xác từ Ngày/Tháng/Năm.
- **Dòng lời chào** in nghiêng màu đỏ, tự lấy giờ thực tế của máy tính (`new Date().getHours()`):
  - Trước 12 giờ: `Chào buổi sáng!`
  - Từ 12 đến 17 giờ: `Chào buổi chiều!`
  - Từ 18 giờ trở đi: `Chào buổi tối!`
- **Biểu mẫu tra cứu** viền xanh 2px gồm 3 ô nhập số (Ngày, Tháng, Năm) và nút **In lịch**.
- **Kiểm tra dữ liệu đầu vào** (hiện thông báo lỗi thân thiện, không dùng `alert`):
  - Bỏ trống hoặc nhập không phải số nguyên dương.
  - Tháng ngoài khoảng 1–12, Năm ngoài khoảng 1–9999.
  - Ngày vượt quá số ngày của tháng (có tính năm nhuận, ví dụ 29/02 hợp lệ với năm nhuận, không hợp lệ với năm thường).
- **Khởi tạo thông minh**: khi mới mở trang, tờ lịch và biểu mẫu tự điền theo ngày hiện tại của máy.
- **Lời chào tự cập nhật** mỗi phút nếu trang mở qua ranh giới chuyển buổi.

## 2. Cấu trúc thư mục

```text
ex12/
├── index.html          # Trang chính (HTML5 semantic)
├── css/
│   └── style.css       # Toàn bộ CSS, gồm biến màu, giao diện và responsive
├── js/
│   └── script.js       # Toàn bộ JavaScript xử lý in lịch và lời chào
├── images/
│   └── Nen.gif         # Ảnh nền lặp (placeholder tự tạo, có thể thay bằng ảnh của đề)
└── README.md           # Tài liệu bài làm
```

## 3. Kỹ thuật sử dụng

| Kỹ thuật | Vai trò |
|---|---|
| `new Date(year, monthIndex, day)` / `setFullYear` | Tạo đối tượng ngày từ Ngày/Tháng/Năm người dùng nhập. |
| `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })` | Định dạng thứ trong tuần theo tiếng Việt. |
| `new Date().getHours()` | Xác định buổi trong ngày để in lời chào. |
| `form.addEventListener('submit', ...)` + `event.preventDefault()` | Bắt sự kiện gửi biểu mẫu và chặn trình duyệt tải lại trang. |
| `textContent` | Ghi dữ liệu ra tờ lịch an toàn, tránh chèn HTML không mong muốn. |
| CSS Custom Properties (`:root`) | Quản lý bảng màu tập trung, dễ đổi giao diện. |
| Flexbox + Media Queries | Căn giữa khung, dàn biểu mẫu và co giãn tốt trên màn hình nhỏ. |

## 4. Ghi chú về giao diện & responsive

- Khung chính rộng tối đa `420px`, nền trắng trong mờ `rgba(255, 255, 255, 0.94)`, bo góc 10px, đổ bóng.
- Ảnh nền `images/Nen.gif` lặp lại trên nền trang. Do đề gốc cung cấp sẵn `Anh/Bai12/Nen.gif`, bản này dùng một ảnh GIF họa tiết nhẹ tự tạo cùng tên để trang hiển thị đầy đủ; khi có tệp gốc chỉ cần **thay thế** `ex12/images/Nen.gif`.
- Màu sắc khai báo trong `:root` của `css/style.css`:
  - Đỏ nhấn: `--mau-do: #c62828`
  - Xanh dương: `--mau-xanh: #1565c0`
  - Nền nút: `--nen-nut: #4a6572`
- Responsive:
  - Từ `460px` trở xuống: khung thu gọn, cỡ số ngày giảm còn 44px, biểu mẫu xuống dòng gọn gàng, nút **In lịch** trải rộng toàn hàng.
  - Từ `320px` trở xuống: tiếp tục co nhóm ô nhập và cỡ số ngày để không tràn ngang.
- Có xử lý `prefers-reduced-motion` để tắt hiệu ứng chuyển động nhẹ khi người dùng yêu cầu.
- Các trạng thái tương tác đều có `:focus` / `:focus-visible` rõ ràng, phục vụ truy cập bằng bàn phím.

## 5. Cách chạy

Mở trực tiếp `ex12/index.html` bằng trình duyệt, hoặc chạy một máy chủ tĩnh bất kỳ (ví dụ `npx serve ex12` hoặc Live Server trong VS Code) rồi truy cập trang chính.

## 6. Kiểm thử thủ công gợi ý

| Thao tác | Kỳ vọng |
|---|---|
| Mở trang lần đầu | Hiển thị ngày/tháng/năm hiện tại, đúng thứ trong tuần và lời chào theo giờ máy. |
| Nhập 24 / 12 / 2026 → **In lịch** | Tờ lịch hiện `2026`, `Tháng 12`, `24`, `Thứ hai`; trang không tải lại. |
| Nhập 29 / 02 / 2024 | Hợp lệ (năm nhuận), hiện `Thứ năm`. |
| Nhập 29 / 02 / 2026 | Hiện thông báo tháng 2 năm 2026 chỉ có 28 ngày. |
| Nhập 31 / 04 / 2026 | Hiện thông báo tháng 4 chỉ có 30 ngày. |
| Nhập tháng 13 hoặc bỏ trống | Hiện thông báo lỗi yêu cầu nhập đúng. |

## 7. Tác giả

- Sinh viên: Nguyễn Đức Nguyên — `NGUYEN DUC NGUYEN`
- Lớp: `67ANM1`
- Môn: CSE122 — Phát triển ứng dụng Web cơ bản
- Repo: <https://github.com/NgnNguen/cse122-2551271191>
