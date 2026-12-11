KAIROX IMEI WEBSITE — HTML, CSS, JAVASCRIPT

CARA MENJALANKAN DI VS CODE
1. Extract file ZIP ini.
2. Buka folder kairox-imei melalui VS Code (File > Open Folder).
3. Install extension "Live Server" jika belum ada.
4. Klik kanan index.html > Open with Live Server.

CARA EDIT NOMOR WHATSAPP DAN HARGA
1. Buka file script.js.
2. Cari bagian SETTINGS di baris paling atas.
3. Ganti nomor WhatsApp pada whatsappNumbers. Gunakan format 62xxxxxxxxxxx tanpa +, spasi, atau strip.
4. Edit daftar harga pada prices:
   - name: nama layanan
   - detail: keterangan layanan
   - price: harga yang ingin ditampilkan, misalnya "Rp 50.000"
   - message: pesan otomatis WhatsApp
5. Simpan file. Live Server akan memperbarui halaman otomatis.

CARA GANTI LOGO
Ganti file assets/logo-white.png dengan logo PNG transparan milikmu. Pertahankan nama file tersebut.

CATATAN
- Website statis, tidak membutuhkan database atau backend.
- Tidak ada payment gateway, checkout, atau pembayaran otomatis.
- Tombol WhatsApp memakai tautan click-to-chat wa.me. Pesan akan terbuka di WhatsApp dan pengguna menekan tombol Kirim sendiri.
- Harga bawaan bertuliskan "Atur harga" agar kamu mengisi tarif yang benar sebelum website dipublikasikan.
- Template ini ditujukan untuk pengecekan informasi dan pendampingan registrasi IMEI melalui prosedur resmi, bukan bypass blacklist atau manipulasi IMEI.
