# 🚀 Quick Start - Sistem Approval Peminjaman

## 📌 Akses Cepat

### Untuk Siswa:
- **Form Peminjaman**: `/borrow`
- **Status Peminjaman**: `/my-loans`
- **Dashboard**: `/dashboard-siswa`

### Untuk Admin:
- **Verifikasi Peminjaman**: `/admin/verifikasi`
- **Dashboard Admin**: `/admin-dashboard`

## 🎯 Quick Testing (5 Menit)

### 1. Login Siswa & Ajukan Peminjaman
```
1. Buka: http://localhost:3000
2. Login sebagai siswa (atau register)
3. Klik "Peminjaman Saya"
4. Klik "Ajukan Peminjaman Baru"
5. Isi form:
   - Judul: "Harry Potter"
   - Tanggal Pinjam: Hari ini
   - Tanggal Kembali: +7 hari
6. Submit
7. ✅ Lihat status "Pending" di /my-loans
```

### 2. Login Admin & Approve
```
1. Logout / Buka incognito
2. Login sebagai admin
3. Buka: /admin/verifikasi
4. Klik "Setujui" pada pengajuan Harry Potter
5. Tambah catatan: "Buku tersedia"
6. Submit
7. ✅ Status berubah "Disetujui"
```

### 3. Siswa Lihat Update
```
1. Kembali ke browser siswa
2. Refresh /my-loans
3. ✅ Status hijau "Disetujui"
4. ✅ Catatan admin muncul
```

## 🔑 Default Test Accounts

### Admin:
- Email: `admin@perpus.com`
- Password: `admin123`

### Siswa:
- Email: `siswa@perpus.com`
- Password: `siswa123`

## 💡 Key Features

| Fitur | Lokasi | Keterangan |
|-------|--------|------------|
| Ajukan Peminjaman | `/borrow` | Form dengan auto-fill |
| Lihat Status | `/my-loans` | Filter, stats, catatan |
| Verifikasi Admin | `/admin/verifikasi` | Approve/Reject + catatan |
| Stats Dashboard | Both pages | Real-time statistics |
| Filter Status | Both pages | All, Pending, Approved, Rejected |

## 📊 Status Badge

| Status | Tampilan | Aksi Siswa | Aksi Admin |
|--------|----------|------------|------------|
| 🟡 Pending | Menunggu Persetujuan | Tunggu | Approve/Reject |
| 🟢 Approved | Disetujui | Ambil buku | - |
| 🔴 Rejected | Ditolak | Ajukan ulang | - |
| 🔵 Returned | Selesai | - | - |

## 🛠️ Troubleshooting

### Tidak bisa submit peminjaman?
```
✓ Check user sudah login (data di localStorage)
✓ Check semua field terisi
✓ Check tanggal kembali > tanggal pinjam
✓ Check MySQL running
```

### Peminjaman tidak muncul?
```
✓ Refresh halaman (F5)
✓ Check user_id di localStorage
✓ Check browser console untuk error
✓ Check Network tab untuk API response
```

### Admin tidak bisa approve?
```
✓ Check role = 'admin' di localStorage
✓ Check database connection
✓ Check peminjaman status = 'pending'
```

## 📂 File Penting

| File | Fungsi |
|------|--------|
| `app/borrow/page.jsx` | Form peminjaman |
| `app/my-loans/page.jsx` | Status siswa |
| `app/admin/verifikasi/page.jsx` | Verifikasi admin |
| `app/api/route.js` | API endpoints |
| `lib/database.js` | Database queries |
| `CREATE_TABLE_PEMINJAMAN.sql` | Database schema |

## 🎨 Design Guidelines

### Colors:
- Primary: Indigo (#4F46E5) → Purple (#9333EA)
- Success: Green (#22C55E)
- Warning: Yellow (#EAB308)
- Danger: Red (#EF4444)
- Info: Blue (#3B82F6)

### Spacing:
- Cards: `p-6` (24px)
- Sections: `space-y-6` (24px gap)
- Container: `max-w-7xl mx-auto px-6`

### Typography:
- Heading: `text-2xl font-bold`
- Subheading: `text-lg font-semibold`
- Body: `text-sm text-gray-700`
- Badge: `text-xs font-semibold`

## 🔄 API Quick Reference

### Submit Peminjaman
```javascript
POST /api?action=submit-peminjaman
{
  "judul_buku": "string",
  "nama_peminjam": "string",
  "email_peminjam": "string",
  "user_id": number,
  "tanggal_pinjam": "YYYY-MM-DD",
  "tanggal_kembali": "YYYY-MM-DD"
}
```

### Get Peminjaman by User
```javascript
GET /api?action=get-peminjaman-by-user&user_id=123
```

### Update Status
```javascript
POST /api?action=update-status-peminjaman
{
  "id": number,
  "status": "approved" | "rejected",
  "catatan_admin": "string"
}
```

## 📱 Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 768px) {
  - 1 column
  - Stack vertical
  - Full width buttons
}

/* Tablet */
@media (min-width: 768px) and (max-width: 1024px) {
  - 2 columns
  - Sidebar collapsible
}

/* Desktop */
@media (min-width: 1024px) {
  - 3-4 columns
  - Full sidebar
  - Table view
}
```

## ✅ Ready Checklist

Sebelum deploy, pastikan:

- [ ] MySQL running dan table `peminjaman` sudah dibuat
- [ ] Table `users` ada dengan role 'siswa' dan 'admin'
- [ ] Environment variables set (DB_HOST, DB_USER, dll)
- [ ] npm install selesai
- [ ] npm run dev berjalan tanpa error
- [ ] Test login siswa berhasil
- [ ] Test login admin berhasil
- [ ] Test submit peminjaman berhasil
- [ ] Test approve/reject berhasil
- [ ] Test responsive di mobile

## 📚 Dokumentasi Lengkap

Untuk detail lebih lengkap, baca:
- 📖 `FITUR_APPROVAL_PEMINJAMAN.md` - Dokumentasi lengkap fitur
- 🧪 `CARA_TESTING_APPROVAL.md` - Panduan testing detail
- 📋 `SUMMARY_APPROVAL_SYSTEM.md` - Ringkasan sistem

---

**Need Help?** Check console log atau Network tab di DevTools

**Status**: ✅ PRODUCTION READY

**Last Update**: 2024
