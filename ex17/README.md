# Bài 17 — Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

Trang web mô phỏng biểu mẫu **Đăng ký tài khoản** với 4 trường dữ liệu, kiểm tra dữ liệu đầu vào phía trình duyệt (client-side validation) bằng JavaScript thuần: biểu thức chính quy kiểm tra Email, đối chiếu mật khẩu nhập lại và phản hồi trực quan ngay dưới từng ô bằng viền xanh `#16a34a` / viền đỏ `#dc2626`.

## 1. Chức năng chính

- **Biểu mẫu 4 trường** (`form#form-dang-ky.thedk`):
  - **Họ và tên**: không được để trống, tối thiểu 2 ký tự (bỏ khoảng trắng thừa ở đầu/cuối).
  - **Email**: đúng định dạng địa chỉ thư điện tử chuẩn (`ten.nguoi.dung@ten-mien.edu.vn`), có `@`, tên người dùng, tên miền và đuôi tên miền.
  - **Mật khẩu**: không được để trống, tối thiểu 6 ký tự.
  - **Xác nhận mật khẩu**: không được rỗng và phải khớp chính xác với giá trị đang có trong ô **Mật khẩu**.
- **Kiểm tra khi gõ (live validation)**:
  - Mỗi lần người dùng nhập hoặc sửa (`input` event), trường đó được kiểm tra và cập nhật phản hồi ngay lập tức.
  - Khi sửa ô **Mật khẩu**, ô **Xác nhận mật khẩu** (nếu đã được kiểm tra trước đó) tự động được kiểm tra lại để phản ánh đúng trạng thái khớp / không khớp.
  - Lúc mới mở trang, các ô ở trạng thái trung tính (chưa báo lỗi, chưa báo hợp lệ) cho đến khi người dùng gõ hoặc bấm **Đăng ký**.
- **Kiểm tra khi gửi biểu mẫu**:
  - Bấm nút **Đăng ký** hoặc nhấn `Enter` trong ô nhập đều chạy kiểm tra cả 4 trường.
  - Trường nào sai sẽ chuyển viền đỏ + nền hồng nhạt kèm dòng thông báo lỗi cụ thể; nếu có lỗi, con trỏ được đưa về ô lỗi đầu tiên theo thứ tự.
  - Khi cả 4 trường hợp lệ, hiện thông báo xanh *“✓ Đăng ký thành công! Thông tin đã vượt qua kiểm tra.”*; chỉnh sửa bất kỳ ô nào sau đó sẽ ẩn thông báo này.
- **Phản hồi trực quan dưới từng ô**:
  - Hợp lệ: ô `input.ok` có viền xanh lá `#16a34a`, nền trắng `#ffffff`; dòng `.tb.ok` màu xanh lá với nội dung **“✓ Hợp lệ”**.
  - Không hợp lệ: ô `input.loi` có viền đỏ `#dc2626`, nền hồng nhạt `#fef2f2`; dòng `.tb.loi` màu đỏ với nội dung **“✗ [Lý do lỗi cụ thể]”**.

## 2. Bảng thông số thiết kế

