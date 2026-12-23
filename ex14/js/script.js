/* ============================================================
   Bài 14 — Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam"
   Kết xuất 6 thẻ kỳ quan từ mảng dữ liệu đối tượng JavaScript
   ============================================================ */
(function () {
  "use strict";

  const danhSachKyQuan = [
    {
      soThuTu: 1,
      ten: "Vịnh Hạ Long",
      hinhAnh: "images/1-vinh-ha-long.jpg",
      moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
    },
    {
      soThuTu: 2,
      ten: "Hang Sơn Đoòng",
      hinhAnh: "images/2-son-doong.jpg",
      moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
    },
    {
      soThuTu: 3,
      ten: "Thác Bản Giốc",
      hinhAnh: "images/3-thac-ban-gioc.jpg",
      moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
    },
    {
      soThuTu: 4,
      ten: "Fansipan",
      hinhAnh: "images/4-fansipan.jpg",
      moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
    },
    {
      soThuTu: 5,
      ten: "Đồng bằng sông Cửu Long",
      hinhAnh: "images/5-mekong.jpg",
      moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
    },
    {
      soThuTu: 6,
      ten: "Động Phong Nha",
      hinhAnh: "images/6-phong-nha.jpg",
      moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
    }
  ];

  // Tạo phần tử <article class="the"> cho một kỳ quan
  function taoTheKyQuan(kyQuan) {
    const the = document.createElement("article");
    the.className = "the";

    const anh = document.createElement("img");
    anh.src = kyQuan.hinhAnh;
    anh.alt = "Kỳ quan " + kyQuan.ten;
    anh.decoding = "async";

    const hopNoiDung = document.createElement("div");
    hopNoiDung.className = "noi-dung-the";

    const tieuDe = document.createElement("h3");
    tieuDe.textContent = kyQuan.soThuTu + ". " + kyQuan.ten;

    const moTa = document.createElement("p");
    moTa.textContent = kyQuan.moTa;

    hopNoiDung.appendChild(tieuDe);
    hopNoiDung.appendChild(moTa);
    the.appendChild(anh);
    the.appendChild(hopNoiDung);

    return the;
  }

  // Kết xuất toàn bộ danh sách vào lưới
  function ketXuatDanhSachKyQuan() {
    const luoi = document.getElementById("luoi-ky-quan");
    if (!luoi) return;

    const manh = document.createDocumentFragment();
    danhSachKyQuan.forEach(function (kyQuan) {
      manh.appendChild(taoTheKyQuan(kyQuan));
    });

    luoi.appendChild(manh);
  }

  ketXuatDanhSachKyQuan();
})();
