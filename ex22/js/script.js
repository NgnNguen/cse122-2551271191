const nutGat = document.getElementById("nut-gat");
const trangThai = document.getElementById("trang-thai");

function capNhatTrangThai() {
    const dangToi = document.body.classList.contains("toi");
    nutGat.setAttribute("aria-pressed", String(dangToi));
    trangThai.textContent = dangToi
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
}

nutGat.addEventListener("click", () => {
    document.body.classList.toggle("toi");
    capNhatTrangThai();
});

capNhatTrangThai();