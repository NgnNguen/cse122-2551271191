# Bài 15 — Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

Trang web mô phỏng một **máy tính bỏ túi** hoạt động thực tế: bàn phím lưới 4 cột × 5 hàng, màn hình 2 dòng kiểu LED xanh rêu, tính giá trị biểu thức toán học **an toàn** (không dùng `eval`) và hỗ trợ cả chuột lẫn bàn phím.

## 1. Chức năng chính

- **Màn hình hiển thị** (`.man-hinh`):
  - Nền xanh rêu tối `#022c22`, chữ xanh lá sáng `#4ade80`, phông monospace, căn phải.
  - Dòng trên `.phep-tinh`: biểu thức đang nhập, ví dụ `12 + 8 × 3` (hiển thị thân thiện với dấu `×`, `÷`, `−`).
  - Dòng dưới `.ket-qua`: kết quả cỡ lớn `34px`, ví dụ `36`.
  - **Xem trước kết quả**: vừa nhập vừa thấy kết quả dự kiến; bấm `=` để chốt kết quả (dòng trên thêm dấu `=`).
  - Lỗi (chia cho 0, thiếu ngoặc, biểu thức sai) hiển thị gọn trong dòng kết quả với cỡ chữ nhỏ hơn.
- **Bàn phím lưới 4 cột × 5 hàng** (`.ban-phim`):
  - Nút số `0`–`9` và dấu `.`: nền xám xanh `#25313f`; nút `0` kéo dài 2 cột (`grid-column: span 2`).
  - Nút phép tính `+`, `−`, `×`, `÷`, `%`, `( )`: nền xanh dương `#0d6efd`.
  - Nút `C` xóa sạch màn hình: nền đỏ `#dc2626`; nút `=` tính kết quả: nền xanh lá `#16a34a`.
- **Hỗ trợ bàn phím**:
  - `0`–`9`, `.` hoặc `,`: nhập số.
  - `+`, `-`, `*` (hoặc `x`), `/`, `%`: toán tử.
  - `(` và `)`: mở / đóng ngoặc; `Enter` hoặc `=`: tính kết quả.
  - `Backspace`: xóa một ký tự; `Esc`, `Delete` hoặc `C`: xóa sạch.
  - Nút tương ứng trên màn hình nháy sáng khi gõ phím.
- **Tính toán thông minh**:
  - Đúng thứ tự ưu tiên: ngoặc → nhân/chia/chia lấy dư → cộng/trừ; hỗ trợ số âm (`−5 + 2`) và số thập phân.
  - Bấm hai toán tử liên tiếp sẽ thay toán tử vừa bấm (`5 + × 3` → `5 × 3`).
  - Tự động đóng ngoặc còn thiếu khi bấm `=` (`(2 + 3` → `(2 + 3)`).
  - Sau `=`: bấm số sẽ bắt đầu phép tính mới; bấm toán tử sẽ tiếp tục tính từ kết quả vừa có (`36 × 2 = 72`).
  - `Backspace` sau `=` quay lại trạng thái đang nhập để sửa biểu thức.
  - Chống nhập `00` ở đầu số, chống nhiều dấu chấm trong một số (`1.2.3` → `1.23`).
  - Làm tròn sai số dấu phẩy động (`0.1 + 0.2` → `0.3`).

## 2. Quy ước nút `( )` và `%`

- Lưới 4 cột × 5 hàng có 20 ô; nút `0` chiếm 2 cột nên còn **19 nút**. Vì vậy hai dấu ngoặc được gộp thành một nút thông minh `( )`: bấm khi đang ở đầu biểu thức hoặc sau toán tử sẽ **mở ngoặc**, bấm khi đứng sau một số hoặc `)` (và còn ngoặc chưa đóng) sẽ **đóng ngoặc**. Trên bàn phím vật lý vẫn có thể bấm riêng `(` và `)`.
- Nút `%` hoạt động theo ngữ cảnh:
  - Đứng sau một số hạng (không có toán hạng theo sau): **phần trăm**, ví dụ `50%` = `0.5`; `200 × 10%` = `20`.
  - Nằm giữa hai toán hạng: **chia lấy dư**, ví dụ `10 % 3` = `1`.
  - Chia cho 0 hoặc chia lấy dư cho 0 đều báo lỗi rõ ràng.

## 3. Bố cục bàn phím

