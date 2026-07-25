# 🧪 Cara Testing Fitur Approval Peminjaman

## Prerequisites
1. Database MySQL sudah running
2. Table `peminjaman` sudah dibuat (gunakan `CREATE_TABLE_PEMINJAMAN.sql`)
3. Table `users` sudah ada dengan data admin dan siswa
4. Development server running (`npm run dev`)

## Step-by-Step Testing

### 1️⃣ Setup Data Test

#### Buat User Test (jika belum ada)

**Admin Test:**
- Email: `admin@perpus.com`
- Password: `admin123`
- Role: `admin`

**Siswa Test:**
- Email: `siswa@perpus.com`
- Password: `siswa123`
- Role: `siswa`
- Nama: `Ahmad Siswa`
- Kelas: `12 IPA 1`

#### SQL Query untuk Insert User Test:
```sql
-- Insert Admin
INSERT INTO users (username, password, nama, email, role, status) 
VALUES ('admin', '$2a$10$YourHashedPassword', 'Admin Perpustakaan', 'admin@perpus.com', 'admin', 'aktif');

-- Insert Siswa
INSERT INTO users (username, password, nama, email, kelas, role, status) 
VALUES ('siswa', '$2a$10$YourHashedPassword', 'Ahmad Siswa', 'siswa@perpus.com', '12 IPA 1', 'siswa', 'aktif');
```

### 2️⃣ Test Flow Siswa

#### A. Login sebagai Siswa
1. Buka browser → `http://localhost:3000`
2. Klik "Login" atau langsung ke `/register` jika belum punya akun
3. Login dengan email: `siswa@perpus.com` dan password: `siswa123`
4. Seharusnya redirect ke dashboard siswa

#### B. Mengajukan Peminjaman
1. Dari dashboard siswa, klik tombol "**Peminjaman Saya**" atau langsung ke `/borrow`
2. Akan melihat form dengan field:
   - ✅ Judul Buku (isi: "Harry Potter")
   - ✅ Nama Peminjam (auto-fill dari user login)
   - ✅ Email Peminjam (auto-fill dari user login)
   - ✅ Tanggal Pinjam (pilih hari ini)
   - ✅ Tanggal Kembali (pilih 7 hari dari sekarang)
3. Klik tombol "**Pinjam Buku**"
4. Akan muncul alert: "Pengajuan peminjaman berhasil dikirim!"
5. Otomatis redirect ke `/my-loans`

#### C. Melihat Status Peminjaman
1. Di halaman `/my-loans`, akan melihat:
   - Stats cards menunjukkan:
     - Total Peminjaman: 1
     - Menunggu: 1
     - Disetujui: 0
     - Ditolak: 0
   - Card peminjaman dengan badge kuning "**Menunggu Persetujuan**"
   - Info buku yang dipinjam
   - Tanggal pinjam dan kembali

2. **Expected Result:**
   - ✅ Status = "Pending" (badge kuning)
   - ✅ Tidak ada catatan admin
   - ✅ Data sesuai yang diinput

### 3️⃣ Test Flow Admin

#### A. Login sebagai Admin
1. Logout dari akun siswa (atau buka incognito window)
2. Login dengan email: `admin@perpus.com` dan password: `admin123`
3. Seharusnya redirect ke `/admin-dashboard`

#### B. Membuka Halaman Verifikasi
1. Dari dashboard admin, klik menu "**Pengajuan Verifikasi**" atau langsung ke `/admin/verifikasi`
2. Akan melihat:
   - Stats cards:
     - Total Pengajuan: 1
     - Pending: 1
     - Disetujui: 0
     - Ditolak: 0
   - Filter buttons (Semua, Pending, Disetujui, Ditolak)
   - Table dengan pengajuan dari siswa
   - Tombol "**Setujui**" dan "**Tolak**" berwarna hijau dan merah

