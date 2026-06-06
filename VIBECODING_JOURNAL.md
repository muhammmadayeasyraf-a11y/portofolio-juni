# VIBECODING_JOURNAL

## 1. 📦 Definisi Stack & Arsitektur
- Framework: React + Vite — cepat untuk development, bundling modern, dan sudah kompatibel dengan JSX.
- Routing: `react-router-dom` — memudahkan pembuatan halaman terpisah (Home, About, Project, Contact).
- Animasi: `framer-motion` — untuk transisi halus antar-section dan micro-interactions.
- Styling: `index.css` (global) — semua gaya disimpan di satu file untuk proyek kecil ini; komponen menggunakan kelas CSS yang konsisten (`.about-grid`, `.hero-grid`, dsb.).
- Struktur folder:
  - `src/components/` : semua komponen React (setiap halaman / bagian punya file sendiri) — memudahkan reuse dan testability.
  - `src/assets/` : gambar dan media.
  - `src/main.jsx`, `src/App.jsx` : entry point dan konfigurasi routing.

Alasan: pemisahan komponen meningkatkan keterbacaan dan memungkinkan styling terpusat untuk konsistensi visual. Struktur ini sederhana dan cocok untuk portofolio siswa.

## 2. 💡 Strategi Prompting (Contoh prompt utama)
Berikut dua contoh prompt yang kami gunakan saat membangun fitur non-trivial:

1) Mendelegasikan perubahan routing dan navigasi
"Saya sedang menambahkan halaman baru `Education.jsx` ke proyek React (Vite). Tolong berikan langkah pasti dan potongan kode untuk:
- Menambahkan file komponen fungsional sederhana.
- Mendaftarkan route baru di `App.jsx`.
- Menambahkan link navigasi di `Navbar.jsx`.
Pastikan untuk menangani fallback (`*`) dan buat perubahan minimal yang aman untuk codebase yang ada."

2) Memperbaiki state/efek interaktif
"Komponen `Hero.jsx` ingin menampilkan teks skill yang berubah setiap beberapa detik tanpa memory leak. Tulis implementasi React yang menggunakan `useEffect` dan `useState`, jelaskan mengapa penting membersihkan interval pada unmount, dan berikan contoh CSS kecil untuk tampilannya."

Catatan: prompt ditulis ringkas, menyertakan file target dan tujuan yang diinginkan sehingga AI memberi patch yang langsung bisa diterapkan.

## 3. 🔧 Log Problem Solving
Masalah yang ditemui (contoh nyata dari pekerjaan minggu ini):

Masalah: Menambahkan lalu menghapus halaman `Education` menyebabkan sisa rujukan (import di `App.jsx`, link di `Navbar.jsx`, dan aturan CSS khusus) yang membuat build menjadi berantakan dan muncul error saat navigasi.

Langkah penyelesaian (bagaimana kami mengarahkan AI dan memahami solusinya):
- Saya minta AI untuk "cek semua referensi ke `Education` di repo dan tunjukkan file yang perlu dihapus atau diubah". AI memberi daftar file yang mengimpor atau merujuk `Education`.
- Saya mengerti inti masalah: React akan mencoba mengimport modul yang tidak ada jika kita menghapus file tanpa menghapus import/use-route. Jadi perbaikan harus:
  1. Hapus/ubah import `Education` di `App.jsx`.
  2. Hapus route `'/education'` yang menggunakan `Education`.
  3. Hapus link navigasi yang menunjuk ke `/education` di `Navbar.jsx`.
  4. Bersihkan CSS khusus yang hanya dipakai halaman tersebut untuk menjaga ukuran bundle dan konsistensi.
- Saya minta AI contoh patch `apply_patch` (diff) untuk melakukan perubahan di atas. AI menghasilkan patch. Saya meninjau patch dan memastikan hanya baris yang relevan diubah.

Pemahaman logika saya yang saya terapkan saat proses:
- Pastikan tidak ada import yang rusak: setiap kali menghapus file, cari `import X from './.../X'` di seluruh kode.
- Pastikan route yang dihapus tidak menjadi tautan aktif di UI (Navbar), karena pengguna tetap bisa mengklik link yang menyebabkan error 404 atau crash.
- Hapus hanya style yang spesifik untuk komponen tersebut; jika beberapa style bersifat umum (mis. `.about-grid`), biarkan agar tidak memecah tata letak lain.

Hasil: setelah mengikuti langkah di atas dan mengaplikasikan patch, aplikasi kembali berjalan tanpa error routing, dan CSS menjadi lebih bersih.
 
 cerita eror
 tidak muncul di browser setelah itu saya mencoba mengecek file ternyata file nya yg bermasalah...
---

Jika mau, saya bisa langsung menambahkan file jurnal ini ke repo (sudah saya lakukan) dan membuat commit contoh — mau saya lanjut buatkan commit & push instructions? Jika ya, saya akan tambahkan langkah commit dan perintah Git singkat.
