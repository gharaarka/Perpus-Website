# 📚 Panduan Lengkap Sistem Pengajuan Peminjaman Buku

## 🎯 Fitur yang Sudah Dibuat

### 1. ✅ Database
- Tabel `peminjaman` sudah siap
- Field: id, judul_buku, nama_peminjam, email_peminjam, user_id, tanggal_pinjam, tanggal_kembali, status, catatan_admin
- Status: pending, approved, rejected, returned

### 2. ✅ API Endpoints
- `GET /api?action=get-peminjaman` - Ambil semua peminjaman
- `GET /api?action=get-peminjaman&status=pending` - Filter berdasarkan status
- `POST /api?action=submit-peminjaman` - Submit pengajuan baru
- `POST /api?action=update-status-peminjaman` - Approve/Reject pengajuan

### 3. ✅ Halaman Siswa - Form Peminjaman (`/borrow`)
**Fitur:**
- Auto-fill nama & email dari user yang login
- Validasi form lengkap
- Validasi tanggal (tanggal kembali harus setelah tanggal pinjam)
- Loading state saat submit
- Redirect ke dashboard siswa setelah berhasil
- Desain dengan warna indigo (tema siswa)

### 4. ✅ Halaman Admin - Verifikasi (`/admin/verifikasi`)
**Fitur:**
- Dashboard statistik (Total, Pending, Disetujui, Ditolak)
- Filter berdasarkan status
- Table view dengan informasi lengkap
- Button Setujui/Tolak untuk pengajuan pending
- Modal konfirmasi dengan field catatan admin
- Badge warna untuk setiap status
- Sidebar dengan navigasi
- Desain dengan warna indigo/purple (tema admin)

### 5. ✅ Update Desain Admin Dashboard
- Warna diubah dari slate/blue ke indigo/purple
- Konsisten dengan desain halaman siswa
- Sidebar dengan warna indigo
- Cards dan buttons dengan gradient indigo-purple

---

## 🚀 Cara Setup

### Step 1: Buat Tabel Database
Jalankan query SQL ini di phpMyAdmin:

```sql
CREATE TABLE IF NOT EXISTS peminjaman (
  id INT PRIMARY KEY AUTO_INCREMENT,
  judul_buku VARCHAR(255) NOT NULL,
  nama_peminjam VARCHAR(255) NOT NULL,
  email_peminjam VARCHAR(255),
  user_id INT,
  tanggal_pinjam DATE NOT NULL,
  tanggal_kembali DATE NOT NULL,
  status ENUM('pending', 'approved', 'rejected', 'returned') DEFAULT 'pending',
  catatan_admin TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_status ON peminjaman(status);
CREATE INDEX idx_user_id ON peminjaman(user_id);
CREATE INDEX idx_tanggal_pinjam ON peminjaman(tanggal_pinjam);
```

### Step 2: Test Server
```bash
npm run dev
```

---

## 📖 Alur Penggunaan

### Untuk Siswa:

1. **Login sebagai siswa**
   - Buka http://localhost:3000
   - Login dengan role "Siswa"

2. **Pilih buku**
   - Buka halaman "Our Books" atau "Dashboard Siswa"
   - Klik tombol "Pinjam Buku" pada buku yang diinginkan

3. **Isi form peminjaman**
   - Nama dan email auto-fill jika sudah login
   - Pilih tanggal pinjam
   - Pilih tanggal kembali
   - Klik "Pinjam Buku"

4. **Tunggu persetujuan**
   - Status awal: **Pending**
   - Siswa akan mendapat notifikasi setelah admin approve/reject

---

### Untuk Admin:

1. **Login sebagai admin**
   - Email: admin01@gmail.com
   - Password: (password Anda)
   - Role: Admin

2. **Buka halaman verifikasi**
   - Klik menu "Pengajuan Verifikasi" di sidebar
   - Atau akses: http://localhost:3000/admin/verifikasi

3. **Lihat pengajuan pending**
   - Default filter: **Pending**
   - Lihat detail: judul buku, nama peminjam, email, tanggal

4. **Approve/Reject pengajuan**
   - Klik tombol "Setujui" (hijau) atau "Tolak" (merah)
   - Modal akan muncul
   - Opsional: Tambahkan catatan admin
   - Klik konfirmasi