| Thành phần | Thẻ HTML5 / Selector | Màu sắc & kích thước | Kỹ thuật định dạng & ghi chú |
|---|---|---|---|
| Nền trang | `body` | `#fff7ed` | Căn giữa biểu mẫu theo cả hai chiều bằng Flexbox; `min-height: 100vh`. |
| Khung biểu mẫu | `form.thedk` | Rộng `560px`, nền `#FFFFFF`, viền `#fed7aa`, bo góc `12px` | `padding: 24px; box-shadow: 0 12px 32px rgba(124, 45, 18, 0.08);` |
| Tiêu đề | `.tieu-de` | `24px`, đậm, màu `#c2410c` | Nội dung “Đăng ký tài khoản”. |
| Mô tả phụ | `.mo-ta` | `14px`, màu `#6b7280` | Nội dung “Dữ liệu được kiểm tra bằng JavaScript trước khi gửi.” |
| Nhãn trường | `label.nhan` | `14px`, đậm, màu `#1f2937` | Căn trên mỗi ô nhập, cách ô nhập `6px`. |
| Ô nhập trung tính | `input.o-nhap` | Cao `46px`, bo góc `8px`, viền `2px solid #d1d5db`, nền trắng | Placeholder màu `#9ca3af`; focus viền cam `#fb923c` + bóng cam nhạt. |
| Ô nhập lỗi | `input.o-nhap.loi` | Viền `2px solid #dc2626`, nền `#fef2f2` | Kết hợp với `<div class="tb loi">` chữ `#dc2626`. |
| Ô nhập đúng | `input.o-nhap.ok` | Viền `2px solid #16a34a`, nền `#ffffff` | Kết hợp với `<div class="tb ok">` chữ `#16a34a`. |
| Dòng thông báo | `.tb`, `.tb.ok`, `.tb.loi` | `13px`, đậm; cao tối thiểu `19px` | Cách ô nhập `6px`; giữ chỗ sẵn để bố cục không nhảy khi có/không có thông báo. |
| Nút Đăng ký | `button[type="submit"]` | Nền `#c2410c`, chữ `#FFFFFF`, rộng `100%`, cao `46px`, bo góc `8px` | Hover `#9a3412`; `box-shadow: 0 6px 14px rgba(194, 65, 12, 0.22)`. |
| Thông báo thành công | `.thanh-cong` | Chữ `#166534`, nền `#f0fdf4`, viền `#bbf7d0`, bo góc `8px` | Ẩn mặc định bằng thuộc tính `hidden`, chỉ hiện sau khi gửi thành công. |

## 3. Cấu trúc thư mục

```text
ex17/
├── index.html          # Trang chính: biểu mẫu đăng ký 4 trường, nút Đăng ký, vùng thông báo
├── css/
│   └── style.css       # Toàn bộ CSS: biến màu, khung biểu mẫu, trạng thái ok/loi, responsive
├── js/
│   └── script.js       # Toàn bộ JavaScript: các hàm kiểm tra, xử lý input/submit/Enter, phản hồi
└── README.md           # Tài liệu bài làm
```

> Bài 17 không sử dụng ảnh ngoài nên không có thư mục `images/`. Hai biểu tượng `✓` và `✗` là ký tự văn bản.

## 4. Quy tắc kiểm tra & thông báo

| Trường | Quy tắc | Thông báo khi không hợp lệ |
|---|---|---|
| Họ và tên | Bỏ khoảng trắng đầu/cuối; không rỗng; tối thiểu 2 ký tự | `✗ Họ và tên không được để trống` / `✗ Họ và tên phải có ít nhất 2 ký tự` |
| Email | Không rỗng, không chứa khoảng trắng, có đúng một `@`, có tên người dùng, có tên miền dạng `tenmien.tld` và khớp biểu thức chính quy | `✗ Email không được để trống` / `✗ Email không hợp lệ (không được chứa khoảng trắng)` / `✗ Email không hợp lệ (thiếu ký tự @)` / `✗ Email không hợp lệ (chỉ được có một ký tự @)` / `✗ Email không hợp lệ (thiếu tên người dùng)` / `✗ Email không hợp lệ (thiếu tên miền)` / `✗ Email không hợp lệ` |
| Mật khẩu | Không rỗng; độ dài tối thiểu 6 ký tự (không cắt khoảng trắng) | `✗ Mật khẩu không được để trống` / `✗ Mật khẩu phải có ít nhất 6 ký tự` |
| Xác nhận mật khẩu | Không rỗng; so sánh chính xác từng ký tự với ô Mật khẩu | `✗ Xác nhận mật khẩu không được để trống` / `✗ Mật khẩu xác nhận không khớp` |
| Cả 4 trường hợp lệ | Hiển thị đồng thời ở cả 4 dòng thông báo | `✓ Hợp lệ` |

Biểu thức chính quy kiểm tra Email:

```js
const MAU_EMAIL =
  /^[A-Za-z0-9]+(?:[._%+-][A-Za-z0-9]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
```

- Phần trước `@`: các nhóm ký tự chữ/số, có thể ngăn cách bằng một dấu `.`, `_`, `%`, `+`, `-`; không bắt đầu/kết thúc bằng dấu ngăn cách và không lặp dấu liên tiếp.
- Phần sau `@`: ít nhất một nhãn tên miền (chữ, số, gạch nối — không bắt đầu/kết thúc bằng gạch nối) theo sau bởi dấu chấm và đuôi tên miền toàn chữ cái từ 2 ký tự trở lên.
- Ví dụ đúng: `an.nv@tlu.edu.vn`, `AN.NV@TLU.EDU.VN`. Ví dụ sai: `an.nv@` (thiếu tên miền), `an.nv@tlu` (thiếu tên miền), `an.nv` (thiếu `@`), `an..nv@tlu.edu.vn`.

