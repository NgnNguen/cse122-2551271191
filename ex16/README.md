# Bài 16 — Ứng dụng Quản lý danh sách việc cần làm (Todo List)

Trang web xây dựng ứng dụng **Danh sách việc cần làm** bằng JavaScript thuần: quản lý mảng trạng thái công việc, thêm mới bằng nút hoặc phím `Enter`, xoá từng công việc, bật/tắt trạng thái hoàn thành (`done`) và tự động đếm số việc chưa hoàn thành ở chân danh sách.

## 1. Chức năng chính

- **Dải tiêu đề** (`header.phan-dau`): nền tím đậm `#6d28d9`, chữ trắng, tiêu đề **“Danh sách việc cần làm”** và dòng mô tả phụ.
- **Thêm công việc mới** (`form.thanh-nhap`):
  - Gồm ô nhập `.o-nhap`, nút **“Thêm”** màu tím `#6d28d9` và vùng thông báo lỗi.
  - Bấm **“Thêm”** hoặc nhấn `Enter` trong ô nhập đều thêm được công việc (nhờ `<form>` và xử lý dự phòng cho cả `click`/`keydown`).
  - Tên công việc được chuẩn hoá khoảng trắng thừa ở đầu/cuối và giữa các từ; ô nhập được xoá trắng và giữ tiêu điểm để nhập tiếp.
  - Bỏ trống hoặc chỉ nhập khoảng trắng: không thêm, hiện thông báo *“Vui lòng nhập tên công việc trước khi thêm.”*, ô nhập rung nhẹ và được viền đỏ. Khi gõ lại, thông báo tự ẩn.
- **Danh sách công việc** (`ul.danh-sach`): mỗi dòng là một `<li class="viec">` gồm:
  - Ô đánh dấu vuông bo góc `.o-kiem` ở bên trái.
  - Tên công việc `.ten-viec` ở giữa.
  - Nút **“Xoá”** `.nut-xoa` bên phải (nền hồng nhạt `#fde2e2`, chữ đỏ `#b91c1c`).
  - Bấm vào **ô vuông**, **tên việc** hoặc **bất kỳ vị trí nào trên dòng** đều bật/tắt trạng thái hoàn thành.
  - Khi hoàn thành (`li.viec.done`): ô vuông tô tím `#6d28d9` kèm dấu tích trắng, chữ chuyển xám `#9ca3af` và bị gạch ngang (`line-through`).
  - Bấm **“Xoá”**: công việc bị xoá khỏi cả mảng trạng thái lẫn giao diện, không làm đổi trạng thái các dòng khác.
- **Chân danh sách** (`.chan-trang`): tự động cập nhật câu *“Còn X việc chưa hoàn thành”* sau mỗi thao tác **thêm – xoá – đánh dấu**. Khi mọi việc đã hoàn thành, hiển thị *“Còn 0 việc chưa hoàn thành”*.
- **Trạng thái danh sách trống** (`.trong`): khi xoá hết công việc sẽ hiện lời nhắc *“Chưa có công việc nào. Hãy thêm việc đầu tiên ở phía trên nhé!”*; thêm lại việc đầu tiên thì lời nhắc tự ẩn.
- **Dữ liệu mẫu ban đầu**: 3 công việc (1 việc đã hoàn thành, 2 việc chưa hoàn thành) nên lúc mở trang bộ đếm hiển thị *“Còn 2 việc chưa hoàn thành”*.

## 2. Bảng thông số thiết kế

| Thành phần | Thẻ HTML5 / Selector | Màu sắc & kích thước | Kỹ thuật định dạng & ghi chú |
|---|---|---|---|
| Khung ứng dụng | `<article class="ung-dung">` | Rộng `600px`, nền `#FFFFFF`, bo góc `12px` | `overflow: hidden; box-shadow: 0 14px 34px rgba(0, 0, 0, 0.1);` |
| Dải tiêu đề | `header.phan-dau` | Nền `#6d28d9`, chữ `#FFFFFF` | `padding: 18px 24px;` — `h1` 22px, mô tả phụ 13px màu tím nhạt. |
| Thanh nhập liệu | `form.thanh-nhap` | Nền trắng, `padding: 16px 22px;` | `display: flex; gap: 10px;` — ô nhập `flex: 1`, nút **Thêm** nền `#6d28d9`, chữ trắng, cao 42px. |
| Ô nhập | `input.o-nhap` | Cao `42px`, bo góc `8px`, viền `#e5e7eb` | Khi focus: viền tím `#7c3aed`, bóng `rgba(124, 58, 237, 0.16)`. |
| Mỗi mục công việc | `li.viec` / `li.viec.done` | `padding: 12px 0;` | Viền dưới `1px dashed #ede9fe`; `display: flex; align-items: center; gap: 12px; cursor: pointer;` |
| Ô đánh dấu | `input.o-kiem` | `20px × 20px`, bo góc `5px` | Mặc định nền trắng, viền tím `#7c3aed`; khi `.done`: nền `#6d28d9`, có dấu tích trắng. |
| Tên công việc | `.ten-viec` | `15px`, màu `#1f2937` | Khi `.done`: màu `#9ca3af`, `text-decoration: line-through`. |
| Nút Xoá | `button.nut-xoa` | Nền `#fde2e2`, chữ `#b91c1c`, `border-radius: 6px` | `padding: 5px 12px;`; hover nền `#fbd5d5`. |
| Chân danh sách | `.chan-trang` | Chữ 13px màu `#6b7280`, nền `#fcfbff` | `padding: 14px 22px 16px;` — chứa bộ đếm `#so-viec-chua-xong` cập nhật động. |
| Thông báo lỗi | `.thong-bao` | Chữ 13px màu `#b91c1c` | Ẩn bằng thuộc tính `hidden`; hiện khi gửi ô nhập trống. |

