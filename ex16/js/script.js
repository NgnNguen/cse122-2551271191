/* ============================================================
   Bài 16 — Ứng dụng Quản lý danh sách việc cần làm (Todo List)
   - Quản lý mảng trạng thái công việc trong JavaScript
   - Thêm mới, xoá phần tử, bật/tắt trạng thái hoàn thành (done)
   - Tự động đếm số việc chưa hoàn thành ở chân danh sách
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Tham chiếu DOM ---------- */
  const formNhap = document.getElementById("thanh-nhap");
  const oNhap = document.getElementById("o-cong-viec");
  const nutThem = document.getElementById("nut-them");
  const thongBao = document.getElementById("thong-bao");
  const danhSachEl = document.getElementById("danh-sach");
  const trongEl = document.getElementById("trong");
  const soViecEl = document.getElementById("so-viec-chua-xong");

  /* ---------- Dữ liệu khởi tạo (giống giao diện mẫu) ---------- */
  const CONG_VIEC_BAN_DAU = [
    { ten: "Đọc chương HTML5 cơ bản", hoanThanh: true },
    { ten: "Làm bài tập CSS Grid", hoanThanh: false },
    { ten: "Quay video OBS nộp bài", hoanThanh: false }
  ];

  /* ---------- Trạng thái ứng dụng ---------- */
  let congViec = [];
  let idTiepTheo = 1;

  /* ---------- Khởi tạo & truy vấn mảng trạng thái ---------- */
  function taoCongViec(ten, hoanThanh) {
    return {
      id: idTiepTheo++,
      ten: ten,
      hoanThanh: !!hoanThanh
    };
  }

  function khoiTaoDuLieu() {
    congViec = CONG_VIEC_BAN_DAU.map(function (viec) {
      return taoCongViec(viec.ten, viec.hoanThanh);
    });
  }

  function timCongViec(id) {
    return congViec.find(function (viec) {
      return viec.id === id;
    });
  }

  /* ---------- Tạo phần tử DOM cho một công việc ---------- */
  function taoPhanTuViec(viec) {
    const li = document.createElement("li");
    li.className = "viec" + (viec.hoanThanh ? " done" : "");
    li.dataset.id = String(viec.id);

    const oKiem = document.createElement("input");
    oKiem.type = "checkbox";
    oKiem.className = "o-kiem";
    oKiem.id = "o-kiem-" + viec.id;
    oKiem.checked = viec.hoanThanh;
    oKiem.setAttribute("aria-label", "Đánh dấu hoàn thành: " + viec.ten);

    const tenViec = document.createElement("label");
    tenViec.className = "ten-viec";
    tenViec.htmlFor = oKiem.id;
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.dataset.hanhDong = "xoa";
    nutXoa.textContent = "Xoá";
    nutXoa.setAttribute("aria-label", "Xoá công việc: " + viec.ten);

    li.appendChild(oKiem);
    li.appendChild(tenViec);
    li.appendChild(nutXoa);
    return li;
  }

  /* ---------- Cập nhật chân danh sách & trạng thái rỗng ---------- */
  function capNhatChanTrang() {
    const soChuaXong = congViec.filter(function (viec) {
      return !viec.hoanThanh;
    }).length;

    soViecEl.textContent = String(soChuaXong);
    trongEl.hidden = congViec.length > 0;
  }

  /* ---------- Vẽ toàn bộ danh sách từ mảng trạng thái ---------- */
  function veDanhSach() {
    danhSachEl.textContent = ""; // xoá nội dung cũ

    const manh = document.createDocumentFragment();
    congViec.forEach(function (viec) {
      manh.appendChild(taoPhanTuViec(viec));
    });

    danhSachEl.appendChild(manh);
    capNhatChanTrang();
  }

})();