## 5. Kỹ thuật sử dụng

| Kỹ thuật | Vai trò |
|---|---|
| Biểu thức chính quy (`RegExp`) | Kiểm tra định dạng Email chuẩn xác theo từng phần (tên người dùng, tên miền, đuôi tên miền). |
| `String.prototype.trim()` | Xử lý khoảng trắng thừa cho Họ và tên, Email trước khi kiểm tra. |
| `input.value.length` | Kiểm tra độ dài tối thiểu của Họ và tên và Mật khẩu. |
| So sánh chuỗi chính xác `!==` | Đối chiếu ô Xác nhận mật khẩu với ô Mật khẩu. |
| Sự kiện `input` | Kiểm tra và phản hồi ngay khi người dùng gõ/sửa; kiểm tra lại ô xác nhận khi mật khẩu thay đổi. |
| Sự kiện `submit` + `preventDefault()` | Chặn gửi biểu mẫu thật (trang không tải lại), chạy kiểm tra toàn bộ 4 trường. |
| Xử lý dự phòng `click` + `keydown` (`Enter`) | Vẫn hoạt động khi trang được xem trong khung nhúng chặn gửi biểu mẫu; tránh xử lý trùng nhờ `preventDefault()`. |
| `classList.toggle("ok" / "loi")` | Bật/tắt trạng thái viền xanh – viền đỏ cho ô nhập và dòng thông báo. |
| `focus()` vào ô lỗi đầu tiên | Đưa người dùng tới ngay trường cần sửa khi bấm Đăng ký nhưng dữ liệu chưa hợp lệ. |
| `textContent` | Ghi nội dung thông báo an toàn, không chèn HTML. |
| ARIA (`aria-describedby`, `aria-invalid`, `aria-live="polite"`, `role="status"`) | Liên kết ô nhập với dòng thông báo và giúp trình đọc màn hình đọc phản hồi kiểm tra. |
| CSS transitions + `prefers-reduced-motion` | Chuyển màu viền/nền mượt mà; tắt hiệu ứng khi người dùng yêu cầu giảm chuyển động. |

## 6. Luồng xử lý & trường hợp biên

- **Mở trang**: 4 ô trống, chưa có thông báo; nút **Đăng ký** sẵn sàng.
- **Gõ trong một ô**: chỉ ô đó được kiểm tra (trừ khi sửa Mật khẩu thì kiểm tra thêm Xác nhận mật khẩu nếu ô này đã từng được kiểm tra). Các ô còn lại giữ nguyên trạng thái.
- **Bấm Đăng ký / nhấn Enter**: cả 4 ô được kiểm tra; nếu có lỗi, ô lỗi đầu tiên nhận focus; nếu tất cả hợp lệ, hiện dòng thông báo thành công màu xanh.
- **Sau khi gửi thành công**: sửa bất kỳ ô nào sẽ ẩn thông báo thành công và kiểm tra lại ô đó; bấm Đăng ký lần nữa sẽ kiểm tra lại toàn bộ.
- **Mật khẩu ngắn nhưng xác nhận trùng khớp**: Xác nhận mật khẩu vẫn báo `✓ Hợp lệ` (đúng quy tắc “không rỗng và khớp chính xác”); Mật khẩu vẫn báo lỗi tối thiểu 6 ký tự và biểu mẫu chưa gửi thành công.
- **Xác nhận mật khẩu dư khoảng trắng**: bị coi là không khớp vì so sánh chính xác từng ký tự.
- **Họ và tên toàn khoảng trắng**: bị coi là để trống; tên 1 ký tự (sau khi bỏ khoảng trắng) báo lỗi tối thiểu 2 ký tự.
- **Email có khoảng trắng ở đầu/cuối**: được trình duyệt và JavaScript cắt bỏ trước khi kiểm tra; khoảng trắng ở giữa bị báo lỗi.
- **Không có kết nối máy chủ**: bài tập chỉ kiểm tra phía trình duyệt; thông báo “Đăng ký thành công” là phản hồi mô phỏng khi dữ liệu vượt qua kiểm tra.