| Hàng | Cột 1 | Cột 2 | Cột 3 | Cột 4 |
|---|---|---|---|---|
| 1 | `C` (đỏ) | `( )` (xanh dương) | `%` (xanh dương) | `÷` (xanh dương) |
| 2 | `7` | `8` | `9` | `×` (xanh dương) |
| 3 | `4` | `5` | `6` | `−` (xanh dương) |
| 4 | `1` | `2` | `3` | `+` (xanh dương) |
| 5 | `0` (chiếm 2 cột) | ← | `.` | `=` (xanh lá) |

## 4. Cấu trúc thư mục

```text
ex15/
├── index.html          # Trang chính: vỏ máy tính, màn hình 2 dòng, 19 nút bấm
├── css/
│   └── style.css       # Toàn bộ CSS: biến màu, vỏ, màn hình, lưới nút, responsive
├── js/
│   └── script.js       # Toàn bộ JavaScript: bộ phân tích biểu thức, xử lý chuột & bàn phím
└── README.md           # Tài liệu bài làm
```

> Bài 15 không sử dụng ảnh ngoài nên không có thư mục `images/`.

## 5. Bảng thông số thiết kế

| Thành phần | Selector | Mã màu & kích thước | Ghi chú |
|---|---|---|---|
| Nền trang | `body` | Gradient xanh tím nhạt `#eef2ff` → `#e2e8f0` | Căn giữa máy tính theo cả hai chiều. |
| Vỏ máy tính | `.maytinh` | Rộng `320px`, nền `#111827`, bo góc `16px` | Đổ bóng `0 20px 50px rgba(0, 0, 0, 0.5)`. |
| Màn hình | `.man-hinh` | Nền `#022c22`, chữ `#4ade80`, monospace, căn phải | Viền mảnh xanh lá, bóng trong nhẹ. |
| Biểu thức | `.phep-tinh` | `16px`, cao tối thiểu `22px` | Cuộn ngang khi biểu thức quá dài. |
| Kết quả | `.ket-qua` | `34px`, đậm, cao tối thiểu `42px` | Thêm lớp `.loi` khi có thông báo lỗi. |
| Bàn phím | `.ban-phim` | `grid-template-columns: repeat(4, 1fr)`, `gap: 10px` | 4 cột × 5 hàng. |
| Nút số | `.nut-so` | Nền `#25313f`, chữ `#f8fafc` | Cao tối thiểu `56px`, bo góc `10px`. |
| Nút `0` | `.nut-rong` | `grid-column: span 2` | Rộng gấp đôi nút thường. |
| Nút phép tính | `.nut-toan-tu` | Nền `#0d6efd` | `+`, `−`, `×`, `÷`, `%`, `( )`. |
| Nút xóa | `.nut-xoa` | Nền `#dc2626` | Xóa sạch mọi trạng thái. |
| Nút bằng | `.nut-bang` | Nền `#16a34a` | Tính và chốt kết quả. |

## 6. Kỹ thuật sử dụng

| Kỹ thuật | Vai trò |
|---|---|
| CSS Grid `repeat(4, 1fr)` | Tạo bàn phím lưới 4 cột × 5 hàng. |
| `grid-column: span 2` | Cho nút `0` kéo dài 2 cột theo đúng đề bài. |
| Event delegation (`ban-phim.addEventListener('click', ...)`) | Một bộ lắng nghe xử lý cả 19 nút qua `data-gia-tri`. |
| `document.addEventListener('keydown', ...)` | Lắng nghe bàn phím vật lý, gọi `preventDefault()` cho phím đã xử lý và bỏ qua tổ hợp `Ctrl`/`Cmd`/`Alt`. |
| Bộ phân tích đệ quy tự viết (`tachToken`, `tinhBieuThuc`) | Tính biểu thức an toàn, **không dùng `eval()` / `new Function()`**; hỗ trợ ưu tiên toán tử, ngoặc lồng nhau, số âm, số thập phân, phần trăm và chia lấy dư. |
| `toPrecision(12)` | Làm tròn sai số dấu phẩy động trước khi hiển thị kết quả. |
| `data-gia-tri` + `dataset` | Gắn giá trị toán học của từng nút, tách dữ liệu khỏi phần hiển thị. |
| `classList` + `textContent` | Cập nhật màn hình an toàn, không chèn HTML bằng `innerHTML`. |
| CSS Custom Properties (`:root`) | Quản lý bảng màu, kích thước và hiệu ứng tập trung. |
| Media Queries + `prefers-reduced-motion` | Co gọn trên màn hình nhỏ, tôn trọng lựa chọn giảm chuyển động. |

## 7. Xử lý trạng thái & trường hợp biên