#### C. Menyetujui Pengajuan
1. Pada row peminjaman "Harry Potter", klik tombol "**Setujui**" (hijau)
2. Modal akan muncul dengan:
   - Judul Buku: Harry Potter
   - Peminjam: Ahmad Siswa
   - Textarea untuk catatan (opsional)
3. Isi catatan: "Buku tersedia, silakan ambil di perpustakaan"
4. Klik tombol "**Setujui**"
5. Alert muncul: "Pengajuan berhasil disetujui!"
6. Modal tertutup
7. Table otomatis refresh
8. Badge berubah menjadi hijau "**Disetujui**"
9. Stats card update:
   - Pending: 0
   - Disetujui: 1

#### D. Menolak Pengajuan (Test Alternatif)
1. Submit pengajuan baru dari akun siswa
2. Di halaman admin verifikasi, klik "**Tolak**" (merah)
3. Modal muncul
4. Isi catatan: "Buku sedang dipinjam siswa lain"
5. Klik tombol "**Tolak**"
6. Alert: "Pengajuan berhasil ditolak!"
7. Badge berubah merah "**Ditolak**"
8. Stats update

### 4️⃣ Test Siswa Melihat Update Status

#### A. Status Disetujui
1. Kembali ke browser siswa (atau login lagi)
2. Buka `/my-loans`
3. Refresh halaman (F5)
4. **Expected Result:**
   - ✅ Badge berubah hijau "**Disetujui**"
   - ✅ Catatan admin muncul dalam box biru
   - ✅ Stats card update (Disetujui: 1, Menunggu: 0)

#### B. Status Ditolak
1. Untuk pengajuan yang ditolak:
   - ✅ Badge merah "**Ditolak**"
   - ✅ Catatan admin muncul
   - ✅ Tidak ada action button

### 5️⃣ Test Filter

#### A. Filter di Halaman Admin
1. Buka `/admin/verifikasi`
2. Klik filter "**Pending**"
   - ✅ Hanya tampilkan peminjaman pending
3. Klik filter "**Disetujui**"
   - ✅ Hanya tampilkan peminjaman approved
4. Klik filter "**Ditolak**"
   - ✅ Hanya tampilkan peminjaman rejected
5. Klik filter "**Semua**"
   - ✅ Tampilkan semua peminjaman

#### B. Filter di Halaman Siswa
1. Buka `/my-loans` (sebagai siswa)
2. Test filter yang sama
3. **Expected:** Siswa hanya melihat peminjaman mereka sendiri

### 6️⃣ Test Edge Cases

#### A. Form Validation
1. Buka `/borrow`
2. **Test 1:** Submit form kosong
   - ✅ Alert: "Harap isi semua field!"
3. **Test 2:** Tanggal kembali lebih awal dari tanggal pinjam
   - ✅ Alert: "Tanggal kembali harus setelah tanggal pinjam!"
4. **Test 3:** User belum login
   - ✅ Data nama & email kosong
   - ✅ user_id = null

#### B. Authorization
1. **Test:** Akses `/admin/verifikasi` sebagai siswa
   - Tidak ada middleware, tapi siswa tidak seharusnya bisa akses
   - (Future: tambahkan middleware)
2. **Test:** Akses `/my-loans` tanpa login
   - ✅ Alert: "Silakan login terlebih dahulu"
   - ✅ Redirect ke `/`

#### C. Empty State
1. **Test:** User baru tanpa peminjaman
   - Buka `/my-loans`
   - ✅ Tampilkan empty state dengan icon buku
   - ✅ Tombol "Jelajahi Buku"
2. **Test:** Admin filter status yang tidak ada data
   - ✅ Tampilkan "Tidak ada pengajuan"

### 7️⃣ Test Multiple Pengajuan

1. Submit 5 pengajuan berbeda dari siswa
2. Check `/my-loans`:
   - ✅ Semua 5 muncul
   - ✅ Stats correct