## 7. Giao diện & responsive

- Trên màn hình rộng, khung `.thedk` rộng đúng `560px`, nền trắng nổi bật trên nền trang kem cam `#fff7ed`.
- Dưới `480px`: giảm padding thân trang và khung biểu mẫu, thu gọn tiêu đề còn `21px`, ô nhập và nút cao `44px`, chữ thông báo `12.5px`; các ô nhập dùng `width: 100%` nên không tràn ngang.
- Màn hình thấp (`max-height: 560px`): biểu mẫu căn lên trên để không bị cắt mất phần tiêu đề.
- Ô nhập có các trạng thái `:hover`, `:focus`, `:focus-visible`; nút có `:hover`, `:active`, `:focus-visible`; màu viền/nền chuyển mượt `0.16s`.
- `@media (prefers-reduced-motion: reduce)` tắt mọi animation và transition.

## 8. Cách chạy

Mở trực tiếp `ex17/index.html` bằng trình duyệt, hoặc chạy máy chủ tĩnh (ví dụ `npx serve ex17` / Live Server trong VS Code).

## 9. Kiểm thử thủ công

| Thao tác | Kỳ vọng |
|---|---|
| Mở trang lần đầu | 4 ô trống, chưa có thông báo, không ô nào có viền xanh/đỏ. |
| Bấm **Đăng ký** khi tất cả còn trống | Cả 4 ô viền đỏ, nền hồng nhạt, hiện thông báo “không được để trống”; con trỏ về ô **Họ và tên**. |
| Nhập `A` vào Họ và tên | Viền đỏ, dòng thông báo `✗ Họ và tên phải có ít nhất 2 ký tự`. |
| Sửa thành `An` | Viền xanh `#16a34a`, nền trắng, dòng thông báo `✓ Hợp lệ`. |
| Nhập Email `an.nv@` | Viền đỏ, nền `#fef2f2`, dòng thông báo `✗ Email không hợp lệ (thiếu tên miền)`. |
| Sửa Email thành `an.nv@tlu.edu.vn` | Viền xanh, dòng thông báo `✓ Hợp lệ`. |
| Nhập Mật khẩu `12345` | Viền đỏ, dòng thông báo `✗ Mật khẩu phải có ít nhất 6 ký tự`. |
| Nhập Mật khẩu `123456` | Viền xanh, dòng thông báo `✓ Hợp lệ`. |
| Nhập Xác nhận mật khẩu `123457` | Viền đỏ, dòng thông báo `✗ Mật khẩu xác nhận không khớp`. |
| Sửa Xác nhận mật khẩu thành `123456` | Viền xanh, dòng thông báo `✓ Hợp lệ`. |
| Đổi Mật khẩu thành `654321` (không sửa Xác nhận) | Ô Xác nhận tự chuyển viền đỏ và báo `✗ Mật khẩu xác nhận không khớp`. |
| Nhập lại Xác nhận `654321` | Cả hai ô mật khẩu đều xanh và báo `✓ Hợp lệ`. |
| Điền đủ 4 ô hợp lệ, bấm **Đăng ký** | Cả 4 ô xanh; hiện thông báo xanh “✓ Đăng ký thành công! Thông tin đã vượt qua kiểm tra.” |
| Sau khi thành công, sửa Họ và tên thành `A` | Thông báo thành công ẩn đi; Họ và tên chuyển viền đỏ, báo lỗi tối thiểu 2 ký tự. |
| Điền đủ 4 ô hợp lệ, nhấn `Enter` trong ô nhập | Kiểm tra toàn bộ và hiện thông báo thành công như khi bấm nút. |
| Thu hẹp cửa sổ dưới `480px` | Biểu mẫu co vừa màn hình, không xuất hiện thanh cuộn ngang. |

## 10. Tác giả

- Sinh viên: Nguyễn Đức Nguyên — `NGUYEN DUC NGUYEN`
- Lớp: `67ANM1`
- Môn: CSE122 — Phát triển ứng dụng Web cơ bản
- Repo: <https://github.com/NgnNguen/cse122-2551271191>
