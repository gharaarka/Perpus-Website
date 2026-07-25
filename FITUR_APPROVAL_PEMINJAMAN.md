# 📚 Fitur Approval Peminjaman Buku

## Overview
Sistem approval peminjaman buku memungkinkan siswa mengajukan peminjaman yang harus disetujui oleh admin terlebih dahulu sebelum bisa meminjam buku.

## Alur Kerja

### 1. **Siswa Mengajukan Peminjaman**
- Siswa mengisi form peminjaman di `/borrow`
- Data yang diisi:
  - Judul buku
  - Nama peminjam (auto-fill dari data login)
  - Email peminjam (auto-fill dari data login)
  - Tanggal pinjam
  - Tanggal kembali
- Status awal: `pending`
- Siswa akan diredirect ke `/my-loans` setelah submit

### 2. **Admin Mereview Pengajuan**
- Admin membuka halaman `/admin/verifikasi`
- Melihat semua pengajuan dengan berbagai status:
  - **Pending**: Menunggu persetujuan
  - **Approved**: Sudah disetujui
  - **Rejected**: Ditolak
  - **Returned**: Sudah dikembalikan
- Admin dapat:
  - ✅ **Menyetujui** pengajuan
  - ❌ **Menolak** pengajuan
  - 📝 Menambahkan catatan admin (opsional)

### 3. **Siswa Melihat Status**
- Siswa membuka halaman `/my-loans`
- Melihat semua peminjaman mereka dengan status
- Jika ada catatan dari admin, akan ditampilkan

## Struktur Database

```sql
CREATE TABLE peminjaman (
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
);
```

## Halaman & Route

### Untuk Siswa:
1. **`/borrow`** - Form pengajuan peminjaman
2. **`/my-loans`** - Melihat status peminjaman
3. **`/dashboard-siswa`** - Dashboard dengan link ke peminjaman

### Untuk Admin:
1. **`/admin/verifikasi`** - Halaman verifikasi peminjaman
2. **`/admin-dashboard`** - Dashboard admin dengan statistik

## API Endpoints

### 1. Submit Peminjaman (POST)
```
POST /api?action=submit-peminjaman

Body:
{
  "judul_buku": "string",
  "nama_peminjam": "string",
  "email_peminjam": "string",
  "user_id": number,
  "tanggal_pinjam": "YYYY-MM-DD",
  "tanggal_kembali": "YYYY-MM-DD"
}

Response:
{
  "success": true,
  "message": "Pengajuan peminjaman berhasil dikirim!"
}
```

### 2. Get All Peminjaman (GET)
```
GET /api?action=get-peminjaman
Optional: ?status=pending

Response:
{
  "success": true,
  "data": [...]
}
```

### 3. Get Peminjaman by User (GET)
```
GET /api?action=get-peminjaman-by-user&user_id=123

Response:
{
  "success": true,
  "data": [...]
}
```

### 4. Update Status Peminjaman (POST)
```
POST /api?action=update-status-peminjaman

Body:
{
  "id": number,
  "status": "approved" | "rejected",
  "catatan_admin": "string (optional)"
}

Response:
{
  "success": true,
  "message": "Pengajuan berhasil disetujui!"
}
```

## Fitur Unggulan

### 1. **Real-time Status Tracking**
- Siswa bisa langsung melihat perubahan status
- Badge status dengan warna berbeda untuk setiap status

### 2. **Filter & Search**
- Admin dapat filter berdasarkan status
- Statistik jumlah peminjaman ditampilkan

### 3. **Catatan Admin**
- Admin dapat memberikan catatan saat approve/reject
- Catatan ditampilkan ke siswa

### 4. **Auto-fill Form**
- Data siswa (nama & email) otomatis terisi dari localStorage
- User ID tersimpan untuk tracking

### 5. **Validasi**
- Tanggal kembali harus setelah tanggal pinjam
- Semua field wajib diisi
- Email format validation

### 6. **UI/UX Modern**
- Responsive design
- Gradient colors
- Smooth transitions
- Loading states
- Empty states

## Status Badge

| Status | Warna | Icon | Keterangan |
|--------|-------|------|------------|
| Pending | Yellow | 🕐 Clock | Menunggu persetujuan admin |
| Approved | Green | ✅ CheckCheck | Disetujui, bisa mengambil buku |
| Rejected | Red | ❌ XCircle | Ditolak oleh admin |
| Returned | Blue | ✓ CheckCircle | Buku sudah dikembalikan |

## Testing

### Test sebagai Siswa:
1. Login sebagai siswa
2. Buka `/borrow`
3. Isi form peminjaman
4. Submit dan cek redirect ke `/my-loans`
5. Lihat status "Pending"

### Test sebagai Admin:
1. Login sebagai admin
2. Buka `/admin/verifikasi`
3. Lihat pengajuan pending
4. Klik "Setujui" atau "Tolak"
5. (Optional) Tambahkan catatan
6. Submit dan lihat perubahan status

### Test Status Update:
1. Sebagai siswa, refresh `/my-loans`
2. Status harus berubah
3. Catatan admin (jika ada) harus muncul

## Future Improvements

- [ ] Email notification saat status berubah
- [ ] Push notification
- [ ] History log perubahan status
- [ ] Bulk approve/reject
- [ ] Export data ke Excel/PDF
- [ ] Integration dengan sistem barcode buku
- [ ] Reminder otomatis untuk pengembalian
- [ ] Rating & review buku setelah dikembalikan
- [ ] Sistem denda otomatis untuk keterlambatan

## Screenshots

### Halaman Form Peminjaman (`/borrow`)
- Form dengan gradient indigo background
- Auto-fill nama & email dari user login
- Validasi tanggal

### Halaman Peminjaman Saya (`/my-loans`)
- Card dengan statistik (Total, Pending, Approved, Rejected)
- Filter buttons
- List peminjaman dengan badge status
- Catatan admin ditampilkan

### Halaman Verifikasi Admin (`/admin/verifikasi`)
- Sidebar navigation
- Stats cards (4 cards)
- Filter status
- Table dengan action buttons
- Modal untuk confirm approve/reject

## Security Considerations

1. **User ID Validation**: Pastikan user hanya bisa melihat peminjaman mereka sendiri
2. **Admin Authentication**: Hanya admin yang bisa approve/reject
3. **SQL Injection Prevention**: Menggunakan prepared statements
4. **XSS Prevention**: Input sanitization

## Troubleshooting

### Peminjaman tidak muncul di `/my-loans`
- Pastikan user sudah login
- Check user_id tersimpan di localStorage
- Check API endpoint return data yang benar

### Admin tidak bisa approve
- Pastikan role = 'admin'
- Check database connection
- Check API endpoint update-status-peminjaman

### Status tidak update
- Refresh halaman
- Check browser console untuk error
- Check network tab untuk API response

---

**Dibuat**: 2024
**Update Terakhir**: 2024
**Developer**: Tim Perpustakaan Digital