## 3. Cấu trúc thư mục

```text
ex16/
├── index.html          # Trang chính: header, form nhập, danh sách <ul>, chân trang
├── css/
│   └── style.css       # Toàn bộ CSS: biến màu, khung ứng dụng, danh sách, responsive
├── js/
│   └── script.js       # Toàn bộ JavaScript: mảng trạng thái, dựng DOM, sự kiện, bộ đếm
└── README.md           # Tài liệu bài làm
```

> Bài 16 không sử dụng ảnh ngoài nên không có thư mục `images/`. Dấu tích trên ô vuông là SVG nội tuyến dạng `data:` ngay trong CSS.

## 4. Kỹ thuật sử dụng

| Kỹ thuật | Vai trò |
|---|---|
| Mảng trạng thái `congViec` (mảng đối tượng `{ id, ten, hoanThanh }`) | Nguồn dữ liệu duy nhất (single source of truth) cho toàn bộ giao diện. |
| `push`, `splice`, `find`, `findIndex`, `filter` | Thêm, xoá, tìm và đếm công việc chưa hoàn thành trong mảng trạng thái. |
| `document.createElement` + `textContent` | Dựng phần tử `<li>`, checkbox, label, nút xoá an toàn; tên việc do người dùng nhập không bị chèn như HTML. |
| `DocumentFragment` | Gom các dòng công việc khi vẽ toàn bộ danh sách, chỉ gắn vào DOM một lần. |
| Event delegation trên `#danh-sach` | Chỉ gắn 2 bộ lắng nghe (`change` và `click`) cho cả danh sách, xử lý cả công việc thêm động về sau. |
| `label[for]` + `input[type="checkbox"]` | Bấm tên việc hoặc ô vuông đều đổi trạng thái nhờ hành vi sẵn có của trình duyệt; sự kiện `change` đồng bộ mảng trạng thái. |
| Sự kiện `submit` của `<form>` | Nhận thao tác bấm nút **Thêm** và phím `Enter`; gọi `preventDefault()` để không tải lại trang. |
| Dự phòng `click` + `keydown` (`Enter`) | Vẫn thêm được công việc khi trang được xem trong khung nhúng chặn gửi biểu mẫu; tránh xử lý trùng nhờ `preventDefault()`. |
| `classList.toggle("done", ...)`, `dataset.id` | Cập nhật giao diện và ánh xạ dòng DOM với đúng phần tử trong mảng trạng thái. |
| CSS Custom Properties (`:root`) | Quản lý bảng màu, bo góc, bóng đổ, thời gian chuyển động tập trung. |
| `@keyframes` + `prefers-reduced-motion` | Hiệu ứng xuất hiện khi thêm việc, rung nhẹ khi lỗi; tự tắt chuyển động nếu người dùng yêu cầu. |
| ARIA (`role="alert"`, `aria-live="polite"`, `aria-label`) | Thông báo lỗi và số việc còn lại được trình đọc màn hình cập nhật; các nút/checkbox có nhãn rõ ràng. |

## 5. Luồng xử lý & trường hợp biên

- **Thêm việc**: `submit` (hoặc click/Enter dự phòng) → chuẩn hoá tên → nếu rỗng báo lỗi; nếu hợp lệ thì tạo đối tượng mới với `id` tự tăng, `push` vào mảng, tạo `<li>` với lớp `.moi` để chạy hoàn ảnh, nối vào cuối `<ul>`, cập nhật bộ đếm, xoá ô nhập và giữ focus.
- **Đánh dấu hoàn thành**:
  - Bấm vào ô vuông hoặc tên việc (label): trình duyệt tự đảo checkbox, sự kiện `change` gọi `datTrangThaiHoanThanh` để cập nhật mảng, lớp `.done`, trạng thái checkbox và bộ đếm.
  - Bấm vào khoảng trống trên dòng: bộ lắng nghe `click` tự đảo trạng thái và đồng bộ như trên.
  - Bấm nút **Xoá**: thoát sớm khỏi nhánh đổi trạng thái, chỉ xoá công việc.
