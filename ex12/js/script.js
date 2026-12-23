/* ============================================================
   Bài 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm
   - In thứ trong tuần bằng Intl.DateTimeFormat('vi-VN')
   - Lời chào theo buổi bằng new Date().getHours()
   - Chặn tải lại trang khi submit bằng event.preventDefault()
   ============================================================ */
(function () {
  "use strict";

  const form = document.getElementById("formlich");
  const oNgay = document.getElementById("ngay");
  const oThang = document.getElementById("thang");
  const oNam = document.getElementById("nam");

  const khoiLich = document.getElementById("ketqua");
  const elNam = khoiLich.querySelector(".nam");
  const elThang = khoiLich.querySelector(".thang");
  const elNgay = khoiLich.querySelector(".ngay");
  const elThu = khoiLich.querySelector(".thu");
  const elChao = document.getElementById("loi-chao");
  const elThongBao = document.getElementById("thong-bao");

  const boDinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

  /* ---------- Tiện ích ---------- */

  // Viết hoa chữ đầu, các chữ sau viết thường: "Thứ Năm" -> "Thứ năm"
  function chuanHoaThu(chuoi) {
    if (!chuoi) return "";
    return chuoi.charAt(0).toUpperCase() + chuoi.slice(1).toLowerCase();
  }

  function loiChaoTheoGio(gio) {
    if (gio < 12) return "Chào buổi sáng!";
    if (gio < 18) return "Chào buổi chiều!";
    return "Chào buổi tối!";
  }

  function capNhatLoiChao() {
    const gio = new Date().getHours();
    elChao.textContent = loiChaoTheoGio(gio);
  }

  function laNamNhuan(nam) {
    return (nam % 4 === 0 && nam % 100 !== 0) || nam % 400 === 0;
  }

  function soNgayTrongThang(thang, nam) {
    const soNgay = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (thang === 2 && laNamNhuan(nam)) return 29;
    return soNgay[thang - 1];
  }

  // Tạo Date an toàn cho cả năm nhỏ (tránh ánh xạ 0..99 thành 1900..1999)
  function taoNgay(ngay, thang, nam) {
    const ngayDoiTuong = new Date(2000, 0, 1, 12, 0, 0, 0);
    ngayDoiTuong.setFullYear(nam, thang - 1, ngay);
    return ngayDoiTuong;
  }

  /* ---------- In lịch ---------- */

  function inLich(ngay, thang, nam) {
    const ngayDoiTuong = taoNgay(ngay, thang, nam);
    const thuTrongTuan = chuanHoaThu(boDinhDangThu.format(ngayDoiTuong));

    elNam.textContent = String(nam);
    elThang.textContent = "Tháng " + thang;
    elNgay.textContent = String(ngay);
    elThu.textContent = thuTrongTuan;

    // Hiệu ứng nhấn nhẹ mỗi lần in lịch
    khoiLich.classList.remove("cap-nhat");
    // Ép trình duyệt tính lại để animation chạy lại từ đầu
    void khoiLich.offsetWidth;
    khoiLich.classList.add("cap-nhat");
  }

  /* ---------- Thông báo ---------- */

  function hienThongBao(noiDung) {
    if (!noiDung) {
      elThongBao.textContent = "";
      elThongBao.hidden = true;
      return;
    }
    elThongBao.textContent = noiDung;
    elThongBao.hidden = false;
  }

  /* ---------- Đọc và kiểm tra dữ liệu biểu mẫu ---------- */

  function docVaKiemTra() {
    const rawNgay = oNgay.value.trim();
    const rawThang = oThang.value.trim();
    const rawNam = oNam.value.trim();

    if (!rawNgay || !rawThang || !rawNam) {
      return { loi: "Vui lòng nhập đầy đủ Ngày, Tháng và Năm." };
    }

    const laSoNguyenDuong = /^\d+$/;
    if (
      !laSoNguyenDuong.test(rawNgay) ||
      !laSoNguyenDuong.test(rawThang) ||
      !laSoNguyenDuong.test(rawNam)
    ) {
      return { loi: "Ngày, Tháng và Năm phải là số nguyên dương." };
    }

    const ngay = Number(rawNgay);
    const thang = Number(rawThang);
    const nam = Number(rawNam);

    if (nam < 1 || nam > 9999) {
      return { loi: "Năm phải nằm trong khoảng 1 đến 9999." };
    }

    if (thang < 1 || thang > 12) {
      return { loi: "Tháng phải nằm trong khoảng 1 đến 12." };
    }

    const gioiHanNgay = soNgayTrongThang(thang, nam);
    if (ngay < 1 || ngay > gioiHanNgay) {
      return {
        loi:
          "Tháng " +
          thang +
          " năm " +
          nam +
          " chỉ có " +
          gioiHanNgay +
          " ngày. Vui lòng nhập Ngày từ 1 đến " +
          gioiHanNgay +
          "."
      };
    }

    return { ngay: ngay, thang: thang, nam: nam, loi: "" };
  }

  /* ---------- Gắn sự kiện ---------- */

  form.addEventListener("submit", function (event) {
    // Chặn hành vi mặc định: không tải lại trang
    event.preventDefault();

    const ketQua = docVaKiemTra();
    if (ketQua.loi) {
      hienThongBao(ketQua.loi);
      return;
    }

    hienThongBao("");
    inLich(ketQua.ngay, ketQua.thang, ketQua.nam);
  });

  // Khi người dùng sửa dữ liệu thì ẩn thông báo lỗi cũ
  [oNgay, oThang, oNam].forEach(function (oNhap) {
    oNhap.addEventListener("input", function () {
      if (!elThongBao.hidden) hienThongBao("");
    });
  });

  /* ---------- Khởi tạo trang ---------- */

  function khoiTao() {
    const homNay = new Date();
    const ngay = homNay.getDate();
    const thang = homNay.getMonth() + 1;
    const nam = homNay.getFullYear();

    oNgay.value = String(ngay);
    oThang.value = String(thang);
    oNam.value = String(nam);

    inLich(ngay, thang, nam);
    capNhatLoiChao();

    // Cập nhật lời chào định kỳ nếu trang mở qua ranh giới buổi
    window.setInterval(capNhatLoiChao, 60000);
  }

  khoiTao();
})();
