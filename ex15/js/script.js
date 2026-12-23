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

  /* ============================================================
     HIỂN THỊ
     ============================================================ */

  // Chuyển biểu thức nội bộ thành dạng thân thiện: "12+8*3" -> "12 + 8 × 3"
  function hienThiPhepTinh(chuoi) {
    if (!chuoi) return "";

    let ketQua = "";
    for (let i = 0; i < chuoi.length; i++) {
      const kyTu = chuoi[i];
      const truoc = chuoi[i - 1];
      const sau = chuoi[i + 1];
      const laDauVao = i === 0 || truoc === "(" || "+-*/%".indexOf(truoc) !== -1;

      if ((kyTu === "+" || kyTu === "-") && (truoc === "e" || truoc === "E")) {
        ketQua += kyTu; // dấu trong phần mũ của số khoa học (1e+21)
      } else if (kyTu === "*") {
        ketQua += " × ";
      } else if (kyTu === "/") {
        ketQua += " ÷ ";
      } else if (kyTu === "+") {
        ketQua += laDauVao ? "+" : " + ";
      } else if (kyTu === "-") {
        ketQua += laDauVao ? "−" : " − ";
      } else if (kyTu === "%") {
        const laModulo = sau !== undefined && (laChuSo(sau) || sau === "(");
        ketQua += laModulo ? " % " : "%";
      } else if (kyTu === "(") {
        ketQua += "(";
      } else if (kyTu === ")") {
        ketQua += ") ";
      } else {
        ketQua += kyTu;
      }
    }

    return ketQua.replace(/\s+/g, " ").trim();
  }

  // Tạo biểu thức hợp lệ để xem trước kết quả khi người dùng đang nhập
  function taoBieuThucXemTruoc(chuoi) {
    let ungVien = catDuoiKhongHople(chuoi);
    if (ungVien === "") return "";

    const thieu = demNgoacMo(ungVien);
    if (thieu > 0) ungVien += ")".repeat(thieu);
    return ungVien;
  }

  function hienThiLoi(thongBao) {
    elKetQua.textContent = thongBao;
    elKetQua.classList.add("loi");
    elKetQua.scrollLeft = 0;
  }

  function capNhatHienThi() {
    elKetQua.classList.remove("loi");

    if (daTinh) {
      elPhepTinh.textContent = hienThiPhepTinh(bieuThuc) + " =";
      elKetQua.textContent = ketQuaCuoi;
    } else {
      elPhepTinh.textContent = hienThiPhepTinh(bieuThuc);

      const ungVien = taoBieuThucXemTruoc(bieuThuc);
      if (ungVien === "") {
        elKetQua.textContent = "0";
      } else {
        try {
          elKetQua.textContent = dinhDangSo(tinhBieuThuc(ungVien));
        } catch (loi) {
          if (loi instanceof LoiBieuThuc) {
            hienThiLoi(loi.message);
          } else {
            throw loi;
          }
        }
      }
    }

    // Cuộn tới cuối để luôn thấy phần mới nhập của biểu thức / kết quả dài
    elPhepTinh.scrollLeft = elPhepTinh.scrollWidth;
    if (!elKetQua.classList.contains("loi")) {
      elKetQua.scrollLeft = elKetQua.scrollWidth;
    }
  }

  /* ============================================================
     XỬ LÝ NHẬP LIỆU
     ============================================================ */

  function batDauMoi() {
    bieuThuc = "";
    daTinh = false;
    ketQuaCuoi = null;
  }

  // Chuỗi chữ số / dấu chấm của số đang nhập ở cuối biểu thức
  function laySoDangNhap() {
    let i = bieuThuc.length - 1;
    while (i >= 0 && (laChuSo(bieuThuc[i]) || bieuThuc[i] === ".")) i--;
    return bieuThuc.slice(i + 1);
  }

  // Ký tự cuối có phải dấu âm / dương một ngôi (đầu biểu thức, sau "(" hoặc sau toán tử)?
  function dangODauToanTuMotNgoi() {
    if (bieuThuc.length === 0) return false;
    const cuoi = layKyTuCuoi(bieuThuc);
    if (cuoi !== "-" && cuoi !== "+") return false;
    const truoc = bieuThuc[bieuThuc.length - 2];
    return truoc === undefined || truoc === "(" || laToanTu(truoc);
  }

  function themChuSo(chuSo) {
    if (daTinh) batDauMoi();

    const cuoi = layKyTuCuoi(bieuThuc);
    if (cuoi === ")") return; // không hỗ trợ nhân ngầm sau dấu ")"

    const soHienTai = laySoDangNhap();
    if (soHienTai === "0") {
      if (chuSo === "0") return; // tránh "00"
      bieuThuc = bieuThuc.slice(0, -1) + chuSo; // thay "0" đứng đầu bằng chữ số mới
    } else {
      bieuThuc += chuSo;
    }
    capNhatHienThi();
  }

  function themDauCham() {
    if (daTinh) batDauMoi();

    const cuoi = layKyTuCuoi(bieuThuc);
    if (cuoi === ")" || cuoi === "%") return;

    const soHienTai = laySoDangNhap();
    if (soHienTai.indexOf(".") !== -1) return; // mỗi số chỉ có một dấu chấm

    bieuThuc += soHienTai === "" ? "0." : ".";
    capNhatHienThi();
  }

  function themToanTu(toanTu) {
    if (daTinh) {
      // Sau "=": bấm toán tử sẽ tiếp tục tính từ kết quả vừa có
      if (ketQuaCuoi === null) return;
      bieuThuc = ketQuaCuoi;
      daTinh = false;
    }

    const cuoi = layKyTuCuoi(bieuThuc);

    if (bieuThuc === "") {
      if (toanTu === "-") bieuThuc = "-"; // bắt đầu số âm
      capNhatHienThi();
      return;
    }

    if (cuoi === "(") {
      if (toanTu === "-") bieuThuc += "-"; // số âm trong ngoặc: (-5)
      capNhatHienThi();
      return;
    }

    if (laToanTu(cuoi)) {
      // "%" đứng cuối biểu thức là phần trăm hậu tố (50%) => nối tiếp toán tử mới
      if (cuoi === "%") {
        bieuThuc += toanTu;
        capNhatHienThi();
        return;
      }
      if (dangODauToanTuMotNgoi()) {
        capNhatHienThi();
        return; // giữ nguyên dấu âm / dương đang nhập
      }
      bieuThuc = bieuThuc.slice(0, -1) + toanTu; // thay toán tử vừa bấm
      capNhatHienThi();
      return;
    }

    if (cuoi === ".") {
      bieuThuc = bieuThuc.slice(0, -1); // bỏ dấu chấm dở dang trước khi thêm toán tử
    }

    bieuThuc += toanTu;
    capNhatHienThi();
  }

  function themNgoacMo() {
    if (daTinh) batDauMoi();

    const cuoi = layKyTuCuoi(bieuThuc);
    if (bieuThuc === "" || laToanTu(cuoi) || cuoi === "(") {
      bieuThuc += "(";
      capNhatHienThi();
    }
  }

  function themNgoacDong() {
    if (daTinh) return;

    const cuoi = layKyTuCuoi(bieuThuc);
    if (demNgoacMo(bieuThuc) <= 0) return;

    if (laChuSo(cuoi) || cuoi === ")" || cuoi === "%" || cuoi === ".") {
      if (cuoi === ".") bieuThuc = bieuThuc.slice(0, -1); // bỏ dấu chấm dở dang
      bieuThuc += ")";
      capNhatHienThi();
    }
  }

  // Nút "( )" thông minh: tự mở hoặc đóng ngoặc tùy ngữ cảnh
  function themNgoacDon() {
    if (daTinh) batDauMoi();

    const cuoi = layKyTuCuoi(bieuThuc);
    const dangSauToanHang = bieuThuc !== "" && (laChuSo(cuoi) || cuoi === ")" || cuoi === "%" || cuoi === ".");

    if (dangSauToanHang) {
      if (demNgoacMo(bieuThuc) > 0) themNgoacDong();
      return;
    }

    // Đầu biểu thức hoặc sau toán tử / dấu "(": mở ngoặc mới
    bieuThuc += "(";
    capNhatHienThi();
  }

  function xoaHet() {
    batDauMoi();
    capNhatHienThi();
  }

  function xoaMotKyTu() {
    if (bieuThuc === "") return;

    if (daTinh) {
      // Sau "=": quay lại trạng thái đang nhập để sửa biểu thức
      daTinh = false;
      ketQuaCuoi = null;
    }

    bieuThuc = bieuThuc.slice(0, -1);
    capNhatHienThi();
  }

  function tinhKetQua() {
    if (daTinh) return; // tránh bấm "=" nhiều lần

    const ungVien = catDuoiKhongHople(bieuThuc);
    if (ungVien === "") {
      capNhatHienThi();
      return;
    }

    // Tự động đóng các ngoặc còn thiếu ở cuối biểu thức
    let bieuThucDayDu = ungVien;
    const thieu = demNgoacMo(bieuThucDayDu);
    if (thieu > 0) bieuThucDayDu += ")".repeat(thieu);

    try {
      const giaTri = tinhBieuThuc(bieuThucDayDu);
      bieuThuc = bieuThucDayDu;
      ketQuaCuoi = dinhDangSo(giaTri);
      daTinh = true;
      capNhatHienThi();
    } catch (loi) {
      if (loi instanceof LoiBieuThuc) {
        elPhepTinh.textContent = hienThiPhepTinh(bieuThuc);
        elPhepTinh.scrollLeft = elPhepTinh.scrollWidth;
        hienThiLoi(loi.message);
      } else {
        throw loi;
      }
    }
  }

  // Điều phối một giá trị nút bấm (dùng chung cho chuột và bàn phím)
  function xuLyGiaTri(giaTri) {
    if (giaTri === "C") {
      xoaHet();
    } else if (giaTri === "=") {
      tinhKetQua();
    } else if (giaTri === "()") {
      themNgoacDon();
    } else if (laChuSo(giaTri)) {
      themChuSo(giaTri);
    } else if (giaTri === ".") {
      themDauCham();
    } else if (laToanTu(giaTri)) {
      themToanTu(giaTri);
    }
  }

  /* ============================================================
     SỰ KIỆN CHUỘT / CHẠM (event delegation trên bàn phím)
     ============================================================ */
  banPhim.addEventListener("click", function (suKien) {
    const nut = suKien.target.closest("button[data-gia-tri]");
    if (!nut) return;
    xuLyGiaTri(nut.dataset.giaTri);
  });

  /* ============================================================
     SỰ KIỆN BÀN PHÍM
     ============================================================ */
  const BANG_PHIM = {
    "*": "*",
    "x": "*",
    "X": "*",
    ",": ".",
    "Enter": "=",
    "=": "=",
    "(": "()",
    ")": "()",
    "Escape": "C",
    "Delete": "C",
    "c": "C",
    "C": "C"
  };

  // Nháy sáng nút tương ứng trên màn hình khi gõ phím
  function nhayNut(phim) {
    const giaTri = BANG_PHIM[phim] || phim;
    const nut = banPhim.querySelector('button[data-gia-tri="' + giaTri + '"]');
    if (!nut) return;

    nut.classList.add("dang-nhan");
    window.setTimeout(function () {
      nut.classList.remove("dang-nhan");
    }, 120);
  }

  document.addEventListener("keydown", function (suKien) {
    // Bỏ qua tổ hợp phím tắt của trình duyệt / hệ điều hành (Ctrl+C, Cmd+V, Alt+...)
    if (suKien.ctrlKey || suKien.metaKey || suKien.altKey) return;

    const phim = suKien.key;
    let daXuLy = true;

    if (laChuSo(phim)) {
      themChuSo(phim);
    } else if (phim === "." || phim === ",") {
      themDauCham();
    } else if (phim === "+") {
      themToanTu("+");
    } else if (phim === "-") {
      themToanTu("-");
    } else if (phim === "*" || phim === "x" || phim === "X") {
      themToanTu("*");
    } else if (phim === "/") {
      themToanTu("/");
    } else if (phim === "%") {
      themToanTu("%");
    } else if (phim === "(") {
      themNgoacMo();
    } else if (phim === ")") {
      themNgoacDong();
    } else if (phim === "Enter" || phim === "=") {
      tinhKetQua();
    } else if (phim === "Backspace") {
      xoaMotKyTu();
    } else if (phim === "Delete" || phim === "Escape" || phim === "c" || phim === "C") {
      xoaHet();
    } else {
      daXuLy = false;
    }

    if (daXuLy) {
      suKien.preventDefault();
      nhayNut(phim);
    }
  });

  /* ---------- Khởi động ---------- */
  capNhatHienThi();
})();