5. **Filter dan monitor**
   - Filter: Semua / Pending / Disetujui / Ditolak
   - Lihat statistik di cards atas
   - Data auto-refresh setelah update status

---

## 🎨 Desain & Warna

### Tema Admin (Indigo/Purple):
- **Primary**: Indigo-600 to Purple-600
- **Borders**: Indigo-100, Indigo-200
- **Text**: Indigo-600, Indigo-700, Indigo-900
- **Hover**: Indigo-50, Indigo-100

### Tema Siswa (Indigo):
- **Primary**: Indigo-600 to Indigo-700
- **Background**: Indigo-700 via Indigo-600 to Indigo-800
- **Cards**: White dengan shadow

---

## 🧪 Testing Checklist

### Test Siswa:
- [ ] Form auto-fill nama & email jika login
- [ ] Validasi: semua field wajib diisi
- [ ] Validasi: tanggal kembali > tanggal pinjam
- [ ] Loading state saat submit
- [ ] Alert sukses setelah berhasil
- [ ] Redirect ke dashboard siswa
- [ ] Data masuk ke database dengan status 'pending'

### Test Admin:
- [ ] Lihat semua pengajuan di tabel
- [ ] Stats cards menampilkan jumlah yang benar
- [ ] Filter by status berfungsi
- [ ] Button "Setujui" membuka modal
- [ ] Button "Tolak" membuka modal
- [ ] Catatan admin bisa diisi (opsional)
- [ ] Status berubah di database setelah approve/reject
- [ ] Data refresh otomatis setelah update
- [ ] Badge status tampil dengan warna yang benar

### Test Database:
```sql
-- Cek data peminjaman
SELECT * FROM peminjaman ORDER BY created_at DESC;

-- Cek pending
SELECT * FROM peminjaman WHERE status = 'pending';

-- Cek approved
SELECT * FROM peminjaman WHERE status = 'approved';
```

---

## 📊 Status Badge Colors

| Status | Warna | Icon |
|--------|-------|------|
| Pending | Yellow | Clock |
| Approved | Green | CheckCheck |
| Rejected | Red | XCircle |
| Returned | Blue | CheckCircle |

---

## 🔧 Troubleshooting

### Error: Table doesn't exist
**Solusi:** Jalankan query CREATE TABLE di Step 1

### Error: Cannot read property 'id' of null
**Solusi:** User belum login, pastikan ada data user di localStorage

### Data tidak muncul di admin
**Solusi:** 
1. Cek koneksi database
2. Buka console browser (F12) untuk lihat error
3. Test API: http://localhost:3000/api?action=get-peminjaman

### Button approve/reject tidak berfungsi
**Solusi:**
1. Cek console browser untuk error
2. Pastikan API endpoint berjalan
3. Refresh halaman

---

## 📱 Screenshots

### Halaman Peminjaman Siswa:
- Form dengan 4 field: Judul Buku, Nama, Email, Tanggal
- Button "Pinjam Buku" dengan warna indigo
- Button "Kembali" dengan warna gray

### Halaman Verifikasi Admin:
- 4 Stats Cards (Total, Pending, Disetujui, Ditolak)
- Filter buttons dengan warna berbeda
- Table dengan 8 kolom
- Action buttons (Setujui/Tolak) per row

---

## 🎯 Next Steps (Opsional)

1. **Notifikasi Email**
   - Kirim email ke siswa saat approved/rejected
   
2. **History Peminjaman**
   - Halaman untuk siswa lihat riwayat peminjaman
   
3. **Dashboard Stats untuk Admin**
   - Grafik peminjaman per bulan
   - Top 10 buku terpopuler
   
4. **Export Data**
   - Export ke Excel/PDF
   
5. **Barcode/QR Code**
   - Generate QR code untuk pengambilan buku

---

## 🎉 Selesai!

Sistem pengajuan peminjaman sudah lengkap dan siap digunakan!

**Yang sudah jadi:**
✅ Database structure
✅ API endpoints
✅ Form peminjaman siswa
✅ Halaman verifikasi admin
✅ Update desain admin (tema biru)
✅ Sidebar dengan menu navigasi
✅ Logout functionality

Selamat menggunakan! 🚀
