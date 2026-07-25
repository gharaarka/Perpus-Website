# 🔗 Integrasi Our Books → Admin Dashboard

## ✅ Sistem Sudah Lengkap & Terintegrasi!

Sistem peminjaman buku dari halaman **Our Books** ke **Admin Dashboard** sudah sepenuhnya berfungsi dan terhubung.

---

## 📊 Alur Sistem Peminjaman

```
┌─────────────────┐
│   OUR BOOKS     │ (Siswa)
│  /our-books     │
└────────┬────────┘
         │
         │ [Klik Tombol "Pinjam"]
         ▼
┌─────────────────┐
│  FORM PINJAM    │
│    /borrow      │
└────────┬────────┘
         │
         │ [Submit Form]
         │ API: submit-peminjaman
         ▼
┌─────────────────┐
│    DATABASE     │
│   peminjaman    │
└────────┬────────┘
         │
         │ [Auto Fetch]
         │ API: get-peminjaman
         ▼
┌─────────────────┐
│ ADMIN DASHBOARD │ (Admin)
│ /admin-dashboard│
│  & /admin/      │
│   verifikasi    │
└─────────────────┘
```

---

## 🎯 Komponen Sistem

### 1. **Halaman Our Books** (`/our-books`)
- ✅ Menampilkan koleksi buku perpustakaan
- ✅ Tombol "Pinjam" pada setiap buku
- ✅ Redirect ke form peminjaman dengan judul buku otomatis terisi

**Lokasi**: `app/our-books/page.jsx`

**Fitur Tombol Pinjam**:
```jsx
<button
  onClick={() => {
    window.location.href = `/borrow?book=${encodeURIComponent(book.title)}`;
  }}
  className="flex-1 bg-gradient-to-r from-cyan-400 to-blue-500..."
>
  Pinjam
</button>
```

---

### 2. **Form Peminjaman** (`/borrow`)
- ✅ Form pengajuan peminjaman buku
- ✅ Auto-fill data user dari localStorage
- ✅ Validasi tanggal peminjaman
- ✅ Submit ke API: `POST /api?action=submit-peminjaman`

**Lokasi**: `app/borrow/page.jsx`

**Data yang Dikirim**:
- `judul_buku`: Nama buku yang dipinjam
- `nama_peminjam`: Nama peminjam
- `email_peminjam`: Email peminjam
- `user_id`: ID user (jika login)
- `tanggal_pinjam`: Tanggal mulai pinjam
- `tanggal_kembali`: Tanggal pengembalian

---

### 3. **API Endpoints**
**Lokasi**: `app/api/route.js`

#### GET Endpoints:
```javascript
// Ambil semua peminjaman
GET /api?action=get-peminjaman

// Filter by status
GET /api?action=get-peminjaman&status=pending

// Ambil peminjaman by user
GET /api?action=get-peminjaman-by-user&user_id=123
```

#### POST Endpoints:
```javascript
// Submit pengajuan peminjaman
POST /api?action=submit-peminjaman
Body: {
  judul_buku,
  nama_peminjam,
  email_peminjam,
  user_id,
  tanggal_pinjam,
  tanggal_kembali
}

// Update status peminjaman (approve/reject)
POST /api?action=update-status-peminjaman
Body: {
  id,
  status, // 'approved' | 'rejected' | 'returned'
  catatan_admin
}
```

---

### 4. **Admin Dashboard** (`/admin-dashboard`)
- ✅ Menampilkan statistik peminjaman real-time
- ✅ Card dengan jumlah: Total, Pending, Approved, Rejected
- ✅ Notifikasi jika ada peminjaman pending
- ✅ Tombol "Lihat Semua" ke halaman verifikasi
- ✅ Auto-refresh setiap 30 detik

**Lokasi**: `app/admin-dashboard/page.jsx`

**Statistik yang Ditampilkan**:
```javascript
const peminjamanStats = {
  total: 0,      // Total semua peminjaman
  pending: 0,    // Menunggu persetujuan
  approved: 0,   // Sudah disetujui
  rejected: 0    // Ditolak
};
```