- **Xoá việc**: tìm vị trí theo `id` bằng `findIndex`; nếu hợp lệ thì `splice` khỏi mảng, gỡ đúng `<li>` tương ứng khỏi DOM, cập nhật bộ đếm và trạng thái rỗng. Xoá việc đang hoàn thành hay chưa hoàn thành đều không ảnh hưởng các dòng còn lại.
- **Bộ đếm**: dùng `congViec.filter(viec => !viec.hoanThanh).length`; chạy lại sau mỗi lần thêm, xoá, đánh dấu. Khi mảng rỗng, bộ đếm về `0` và hiện `.trong`.
- **Danh sách trống → thêm lại**: `.trong` ẩn ngay khi thêm thành công; công việc mới vẫn nhận `id` tăng dần, không trùng với công việc đã xoá.
- **Tên việc dài**: cho phép xuống dòng bằng `overflow-wrap: anywhere`, nút **Xoá** vẫn nằm gọn bên phải; `maxlength="120"` giới hạn độ dài nhập.
- **Dữ liệu tạm thời**: danh sách nằm trong bộ nhớ JavaScript; tải lại trang sẽ trở về 3 công việc mẫu ban đầu (đúng phạm vi bài tập, không dùng `localStorage`).

## 6. Giao diện & responsive

- Trên màn hình rộng, khung `.ung-dung` rộng đúng `600px`, căn giữa trang trên nền tím nhạt chuyển sắc nhẹ.
- Dưới `480px`: giảm padding của header, thanh nhập, danh sách và chân trang; ô nhập co giãn linh hoạt (`flex: 1 1 160px`), nút **Thêm** vẫn nằm cùng hàng hoặc tự xuống dòng gọn gàng, không tràn ngang.
- Màn hình thấp (`max-height: 560px`): ứng dụng căn lên trên để không bị cắt mất phần đầu.
- Nút và ô nhập có trạng thái `:hover`, `:active`, `:focus-visible`; ô vuông có viền focus nổi bật khi điều hướng bằng phím `Tab` và đổi trạng thái bằng phím `Space`.
- `@media (prefers-reduced-motion: reduce)` tắt mọi animation và transition.

## 7. Cách chạy

Mở trực tiếp `ex16/index.html` bằng trình duyệt, hoặc chạy máy chủ tĩnh (ví dụ `npx serve ex16` / Live Server trong VS Code).

## 8. Kiểm thử thủ công

| Thao tác | Kỳ vọng |
|---|---|
| Mở trang lần đầu | Có 3 việc mẫu: 1 việc đã gạch ngang, 2 việc chưa xong; chân trang *“Còn 2 việc chưa hoàn thành”*. |
| Nhập `Viết báo cáo bài tập nhóm` rồi bấm **Thêm** | Việc mới xuất hiện cuối danh sách, ô nhập trống, bộ đếm tăng lên *“Còn 3 việc chưa hoàn thành”*. |
| Nhập `Ôn tập JavaScript` rồi nhấn `Enter` | Thêm đúng 1 việc mới, ô nhập trống, bộ đếm tăng lên 4. |
| Nhập toàn khoảng trắng rồi bấm **Thêm** / `Enter` | Không thêm việc; hiện thông báo lỗi, ô nhập viền đỏ và rung nhẹ. |
| Gõ lại vào ô nhập sau khi báo lỗi | Thông báo lỗi và viền đỏ biến mất. |
| Bấm ô vuông của việc chưa xong | Ô vuông tô tím có dấu tích, tên việc xám và gạch ngang, bộ đếm giảm 1. |
| Bấm lại vào tên việc đó | Việc trở về chưa hoàn thành, bộ đếm tăng lại 1. |
| Bấm vào vùng trống trên một dòng việc | Trạng thái hoàn thành đảo tương ứng, bộ đếm cập nhật. |
| Bấm **Xoá** ở việc đang hoàn thành | Chỉ dòng đó biến mất; các dòng khác giữ nguyên trạng thái; bộ đếm không đổi (vì việc đã xong không được đếm). |
| Bấm **Xoá** ở việc chưa hoàn thành | Dòng biến mất, bộ đếm giảm 1. |
| Đánh dấu tất cả còn lại là hoàn thành | Chân trang hiển thị *“Còn 0 việc chưa hoàn thành”*. |
| Xoá hết mọi việc | Hiện lời nhắc danh sách trống; bộ đếm *“Còn 0 việc chưa hoàn thành”*. |
| Thêm việc khi danh sách đang trống | Lời nhắc ẩn đi, việc mới hiện ra, bộ đếm về *“Còn 1 việc chưa hoàn thành”*. |
| Thu hẹp cửa sổ dưới `480px` | Khung ứng dụng co vừa màn hình, không xuất hiện thanh cuộn ngang. |

## 9. Tác giả

- Sinh viên: Nguyễn Đức Nguyên — `NGUYEN DUC NGUYEN`
- Lớp: `67ANM1`
- Môn: CSE122 — Phát triển ứng dụng Web cơ bản
- Repo: <https://github.com/NgnNguen/cse122-2551271191>
