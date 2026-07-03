document.addEventListener('DOMContentLoaded', () => {
    const shareMenu = document.getElementById('shareMenu');
    const mainBtn = shareMenu.querySelector('.share-btn-main');

    // Memicu pergantian kelas 'active' saat tombol diklik
    mainBtn.addEventListener('click', (event) => {
        event.stopPropagation(); // Mencegah bubbling ke lapisan dokumen luar
        shareMenu.classList.toggle('active');
    });

    // Otomatis menutup susunan lingkaran jika pengguna menyentuh area luar tombol
    document.addEventListener('click', (event) => {
        if (!shareMenu.contains(event.target)) {
            shareMenu.classList.remove('active');
        }
    });
});