**Fitur**:
- 📊 Card statistik dengan warna berbeda
- 🔔 Notifikasi alert jika ada pending
- 🔄 Auto-fetch data setiap 30 detik
- 🔗 Link langsung ke halaman verifikasi

---

### 5. **Halaman Verifikasi Admin** (`/admin/verifikasi`)
- ✅ Tabel daftar semua pengajuan peminjaman
- ✅ Filter by status (All, Pending, Approved, Rejected)
- ✅ Tombol Setujui & Tolak untuk status pending
- ✅ Form catatan admin (opsional)
- ✅ Update status real-time

**Lokasi**: `app/admin/verifikasi/page.jsx`

**Fitur**:
- 📋 Tabel lengkap dengan data peminjam
- 🎯 Filter status dengan counter
- ✅ Action buttons untuk approve/reject
- 📝 Modal untuk tambah catatan admin
- 🔄 Auto-refresh setelah update status

---

## 🗄️ Database Schema

**Tabel**: `peminjaman`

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
```

**Status Peminjaman**:
- `pending` → Menunggu persetujuan admin
- `approved` → Disetujui, buku bisa diambil
- `rejected` → Ditolak oleh admin
- `returned` → Buku sudah dikembalikan

---

## 🎨 UI/UX Features

### Admin Dashboard - Statistik Peminjaman

**Visual Design**:
- 🔵 Card gradient cyan-blue untuk container
- 📊 4 sub-cards dengan warna berbeda:
  - Total: White/transparent
  - Pending: Yellow
  - Approved: Green
  - Rejected: Red
- 🔔 Alert banner jika ada pending

**Notifikasi Pending**:
```jsx
{peminjamanStats.pending > 0 && (
  <div className="bg-yellow-500/20 backdrop-blur-sm border border-yellow-400/30 rounded-lg p-3">
    Ada {peminjamanStats.pending} peminjaman yang menunggu persetujuan Anda!
  </div>
)}
```

---

## 🧪 Testing Guide

### Test Flow Siswa → Admin:

1. **Siswa - Pinjam Buku**:
   ```
   1. Buka http://localhost:3000/our-books
   2. Klik tombol "Pinjam" pada buku
   3. Isi form peminjaman
   4. Submit
   5. Cek notifikasi sukses
   ```

2. **Admin - Lihat Dashboard**:
   ```
   1. Login sebagai admin
   2. Buka http://localhost:3000/admin-dashboard
   3. Lihat card "Statistik Peminjaman Buku"
   4. Cek counter "Menunggu Persetujuan" bertambah
   5. Cek notifikasi yellow banner muncul
   ```

3. **Admin - Verifikasi Peminjaman**:
   ```
   1. Klik tombol "Lihat Semua" di card peminjaman
   2. Atau akses langsung http://localhost:3000/admin/verifikasi
   3. Lihat daftar pengajuan di tabel
   4. Klik "Setujui" atau "Tolak"
   5. Tambahkan catatan (opsional)
   6. Konfirmasi action
   ```

4. **Verifikasi Update**:
   ```
   1. Kembali ke admin dashboard
   2. Cek counter berubah (pending berkurang, approved/rejected bertambah)
   3. Notifikasi yellow hilang jika tidak ada pending
   ```

---

## 📱 Responsive Design

✅ **Mobile Friendly**:
- Grid cards otomatis adjust (cols-1 → md:cols-4)
- Sidebar bisa collapsed (w-64 → w-20)
- Tabel scrollable horizontal
- Touch-friendly buttons

---

## 🔐 Security & Validation

### Client Side:
- ✅ Validasi form wajib diisi
- ✅ Validasi tanggal kembali > tanggal pinjam
- ✅ Disable button saat submit
- ✅ Konfirmasi sebelum action (approve/reject)

### Server Side:
- ✅ Validasi field required
- ✅ Sanitize input
- ✅ Check user authentication
- ✅ Error handling

---

## 🚀 Auto-Refresh Mechanism

**Admin Dashboard**:
```javascript
useEffect(() => {
  fetchPeminjamanStats();
  
  // Refresh setiap 30 detik
  const interval = setInterval(fetchPeminjamanStats, 30000);
  return () => clearInterval(interval);
}, []);
```

**Halaman Verifikasi**:
```javascript
// Refresh setelah action
if (data.success) {
  fetchPeminjaman(); // Re-fetch data
}
```

---

## 📋 Checklist Fitur

### Our Books Page:
- [x] Tampilkan daftar buku
- [x] Tombol Pinjam per buku
- [x] Pass judul buku ke form via URL params
- [x] Icon & styling menarik

### Form Peminjaman:
- [x] Auto-fill judul buku dari URL
- [x] Auto-fill data user dari localStorage
- [x] Validasi form
- [x] Validasi tanggal
- [x] Submit ke API
- [x] Loading state
- [x] Redirect after success

### API:
- [x] Endpoint submit peminjaman
- [x] Endpoint get all peminjaman
- [x] Endpoint get by status
- [x] Endpoint get by user
- [x] Endpoint update status
- [x] Error handling
- [x] Validation

### Admin Dashboard:
- [x] Card statistik peminjaman
- [x] Counter total, pending, approved, rejected
- [x] Notifikasi pending
- [x] Link ke verifikasi
- [x] Auto-refresh 30s
- [x] Responsive design

### Halaman Verifikasi:
- [x] Tabel daftar peminjaman
- [x] Filter by status
- [x] Badge status dengan warna
- [x] Tombol approve/reject
- [x] Modal catatan admin
- [x] Update status
- [x] Refresh after action

---

## 🎯 Next Steps (Opsional)

### Enhancement Ideas:
1. **Email Notification**:
   - Kirim email ke peminjam saat status berubah
   - Reminder sebelum tanggal kembali

2. **History Log**:
   - Catat semua perubahan status
   - Siapa admin yang approve/reject

3. **Stock Management**:
   - Kurangi stok buku saat approved
   - Tambah stok saat returned

4. **Denda/Fine System**:
   - Hitung denda jika terlambat
   - Tampilkan di dashboard

5. **Reporting**:
   - Export data ke Excel/PDF
   - Chart statistik bulanan

6. **Push Notification**:
   - Browser notification untuk admin
   - Real-time updates dengan WebSocket

---

## 🐛 Troubleshooting

### Issue: Statistik tidak muncul
**Solusi**:
1. Cek database connection
2. Pastikan tabel `peminjaman` sudah dibuat
3. Cek console browser untuk error
4. Verify API response: `http://localhost:3000/api?action=get-peminjaman`

