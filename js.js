document.addEventListener("DOMContentLoaded", () => {
    // 1. Menangani pengiriman formulir di dalam Modal Kontak
    const formKontak = document.getElementById("formKontak");
    const alertPesan = document.getElementById("alertPesan");

    if (formKontak) {
        formKontak.addEventListener("submit", (event) => {
            event.preventDefault(); // Mencegah reload halaman

            // Tampilkan notifikasi sukses
            alertPesan.classList.remove("d-none");

            // Reset isi form
            formKontak.reset();

            // Sembunyikan alert dan tutup modal otomatis setelah 1.5 detik
            setTimeout(() => {
                alertPesan.classList.add("d-none");
                const modalElement = document.getElementById("modalKontak");
                const modalInstance = bootstrap.Modal.getInstance(modalElement);
                if (modalInstance) {
                    modalInstance.hide();
                }
            }, 1500);
        });
    }

    // 2. Interaksi tombol "Lihat Dokumentasi" pada setiap kartu portofolio
    const docButtons = document.querySelectorAll(".btn-doc");
    docButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const projectName = button.getAttribute("data-project");
            alert(`Membuka dokumentasi untuk proyek: ${projectName}`);
        });
    });
});