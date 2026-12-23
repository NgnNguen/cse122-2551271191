/* ============================================================
   Bài 17 — Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)
   - Kiểm tra Họ và tên, Email (biểu thức chính quy), Mật khẩu, Xác nhận mật khẩu
   - Kiểm tra ngay khi gõ (input event) và khi bấm nút Đăng ký
   - Phản hồi trực quan: viền xanh + "✓ Hợp lệ" / viền đỏ + "✗ Lý do lỗi"
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Tham chiếu DOM ---------- */
  const formDangKy = document.getElementById("form-dang-ky");
  const nutDangKy = document.getElementById("nut-dang-ky");
  const thongBaoThanhCong = document.getElementById("thong-bao-thanh-cong");

  const cacTruong = {
    hoTen: {
      o: document.getElementById("ho-ten"),
      tb: document.getElementById("tb-ho-ten")
    },
    email: {
      o: document.getElementById("email"),
      tb: document.getElementById("tb-email")
    },
    matKhau: {
      o: document.getElementById("mat-khau"),
      tb: document.getElementById("tb-mat-khau")
    },
    xacNhan: {
      o: document.getElementById("xac-nhan-mat-khau"),
      tb: document.getElementById("tb-xac-nhan")
    }
  };

  const thuTuTruong = ["hoTen", "email", "matKhau", "xacNhan"];

  /* ---------- Trạng thái kiểm tra ---------- */
  const daKiemTra = {
    hoTen: false,
    email: false,
    matKhau: false,
    xacNhan: false
  };

  /* ============================================================
     KIỂM TRA DỮ LIỆU
     ============================================================ */

  // Họ và tên: không được để trống, tối thiểu 2 ký tự (bỏ khoảng trắng đầu/cuối)
  function kiemTraHoTen(giaTri) {
    const ten = giaTri.trim();

    if (ten === "") {
      return { hopLe: false, thongBao: "Họ và tên không được để trống" };
    }
    if (ten.length < 2) {
      return { hopLe: false, thongBao: "Họ và tên phải có ít nhất 2 ký tự" };
    }
    return { hopLe: true, thongBao: "" };
  }

  // Email: đúng định dạng local@ten-mien.co, có dấu @, tên miền và đuôi tên miền
  const MAU_EMAIL =
    /^[A-Za-z0-9]+(?:[._%+-][A-Za-z0-9]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;

  function kiemTraEmail(giaTri) {
    const email = giaTri.trim();

    if (email === "") {
      return { hopLe: false, thongBao: "Email không được để trống" };
    }
    if (/\s/.test(email)) {
      return { hopLe: false, thongBao: "Email không hợp lệ (không được chứa khoảng trắng)" };
    }

    const viTriAt = email.indexOf("@");
    if (viTriAt === -1) {
      return { hopLe: false, thongBao: "Email không hợp lệ (thiếu ký tự @)" };
    }
    if (email.indexOf("@", viTriAt + 1) !== -1) {
      return { hopLe: false, thongBao: "Email không hợp lệ (chỉ được có một ký tự @)" };
    }

    const tenNguoiDung = email.slice(0, viTriAt);
    const tenMien = email.slice(viTriAt + 1);

    if (tenNguoiDung === "") {
      return { hopLe: false, thongBao: "Email không hợp lệ (thiếu tên người dùng)" };
    }
    if (tenMien === "" || !tenMien.includes(".")) {
      return { hopLe: false, thongBao: "Email không hợp lệ (thiếu tên miền)" };
    }
    if (!MAU_EMAIL.test(email)) {
      return { hopLe: false, thongBao: "Email không hợp lệ" };
    }

    return { hopLe: true, thongBao: "" };
  }

  // Mật khẩu: không được để trống, tối thiểu 6 ký tự
  function kiemTraMatKhau(giaTri) {
    if (giaTri === "") {
      return { hopLe: false, thongBao: "Mật khẩu không được để trống" };
    }
    if (giaTri.length < 6) {
      return { hopLe: false, thongBao: "Mật khẩu phải có ít nhất 6 ký tự" };
    }
    return { hopLe: true, thongBao: "" };
  }

  // Xác nhận mật khẩu: không được rỗng và phải khớp chính xác với ô Mật khẩu
  function kiemTraXacNhan(giaTri) {
    if (giaTri === "") {
      return { hopLe: false, thongBao: "Xác nhận mật khẩu không được để trống" };
    }
    if (giaTri !== cacTruong.matKhau.o.value) {
      return { hopLe: false, thongBao: "Mật khẩu xác nhận không khớp" };
    }
    return { hopLe: true, thongBao: "" };
  }

  const boKiemTra = {
    hoTen: kiemTraHoTen,
    email: kiemTraEmail,
    matKhau: kiemTraMatKhau,
    xacNhan: kiemTraXacNhan
  };

  /* ============================================================
     HIỂN THỊ PHẢN HỒI
     ============================================================ */

  // Gán trạng thái ok / loi cho ô nhập và dòng thông báo bên dưới
  function capNhatGiaoDien(truong, ketQua) {
    const o = truong.o;
    const tb = truong.tb;

    o.classList.toggle("ok", ketQua.hopLe);
    o.classList.toggle("loi", !ketQua.hopLe);
    o.setAttribute("aria-invalid", String(!ketQua.hopLe));

    tb.classList.toggle("ok", ketQua.hopLe);
    tb.classList.toggle("loi", !ketQua.hopLe);
    tb.textContent = ketQua.hopLe ? "✓ Hợp lệ" : "✗ " + ketQua.thongBao;
  }

  // Kiểm tra một trường theo giá trị hiện tại, cập nhật giao diện và trả về hợp lệ hay không
  function capNhatTruong(key) {
    const truong = cacTruong[key];
    const ketQua = boKiemTra[key](truong.o.value);

    capNhatGiaoDien(truong, ketQua);
    daKiemTra[key] = true;
    return ketQua.hopLe;
  }

  function anThongBaoThanhCong() {
    if (thongBaoThanhCong.hidden) return;
    thongBaoThanhCong.hidden = true;
    thongBaoThanhCong.textContent = "";
  }

  function hienThongBaoThanhCong() {
    thongBaoThanhCong.textContent = "✓ Đăng ký thành công! Thông tin đã vượt qua kiểm tra.";
    thongBaoThanhCong.hidden = false;
  }

  /* ============================================================
     XỬ LÝ SỰ KIỆN
     ============================================================ */

  // Kiểm tra toàn bộ biểu mẫu khi bấm Đăng ký hoặc nhấn Enter
  function xuLyDangKy() {
    anThongBaoThanhCong();

    let oDauTienLoi = null;

    thuTuTruong.forEach(function (key) {
      const hopLe = capNhatTruong(key);
      if (!hopLe && !oDauTienLoi) {
        oDauTienLoi = cacTruong[key].o;
      }
    });

    if (oDauTienLoi) {
      oDauTienLoi.focus();
      return;
    }

    hienThongBaoThanhCong();
  }

  // Kiểm tra ngay khi người dùng gõ hoặc sửa từng ô
  thuTuTruong.forEach(function (key) {
    cacTruong[key].o.addEventListener("input", function () {
      anThongBaoThanhCong();
      capNhatTruong(key);

      // Sửa mật khẩu thì kiểm tra lại luôn ô xác nhận (nếu ô đó đã được kiểm tra)
      if (key === "matKhau" && daKiemTra.xacNhan) {
        capNhatTruong("xacNhan");
      }
    });
  });

  formDangKy.addEventListener("submit", function (suKien) {
    suKien.preventDefault(); // chặn tải lại trang, tự kiểm tra bằng JavaScript
    xuLyDangKy();
  });

  // Dự phòng khi trang được xem trong khung bị sandbox chặn gửi biểu mẫu:
  // xử lý trực tiếp cú bấm nút Đăng ký và phím Enter, tránh gửi trùng.
  nutDangKy.addEventListener("click", function (suKien) {
    suKien.preventDefault();
    xuLyDangKy();
  });

  formDangKy.addEventListener("keydown", function (suKien) {
    const dangONhap = suKien.target && suKien.target.matches("input");

    if (dangONhap && suKien.key === "Enter" && !suKien.isComposing && suKien.keyCode !== 229) {
      suKien.preventDefault();
      xuLyDangKy();
    }
  });
})();