### Issue: Tombol Pinjam tidak berfungsi
**Solusi**:
1. Cek browser console untuk error
2. Verify URL generation: `/borrow?book=...`
3. Cek form peminjaman bisa diakses

### Issue: Update status gagal
**Solusi**:
1. Cek network tab untuk API response
2. Verify database connection
3. Cek permission admin

---

## 📚 File Struktur

```
app/
├── our-books/
│   └── page.jsx              # Halaman daftar buku + tombol pinjam
├── borrow/
│   └── page.jsx              # Form pengajuan peminjaman
├── admin-dashboard/
│   └── page.jsx              # Dashboard admin + stats peminjaman
├── admin/
│   └── verifikasi/
│       └── page.jsx          # Verifikasi pengajuan peminjaman
└── api/
    └── route.js              # API endpoints (GET & POST)

lib/
└── database.js               # Database models & queries
```

---

## ✅ Kesimpulan

**Sistem peminjaman buku sudah LENGKAP dan TERINTEGRASI!**

### Flow Kerja:
1. ✅ Siswa klik tombol "Pinjam" di Our Books
2. ✅ Siswa isi form peminjaman
3. ✅ Data tersimpan di database dengan status "pending"
4. ✅ Admin melihat statistik di dashboard (auto-refresh)
5. ✅ Admin buka halaman verifikasi
6. ✅ Admin approve/reject pengajuan
7. ✅ Status terupdate di database
8. ✅ Siswa bisa cek status di "Peminjaman Saya"

**Semua komponen sudah terhubung dan berfungsi dengan baik!** 🎉

---

## 📞 Support

Jika ada pertanyaan atau butuh bantuan:
1. Cek dokumentasi lain di folder root
2. Test API endpoints langsung
3. Cek console log untuk debugging

---

**Created**: 2025
**Version**: 1.0.0
**Status**: ✅ Production Ready
