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

  /* ---------- Thêm công việc mới ---------- */
  function themCongViec(ten) {
    const viec = taoCongViec(ten, false);
    congViec.push(viec);

    const phanTu = taoPhanTuViec(viec);
    phanTu.classList.add("moi");
    danhSachEl.appendChild(phanTu);

    capNhatChanTrang();
  }

  /* ---------- Xoá công việc theo id ---------- */
  function xoaCongViec(id) {
    const viTri = congViec.findIndex(function (viec) {
      return viec.id === id;
    });
    if (viTri === -1) return;

    congViec.splice(viTri, 1);

    const phanTu = danhSachEl.querySelector('.viec[data-id="' + id + '"]');
    if (phanTu) phanTu.remove();

    capNhatChanTrang();
  }

  /* ---------- Bật / tắt trạng thái hoàn thành ---------- */
  function datTrangThaiHoanThanh(id, hoanThanh) {
    const viec = timCongViec(id);
    if (!viec) return;

    viec.hoanThanh = hoanThanh;

    const phanTu = danhSachEl.querySelector('.viec[data-id="' + id + '"]');
    if (phanTu) {
      phanTu.classList.toggle("done", hoanThanh);

      const oKiem = phanTu.querySelector(".o-kiem");
      if (oKiem) oKiem.checked = hoanThanh;
    }

    capNhatChanTrang();
  }

  /* ---------- Thông báo khi ô nhập trống ---------- */
  function hienThiThongBao(noiDung) {
    thongBao.textContent = noiDung;
    thongBao.hidden = false;

    // Gỡ rồi gắn lại lớp .loi để hoạt ảnh rung chạy lại mỗi lần bấm khi ô trống
    oNhap.classList.remove("loi");
    void oNhap.offsetWidth;
    oNhap.classList.add("loi");
    oNhap.setAttribute("aria-invalid", "true");
  }

  function xoaThongBao() {
    if (thongBao.hidden && !oNhap.classList.contains("loi")) return;

    thongBao.hidden = true;
    thongBao.textContent = "";
    oNhap.classList.remove("loi");
    oNhap.removeAttribute("aria-invalid");
  }

  /* ---------- Xử lý thêm công việc từ ô nhập ---------- */
  function xuLyThemMoi() {
    const ten = oNhap.value.replace(/\s+/g, " ").trim();

    if (ten === "") {
      hienThiThongBao("Vui lòng nhập tên công việc trước khi thêm.");
      oNhap.focus();
      return;
    }

    themCongViec(ten);

    oNhap.value = "";
    xoaThongBao();
    oNhap.focus();
  }

  /* ---------- Sự kiện gửi biểu mẫu (nút "Thêm" hoặc phím Enter) ---------- */
  formNhap.addEventListener("submit", function (suKien) {
    suKien.preventDefault(); // chặn tải lại trang, tự xử lý bằng JavaScript
    xuLyThemMoi();
  });

  // Dự phòng khi trang được xem trong khung bị sandbox chặn gửi biểu mẫu:
  // vẫn xử lý trực tiếp cú bấm nút "Thêm" và phím Enter, tránh gửi trùng.
  nutThem.addEventListener("click", function (suKien) {
    suKien.preventDefault();
    xuLyThemMoi();
  });

  oNhap.addEventListener("keydown", function (suKien) {
    if (suKien.key === "Enter" && !suKien.isComposing && suKien.keyCode !== 229) {
      suKien.preventDefault();
      xuLyThemMoi();
    }
  });

  // Người dùng bắt đầu gõ lại thì ẩn thông báo lỗi
  oNhap.addEventListener("input", xoaThongBao);

  /* ---------- Sự kiện trên danh sách công việc ---------- */

  // Đổi trạng thái khi checkbox được bật / tắt (chuột hoặc phím Space)
  danhSachEl.addEventListener("change", function (suKien) {
    const oKiem = suKien.target.closest(".o-kiem");
    if (!oKiem) return;

    const phanTu = oKiem.closest(".viec");
    if (!phanTu) return;

    datTrangThaiHoanThanh(Number(phanTu.dataset.id), oKiem.checked);
  });

  // Bấm vào dòng công việc hoặc nút "Xoá"
  danhSachEl.addEventListener("click", function (suKien) {
    const phanTu = suKien.target.closest(".viec");
    if (!phanTu) return;

    // 1) Nút "Xoá": xoá công việc, không đổi trạng thái
    const nutXoa = suKien.target.closest(".nut-xoa");
    if (nutXoa) {
      xoaCongViec(Number(phanTu.dataset.id));
      return;
    }

    // 2) Bấm trực tiếp vào ô vuông hoặc tên việc (label):
    //    trình duyệt tự bật/tắt checkbox và phát sự kiện "change" ở trên
    if (suKien.target.closest(".o-kiem") || suKien.target.closest(".ten-viec")) {
      return;
    }

    // 3) Bấm vào phần còn lại của dòng: tự đảo trạng thái hoàn thành
    const oKiem = phanTu.querySelector(".o-kiem");
    if (!oKiem) return;

    oKiem.checked = !oKiem.checked;
    datTrangThaiHoanThanh(Number(phanTu.dataset.id), oKiem.checked);
  });

  /* ---------- Khởi động ---------- */
  khoiTaoDuLieu();
  veDanhSach();
})();
