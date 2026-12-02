# THE EQHOS — Source untuk VS Code

Versi terbaru: hero sederhana, mode terang/gelap, desain dari foto kaos depan dan belakang, serta tombol Depan/Belakang.

## Menjalankan

1. Ekstrak seluruh ZIP.
2. Buka VS Code → File → Open Folder → pilih folder THE_EQHOS_VSCode.
3. Pasang ekstensi Live Server di VS Code.
4. Klik kanan dist/index.html → Open with Live Server.

Alternatif jika Python tersedia: buka terminal di folder proyek lalu jalankan `python -m http.server 5500 --directory dist`, kemudian buka http://localhost:5500.

Jalankan melalui server lokal, bukan klik dua kali file HTML, karena JavaScript memakai ES modules. Tidak perlu npm install atau build. Internet diperlukan untuk Three.js, Tailwind CDN, dan Google Fonts.

## File yang bisa diedit

- dist/index.html: struktur halaman dan teks.
- dist/style.css: gaya dasar dan bagian lain.
- dist/app.js: navigasi, presentasi, tema, dan kontrol.
- dist/simple-hero.css: tampilan hero minimalis dan responsif.
- dist/simple-hero.js: kontrol Polos/Ecoprint dan Depan/Belakang.
- dist/studio.js: model dan interaksi 3D.
- dist/photo-texture.js: pemetaan foto ke model kaos.
- dist/assets/shirt-front.jpg: foto pertama / depan.
- dist/assets/shirt-back.jpg: foto kedua / belakang.
- dist/software-renderer.js: renderer cadangan ketika WebGL tidak tersedia.
- dist/botanicals.js: tekstur prosedural dan swatch tumbuhan.

## Catatan editing

Foto produk asli disertakan. Koordinat pemetaan di photo-texture.js disesuaikan untuk foto tersebut; jika mengganti foto dengan komposisi berbeda, sesuaikan juga koordinatnya. Model 3D dan pemetaan foto merupakan pendekatan, bukan hasil pemindaian kaos asli.

Foto kreator yang diganti melalui website disimpan di browser masing-masing, tidak otomatis tersimpan ke source. Untuk hosting sendiri, unggah isi folder dist ke layanan static hosting. Konfigurasi dan akses hosting pemilik asli tidak disertakan.
