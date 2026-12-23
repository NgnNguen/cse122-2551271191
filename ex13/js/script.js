/* ============================================================
   Bài 13 — Đồng hồ số điện tử thời gian thực (setInterval)
   - Tách hàng chục: Math.floor(n / 10), hàng đơn vị: n % 10
   - Ánh xạ sang ảnh images/00.gif ... images/09.gif
   - Cập nhật mỗi giây bằng setInterval(capNhat, 1000)
   ============================================================ */
(function () {
  "use strict";

  const THU_MUC_ANH = "images/";

  const nhomGio = {
    chuc: document.getElementById("gio-chuc"),
    donVi: document.getElementById("gio-don-vi")
  };
  const nhomPhut = {
    chuc: document.getElementById("phut-chuc"),
    donVi: document.getElementById("phut-don-vi")
  };
  const nhomGiay = {
    chuc: document.getElementById("giay-chuc"),
    donVi: document.getElementById("giay-don-vi")
  };

  const cacDauHaiCham = document.querySelectorAll(".hai-cham");
  const elGioDoc = document.getElementById("gio-doc");
  const elLoiChao = document.getElementById("loi-chao");

  /* ---------- Tiện ích ---------- */

  // 0 -> "images/00.gif", 9 -> "images/09.gif"
  function taoDuongDanSo(chuSo) {
    return THU_MUC_ANH + "0" + chuSo + ".gif";
  }

  function chuanHoaSo(n) {
    return n < 10 ? "0" + n : String(n);
  }

  // Lời chào theo giờ hệ thống
  function layLoiChao(gio) {
    if (gio < 12) return "Chào buổi sáng";
    if (gio < 18) return "Chào buổi chiều";
    return "Chào buổi tối";
  }

  /* ---------- Cập nhật đồng hồ ---------- */

  // Tách số thành hàng chục và hàng đơn vị rồi đổi ảnh tương ứng
  function capNhatNhomSo(nhom, giaTri) {
    const hangChuc = Math.floor(giaTri / 10);
    const hangDonVi = giaTri % 10;

    nhom.chuc.src = taoDuongDanSo(hangChuc);
    nhom.donVi.src = taoDuongDanSo(hangDonVi);
  }

  function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    capNhatNhomSo(nhomGio, gio);
    capNhatNhomSo(nhomPhut, phut);
    capNhatNhomSo(nhomGiay, giay);

    // Dấu hai chấm nhấp nháy: sáng ở giây chẵn, tắt ở giây lẻ
    const tatHaiCham = giay % 2 === 1;
    cacDauHaiCham.forEach(function (anhHaiCham) {
      anhHaiCham.classList.toggle("an", tatHaiCham);
    });

    // Cập nhật lời chào theo giờ
    elLoiChao.textContent = layLoiChao(gio);

    // Cập nhật chuỗi giờ dạng văn bản cho trình đọc màn hình
    elGioDoc.textContent =
      "Bây giờ là " +
      chuanHoaSo(gio) +
      ":" +
      chuanHoaSo(phut) +
      ":" +
      chuanHoaSo(giay);
  }

  /* ---------- Khởi động ---------- */

  // Hiển thị đúng giờ ngay khi tải trang, sau đó tự nhảy mỗi giây
  capNhat();
  setInterval(capNhat, 1000);
})();
