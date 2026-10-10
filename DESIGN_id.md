# Arahan Desain (*Design Direction*): ProjectHub

## 1. Identitas & Konsep
ProjectHub adalah alat manajemen proyek web profesional untuk tim skala kecil hingga menengah (5-30 orang). Aplikasi ini memangkas kebisingan dari percakapan *chat* dan *spreadsheet* yang tersebar, menyediakan satu sumber kebenaran (sumber informasi tunggal) untuk mengetahui siapa mengerjakan apa, kapan tenggat waktunya, dan apa saja yang sudah selesai.

**Filosofi Desain**: "Kejelasan di atas Dekorasi."
Desain ini harus terasa seperti alat yang dapat diandalkan dan berkinerja tinggi, bukan sekadar trik pemasaran. Kita menolak estetika AI generik (*glowing purple gradients*, *excessive glassmorphism*, *forced bento grids*). Sebagai gantinya, kita mengandalkan tipografi yang kuat, jarak yang presisi, dan hierarki yang fungsional.

## 2. Palet Warna & *Semantic Tokens*
Palet warna yang digunakan bersifat membumi dan profesional, mengambil inspirasi dari aksen *teal* (hijau kebiruan) pada dokumen PRD.

- **Latar Belakang (*Backgrounds*)**: 
  - `bg-primary`: `#FFFFFF` (Putih bersih untuk kanvas utama)
  - `bg-surface`: `#F8FAFC` (Sedikit berwarna untuk memberikan kedalaman pada seksi dan *cards* tanpa menggunakan bayangan)
  - `bg-slate-950`: (Digunakan secara khusus untuk hero section gelap guna memberikan kesan dramatis dan kontras terhadap kanban preview)
- **Teks**: 
  - `text-primary`: `#0F172A` (Warna *slate* tua untuk keterbacaan maksimal, rasio kontras > 10:1 pada tema terang. Menggunakan teks putih di atas tema gelap)
  - `text-secondary`: `#475569` (Warna *slate* pudar untuk teks pendukung, rasio kontras > 4.5:1. Menggunakan slate-400 pada tema gelap)
- **Aksen (*Action/Focus*)**: 
  - `accent-teal`: `#0F766E` (Warna *teal* profesional untuk tombol CTA utama dan status aktif)
  - `accent-teal-hover`: `#115E59` (Lebih gelap untuk umpan balik interaktif)
- **Batas & Pembatas (*Borders & Dividers*)**:
  - `border-subtle`: `#E2E8F0` (Untuk mendefinisikan struktur tanpa menimbulkan kebisingan visual)
  - `border-white/10`: (Garis tepi transparan pada bagian tema gelap)

## 3. Tipografi & Ritme
- **Jenis Huruf (*Typeface*)**: *System font stack* (`Inter`, `system-ui`, `sans-serif`) untuk memberikan nuansa aplikasi *native* yang cepat. Tidak ada fon *monospace* atau huruf kapital dengan spasi lebar pada *headings* kecuali diwajibkan secara fungsional.
- **Skala**:
  - H1: 3rem (48px), *line-height* rapat (1.1).
  - H2: 2.25rem (36px), *line-height* (1.2).
  - Body: 1.125rem (18px) untuk keterbacaan pada halaman *landing page*.
- **Ritme (*Dial: 2 - Structured*)**: 
  - *Whitespace* (ruang kosong) mengendalikan struktur. Setiap seksi menggunakan komposisi yang bervariasi (misalnya: pembagian asimetris, daftar terstruktur) daripada mengulang pola *bento grids* yang identik.
  - Satuan jarak dasar: 8px (misal: *padding* 16px, jarak antar seksi 64px).

## 4. Komponen & Gaya Interaksi
- **Tombol (*Buttons*)**: Datar, latar belakang solid, radius lengkungan 4px. Teks kontras tinggi (Putih di atas *Teal*). Tidak ada efek bercahaya (*glows*), tidak ada tanda panah kecuali mengarahkan ke navigasi eksternal.
- **Kartu (*Cards*)**: Datar dengan garis tepi tipis 1px (`#E2E8F0`). Tidak ada efek melayang dengan bayangan yang lembut (*soft floating shadows*).
- **Navigasi**: Bilah atas (*top bar*) yang bersih dengan tautan fungsional. Tidak ada tautan mati/palsu yang mengarah ke halaman yang tidak ada.
- **Otentikasi**: Formulir *Login* dan *Register* mengadopsi struktur modern (Tombol Google OAuth dipisah garis batas dari input email) untuk meningkatkan *Conversion Rate*. Tautan pengguna baru (seperti "Mulai Sekarang") selalu mengarah ke `/register`, pengguna lama ke `/login`.
- **Penanganan Error**: Halaman 404 dirancang secara kustom dan elegan dengan panduan UX yang jelas (Kembali ke Beranda / Sebelumnya) tanpa menggunakan *error screen* bawaan *framework*.
- **Formulir/Input**: Garis luar (*outlines*) yang tegas, teks berkonstrak tinggi.
- **Status Fokus (*Focus States*)**: Garis luar solid 2px berwarna `accent-teal` dengan *offset* 2px. Terlihat jelas dan aksesibel (memenuhi WCAG AA).

## 5. Prinsip Animasi (*Motion Principles*)
- ***Motion Dial*: 1 (Hanya *hover states*)**.
- **Aturan**: Tidak ada perulangan animasi tanpa henti (*zero endless loops*), tidak ada efek pudar-muncul yang dipicu oleh guliran layar (*zero scroll-triggered fade-ups*), tidak ada efek pembesaran yang memantul (*zero bouncy scale effects*). Animasi sepenuhnya bersifat fungsional (misal: *button hover*, cincin fokus, membuka menu) dan menghormati preferensi pengguna untuk mengurangi pergerakan (`prefers-reduced-motion`). 
- **Transisi**: Durasi 150ms *ease-in-out* untuk perubahan warna dan garis batas.

## 6. Aksesibilitas & Faktor Manusia
- **Kontras**: Semua teks diverifikasi secara ketat agar memenuhi standar WCAG AA.
- **Navigasi Keyboard**: Sepenuhnya dapat dioperasikan melalui tombol Tab/Enter/Space.
- **Responsif**: Tata letak mengalir (*fluid layouts*) yang menumpuk secara logis pada perangkat *mobile*. Area sentuh (*tap targets*) minimum berukuran 44x44px. Menggunakan `min-h-[100dvh]` pada kontainer utama *mobile* untuk mencegah *layout* terpotong saat *keyboard virtual* muncul. Tidak ada konten yang meluap ke samping (*no horizontal overflow*). Tidak menggunakan pendekatan desain *desktop-squeezed-into-mobile*.
- **Interaksi Kursor**: Semua elemen interaktif (`<button>`, CTA) secara eksplisit harus di-*hardcode* menggunakan kelas `cursor-pointer` untuk menjamin *feedback* visual, terlepas dari *CSS reset*.
