/* ============================================================
   Bài 15 — Ứng dụng Máy tính bỏ túi đơn giản (Calculator)
   - Bàn phím lưới 4 cột × 5 hàng (nút 0 chiếm 2 cột)
   - Lắng nghe sự kiện bấm chuột (event delegation) và bàn phím
   - Tính giá trị biểu thức toán học an toàn bằng bộ phân tích
     đệ quy tự viết, KHÔNG dùng eval() / new Function()
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Tham chiếu DOM ---------- */
  const elPhepTinh = document.getElementById("phep-tinh");
  const elKetQua = document.getElementById("ket-qua");
  const banPhim = document.getElementById("ban-phim");

  /* ---------- Trạng thái máy tính ---------- */
  let bieuThuc = ""; // Biểu thức nội bộ, ví dụ: "12+8*3"
  let daTinh = false; // Đã bấm "=" hay chưa
  let ketQuaCuoi = null; // Chuỗi kết quả sau khi bấm "="

  /* ---------- Kiểu lỗi nghiệp vụ ---------- */
  class LoiBieuThuc extends Error {
    constructor(thongBao) {
      super(thongBao);
      this.name = "LoiBieuThuc";
    }
  }

  /* ---------- Tiện ích ---------- */
  function laChuSo(kyTu) {
    return typeof kyTu === "string" && kyTu.length === 1 && kyTu >= "0" && kyTu <= "9";
  }

  function laToanTu(kyTu) {
    return kyTu === "+" || kyTu === "-" || kyTu === "*" || kyTu === "/" || kyTu === "%";
  }

  function layKyTuCuoi(chuoi) {
    return chuoi.charAt(chuoi.length - 1);
  }

  // Đếm số ngoặc "(" chưa được đóng
  function demNgoacMo(chuoi) {
    let dem = 0;
    for (let i = 0; i < chuoi.length; i++) {
      if (chuoi[i] === "(") dem++;
      else if (chuoi[i] === ")") dem--;
    }
    return dem;
  }

  // Bỏ các ký tự dở dang ở cuối biểu thức: toán tử, "(" , dấu chấm
  // Lưu ý: giữ lại "%" vì "50%" là cách viết phần trăm hợp lệ
  function catDuoiKhongHople(chuoi) {
    let ketQua = chuoi;
    while (ketQua.length > 0) {
      const cuoi = layKyTuCuoi(ketQua);
      if (cuoi === "+" || cuoi === "-" || cuoi === "*" || cuoi === "/" || cuoi === "(" || cuoi === ".") {
        ketQua = ketQua.slice(0, -1);
      } else {
        break;
      }
    }
    return ketQua;
  }

  /* ============================================================
     BỘ PHÂN TÍCH & TÍNH GIÁ TRỊ BIỂU THỨC (an toàn, không eval)
     Ngữ pháp:
       bieuThuc := soHang (("+" | "-") soHang)*
       soHang   := thuaSo (("*" | "/" | "%") thuaSo)*
       thuaSo   := ("+" | "-") thuaSo | nguyenTo ("%")*   // "%" hậu tố = phần trăm
       nguyenTo := SO | "(" bieuThuc ")"
     "%" giữa hai toán hạng (10 % 3) là phép chia lấy dư;
     "%" đứng sau một toán hạng (50%) là phép phần trăm.
     ============================================================ */

  // Tách chuỗi biểu thức thành các token: số, toán tử, ngoặc
  function tachToken(chuoi) {
    const token = [];
    const mauSo = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/;
    let i = 0;

    while (i < chuoi.length) {
      const kyTu = chuoi[i];

      if (kyTu === " ") {
        i++;
        continue;
      }

      if (laChuSo(kyTu) || kyTu === ".") {
        const khop = mauSo.exec(chuoi.slice(i));
        if (!khop) throw new LoiBieuThuc("Biểu thức không hợp lệ");
        const so = Number(khop[0]);
        if (!Number.isFinite(so)) throw new LoiBieuThuc("Số quá lớn");
        token.push({ loai: "so", giaTri: so });
        i += khop[0].length;
        continue;
      }

      if (laToanTu(kyTu)) {
        token.push({ loai: "toan-tu", giaTri: kyTu });
        i++;
        continue;
      }

      if (kyTu === "(" || kyTu === ")") {
        token.push({ loai: kyTu, giaTri: kyTu });
        i++;
        continue;
      }

      throw new LoiBieuThuc("Biểu thức không hợp lệ");
    }

    return token;
  }

  // Tính giá trị biểu thức; ném LoiBieuThuc nếu biểu thức sai
  function tinhBieuThuc(nguon) {
    const token = tachToken(nguon);
    let viTri = 0;

    function xem() {
      return token[viTri];
    }

    // Token có thể bắt đầu một toán hạng (dùng để phân biệt "%" modulo và "%" phần trăm)
    function batDauToanHang(t) {
      return !!t && (t.loai === "so" || t.loai === "(");
    }

    function docBieuThuc() {
      let giaTri = docSoHang();
      while (xem() && xem().loai === "toan-tu" && (xem().giaTri === "+" || xem().giaTri === "-")) {
        const phep = token[viTri++].giaTri;
        const vePhai = docSoHang();
        giaTri = phep === "+" ? giaTri + vePhai : giaTri - vePhai;
      }
      return giaTri;
    }

    function docSoHang() {
      let giaTri = docThuaSo();
      while (xem() && xem().loai === "toan-tu") {
        const phep = xem().giaTri;
        if (phep === "+" || phep === "-") break;
        // "%" không theo sau bởi toán hạng => đã được xử lý như "%" phần trăm
        if (phep === "%" && !batDauToanHang(token[viTri + 1])) break;

        viTri++;
        const vePhai = docThuaSo();

        if (phep === "*") {
          giaTri = giaTri * vePhai;
        } else if (phep === "/") {
          if (vePhai === 0) throw new LoiBieuThuc("Không thể chia cho 0");
          giaTri = giaTri / vePhai;
        } else {
          if (vePhai === 0) throw new LoiBieuThuc("Không thể chia lấy dư cho 0");
          giaTri = giaTri % vePhai;
        }
      }
      return giaTri;
    }

    function docThuaSo() {
      const t = xem();
      if (!t) throw new LoiBieuThuc("Biểu thức chưa đầy đủ");

      // Dấu âm / dương đứng trước một thừa số (số âm, -(...))
      if (t.loai === "toan-tu" && (t.giaTri === "-" || t.giaTri === "+")) {
        viTri++;
        const giaTri = docThuaSo();
        return t.giaTri === "-" ? -giaTri : giaTri;
      }

      let giaTri = docNguyenTo();

      // "%" hậu tố: 50% = 0.5
      while (xem() && xem().loai === "toan-tu" && xem().giaTri === "%" && !batDauToanHang(token[viTri + 1])) {
        viTri++;
        giaTri = giaTri / 100;
      }

      return giaTri;
    }

    function docNguyenTo() {
      const t = xem();
      if (!t) throw new LoiBieuThuc("Biểu thức chưa đầy đủ");

      if (t.loai === "so") {
        viTri++;
        return t.giaTri;
      }

      if (t.loai === "(") {
        viTri++;
        const giaTri = docBieuThuc();
        const dong = xem();
        if (!dong || dong.loai !== ")") throw new LoiBieuThuc("Thiếu dấu đóng ngoặc");
        viTri++;
        return giaTri;
      }

      throw new LoiBieuThuc("Biểu thức không hợp lệ");
    }

    if (token.length === 0) throw new LoiBieuThuc("Biểu thức trống");

    const ketQua = docBieuThuc();
    if (viTri < token.length) throw new LoiBieuThuc("Biểu thức không hợp lệ");
    if (!Number.isFinite(ketQua)) throw new LoiBieuThuc("Kết quả không hợp lệ");

    return ketQua;
  }

  // Làm tròn sai số dấu phẩy động (0.1 + 0.2 -> 0.3) và chuyển thành chuỗi
  function dinhDangSo(giaTri) {
    if (!Number.isFinite(giaTri)) throw new LoiBieuThuc("Kết quả không hợp lệ");
    const lamTron = Number(giaTri.toPrecision(12));
    if (Object.is(lamTron, -0)) return "0";
    return String(lamTron);
  }

})();