- **Trạng thái sau `=`** (`daTinh = true`): số mới → bắt đầu biểu thức mới; toán tử → nối tiếp từ kết quả; `(` → bắt đầu biểu thức mới; `=` lần nữa → bỏ qua; `Backspace` → sửa lại biểu thức vừa tính.
- **Toán tử một ngôi**: `−` được phép ở đầu biểu thức, sau `(` và trong `(−5)`; bấm toán tử khác khi đang có dấu âm một ngôi sẽ không thay thế dấu đó.
- **Dấu chấm dở dang**: `5.` + `+` → hiểu là `5 +`; `5.` + `=` → `5`.
- **Ngoặc**: không cho mở ngoặc ngay sau số/`)` (không hỗ trợ nhân ngầm); không cho đóng ngoặc khi chưa có ngoặc mở; khi bấm `=` sẽ tự đóng các ngoặc còn thiếu.
- **Lỗi**: `5 ÷ 0` → `Không thể chia cho 0`; `5 % 0` → `Không thể chia lấy dư cho 0`; biểu thức sai → `Biểu thức không hợp lệ` / `Biểu thức chưa đầy đủ`. Khi có lỗi, biểu thức vẫn giữ nguyên để người dùng sửa hoặc bấm `C`.
- **Kết quả dài**: vùng biểu thức và kết quả tự cuộn ngang tới cuối, không làm vỡ bố cục.

## 8. Giao diện & responsive

- Máy tính rộng đúng `320px` trên màn hình lớn, căn giữa trang, vỏ tối nổi bật trên nền gradient sáng.
- Dưới `360px`: giảm padding vỏ/màn hình, `gap: 8px`, nút cao tối thiểu `52px`; vỏ dùng `max-width: 100%` nên không tràn ngang.
- Màn hình thấp (`max-height: 560px`): căn máy tính lên trên để không bị cắt mất phần đầu.
- Nút có trạng thái `:hover`, `:active`, `:focus-visible` và lớp `.dang-nhan` khi gõ phím; có hỗ trợ `prefers-reduced-motion`.
- Các nút đều có `aria-label` cho ký hiệu toán học; kết quả dùng `role="status"` + `aria-live="polite"` để trình đọc màn hình thông báo.

## 9. Cách chạy

Mở trực tiếp `ex15/index.html` bằng trình duyệt, hoặc chạy máy chủ tĩnh (ví dụ `npx serve ex15` / Live Server trong VS Code).

## 10. Kiểm thử thủ công

| Thao tác | Kỳ vọng |
|---|---|
| `1 2 + 8 × 3` | Dòng trên `12 + 8 × 3`, dòng dưới xem trước `36`. |
| Bấm `=` | Dòng trên `12 + 8 × 3 =`, kết quả `36`. |
| Sau `=`, bấm `× 2 =` | `36 × 2 =`, kết quả `72`. |
| `( 1 2 + 8 ) × 3 =` (dùng nút `( )`) | `(12 + 8) × 3 =`, kết quả `60`. |
| `5 ÷ 0 =` | Dòng kết quả báo `Không thể chia cho 0` (chữ nhỏ, màu xanh lá). |
| `0 . 1 + 0 . 2 =` | Kết quả `0.3`. |
| `1 0 % 3 =` | Kết quả `1` (chia lấy dư). |
| `5 0 %` | Kết quả `0.5` (phần trăm). |
| `2 0 0 × 1 0 % =` | Kết quả `20`. |
| `5 + × 3 =` | `5 × 3 =`, kết quả `15` (toán tử sau thay toán tử trước). |
| `- 5 + 2 =` | `−5 + 2 =`, kết quả `-3`. |
| `( 2 + 3` rồi `=` | Tự đóng ngoặc: `(2 + 3) =`, kết quả `5`. |
| `0` rồi `5` | Hiển thị `5` (không thành `05`). |
| `1 . 2 . 3` | Hiển thị `1.23` (không nhận dấu chấm thứ hai). |
| Gõ bàn phím `12+8*3` rồi `Enter` | Giống thao tác bấm chuột: kết quả `36`; nút tương ứng nháy sáng. |
| `Backspace`, `Esc` / `Delete`, `C` | Xóa lần lượt từng ký tự / xóa sạch màn hình. |
| Thu nhỏ cửa sổ dưới `360px` | Máy tính co vừa màn hình, không tràn ngang. |

## 11. Tác giả

- Sinh viên: Nguyễn Đức Nguyên — `NGUYEN DUC NGUYEN`
- Lớp: `67ANM1`
- Môn: CSE122 — Phát triển ứng dụng Web cơ bản
- Repo: <https://github.com/NgnNguen/cse122-2551271191>