3. Approve 2, Reject 2, biarkan 1 pending
4. Check stats:
   - ✅ Total: 5
   - ✅ Pending: 1
   - ✅ Approved: 2
   - ✅ Rejected: 2
5. Test filter untuk setiap status

### 8️⃣ Test Database Integration

#### Check Database Setelah Testing
```sql
-- Lihat semua peminjaman
SELECT * FROM peminjaman ORDER BY created_at DESC;

-- Count by status
SELECT status, COUNT(*) as total 
FROM peminjaman 
GROUP BY status;

-- Lihat peminjaman dengan catatan admin
SELECT judul_buku, nama_peminjam, status, catatan_admin 
FROM peminjaman 
WHERE catatan_admin IS NOT NULL;
```

**Expected Result:**
- ✅ Data tersimpan dengan benar
- ✅ Status ter-update
- ✅ Catatan admin tersimpan
- ✅ Timestamp created_at dan updated_at benar

### 9️⃣ Test Responsiveness

1. **Desktop View:**
   - ✅ Layout 3 kolom untuk buttons
   - ✅ Table lebar penuh
   - ✅ Modal center screen

2. **Mobile View:**
   - ✅ Stats cards stack vertical
   - ✅ Filter buttons wrap
   - ✅ Table horizontal scroll
   - ✅ Sidebar collapsible

3. **Test di berbagai ukuran:**
   - Desktop (1920x1080)
   - Tablet (768x1024)
   - Mobile (375x667)

### 🔟 Performance Testing

1. **Load Test:**
   - Insert 100 peminjaman dummy
   - Buka `/admin/verifikasi`
   - ✅ Load time < 2 detik
   - ✅ Pagination (future improvement)

2. **API Response Time:**
   - Check Network tab di DevTools
   - ✅ GET peminjaman < 500ms
   - ✅ POST update status < 300ms

## ✅ Checklist Lengkap

### Siswa Flow:
- [ ] Login berhasil
- [ ] Form peminjaman auto-fill data
- [ ] Submit peminjaman berhasil
- [ ] Redirect ke /my-loans
- [ ] Status pending muncul
- [ ] Stats card benar
- [ ] Filter berfungsi
- [ ] Status update setelah admin approve
- [ ] Catatan admin muncul
- [ ] Empty state muncul jika tidak ada data

### Admin Flow:
- [ ] Login berhasil
- [ ] Buka halaman verifikasi
- [ ] Stats card benar
- [ ] Table menampilkan pengajuan
- [ ] Tombol Setujui berfungsi
- [ ] Tombol Tolak berfungsi
- [ ] Modal muncul
- [ ] Input catatan berfungsi
- [ ] Update status berhasil
- [ ] Table refresh otomatis
- [ ] Filter berfungsi

### UI/UX:
- [ ] Loading state muncul
- [ ] Empty state muncul
- [ ] Badge status warna benar
- [ ] Icon sesuai status
- [ ] Hover effects smooth
- [ ] Transitions smooth
- [ ] Responsive di semua device

### Database:
- [ ] Data tersimpan benar
- [ ] Status update benar
- [ ] Catatan admin tersimpan
- [ ] Foreign key user_id benar
- [ ] Timestamps benar

## 🐛 Common Issues & Solutions

### Issue 1: Peminjaman tidak muncul di /my-loans
**Solution:**
- Check localStorage untuk user data
- Check user_id di console.log
- Check API response di Network tab

### Issue 2: Admin tidak bisa update status
**Solution:**
- Check role di localStorage
- Check API endpoint di Network tab
- Check database connection

### Issue 3: Badge status tidak berubah warna
**Solution:**
- Hard refresh (Ctrl+F5)
- Check CSS classes di DevTools
- Check getStatusBadge function

### Issue 4: Form validation tidak jalan
**Solution:**
- Check browser console untuk error
- Check handleSubmit function
- Ensure all validations in place

---

**Happy Testing! 🎉**

Jika menemukan bug atau issue, silakan report ke tim development.
