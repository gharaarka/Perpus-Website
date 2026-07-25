# 🔧 Setup MySQL untuk Dropdown Kategori

## 🎯 Solusi Saat Ini

Dropdown kategori sekarang sudah berfungsi dengan **fallback data hardcoded**!

- ✅ Jika database **tersambung**, data diambil dari MySQL
- ✅ Jika database **tidak tersambung**, menggunakan data hardcoded
- ✅ Dropdown akan selalu menampilkan 8 kategori

**Kategori yang Tersedia:**
1. Fiksi
2. Non Fiksi
3. Teknologi
4. Sejarah
5. Sains
6. Biografi
7. Romansa
8. Novel Remaja

---

## 📝 Cara Setup Database MySQL (Opsional)

Jika Anda ingin dropdown mengambil data dari database:

### Step 1: Install MySQL

#### Opsi A - Pakai XAMPP (Recommended)
1. Download XAMPP dari https://www.apachefriends.org/
2. Install XAMPP
3. Buka XAMPP Control Panel
4. Klik **Start** pada **Apache** dan **MySQL**

#### Opsi B - Pakai MySQL Standalone
1. Download MySQL dari https://dev.mysql.com/downloads/
2. Install MySQL
3. Start MySQL service

---

### Step 2: Buat Database

1. **Buka phpMyAdmin:**
   - Jika pakai XAMPP: http://localhost/phpmyadmin
   - Username: `root`
   - Password: (kosongkan)

2. **Klik tab "SQL"**

3. **Copy-paste SQL berikut:**

```sql
-- Buat database
CREATE DATABASE IF NOT EXISTS perpustakaan_db;

-- Gunakan database
USE perpustakaan_db;

-- Buat tabel kategori
CREATE TABLE IF NOT EXISTS kategori (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_kategori VARCHAR(50) NOT NULL UNIQUE,
    deskripsi TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert data kategori
INSERT INTO kategori (nama_kategori, deskripsi) VALUES
('Fiksi', 'Novel, cerita pendek, dan karya fiksi lainnya'),
('Non Fiksi', 'Buku berdasarkan fakta dan pengetahuan umum'),
('Teknologi', 'Buku tentang teknologi, pemrograman, dan IT'),
('Sejarah', 'Buku tentang peristiwa sejarah dan tokoh bersejarah'),
('Sains', 'Buku sains, penelitian, dan pengetahuan alam'),
('Biografi', 'Kisah hidup tokoh terkenal dan inspiratif'),
('Romansa', 'Novel roman dan cerita cinta'),
('Novel Remaja', 'Novel untuk pembaca remaja');
```

4. **Klik "Go"**

---

### Step 3: Konfigurasi `.env.local`

Edit file `.env.local` di root project:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=perpustakaan_db
DB_PORT=3306

# Next.js Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000
```

**Catatan:**
- `DB_PASSWORD` kosong jika menggunakan XAMPP default
- Jika pakai password, isi sesuai password MySQL Anda
- `DB_PORT` default MySQL adalah `3306`

---

### Step 4: Test Koneksi Database

1. **Restart Next.js Server:**
   ```bash
   # Tekan Ctrl+C di terminal
   npm run dev
   ```

2. **Test API di Browser:**
   ```
   http://localhost:3000/api?action=test-db
   ```

   **Hasil jika berhasil:**
   ```json
   {
     "success": true,
     "message": "✅ Database connected successfully!"
   }
   ```

3. **Test API Kategori:**
   ```
   http://localhost:3000/api?action=get-kategori
   ```

   **Hasil jika berhasil:**
   ```json
   {
     "success": true,
     "data": [
       {
         "id": 1,
         "nama_kategori": "Fiksi",
         "deskripsi": "Novel, cerita pendek, dan karya fiksi lainnya",
         "created_at": "2024-12-09T10:00:00.000Z",
         "updated_at": "2024-12-09T10:00:00.000Z"
       },
       ...
     ]
   }
   ```

---

## 🐛 Troubleshooting

### Problem 1: "MySQL service tidak running"

**Solusi:**
```bash
# Jika pakai XAMPP:
1. Buka XAMPP Control Panel
2. Klik Start pada MySQL
3. Tunggu sampai warna jadi hijau

# Jika pakai MySQL standalone di Windows:
1. Buka Services (tekan Win+R, ketik services.msc)
2. Cari "MySQL"
3. Klik kanan > Start
```

### Problem 2: "Access denied for user 'root'@'localhost'"

**Penyebab:** Password salah

**Solusi:**
1. Cek password MySQL Anda
2. Update `.env.local`:
   ```env
   DB_PASSWORD=password_anda_disini
   ```
3. Restart Next.js

### Problem 3: "Database 'perpustakaan_db' tidak ada"

**Solusi:**
1. Buka phpMyAdmin
2. Jalankan SQL:
   ```sql
   CREATE DATABASE perpustakaan_db;
   ```

### Problem 4: "Table 'kategori' doesn't exist"

**Solusi:**
1. Buka phpMyAdmin
2. Pilih database `perpustakaan_db`
3. Jalankan SQL untuk CREATE TABLE dan INSERT data (lihat Step 2)

### Problem 5: "Dropdown masih 'Memuat kategori...'"

**Penyebab:** 
- API error atau data belum ter-load
- Seharusnya sudah fix dengan fallback hardcoded

**Solusi:**
1. Refresh browser (Ctrl+F5)
2. Cek Console browser (F12) untuk error
3. Test API langsung di browser

---

## ✅ Verifikasi Setup Berhasil

Checklist ini untuk memastikan semua berfungsi:

### Tanpa Database (Hardcoded - Default)
- [x] Buka `/admin-dashboard`
- [x] Klik "Tambah Buku"
- [x] Dropdown kategori menampilkan 8 kategori
- [x] Bisa pilih kategori
- [x] Buku bisa ditambahkan dengan kategori

### Dengan Database (Optimal)
- [ ] MySQL service running
- [ ] Database `perpustakaan_db` sudah dibuat
- [ ] Tabel `kategori` terisi 8 data
- [ ] Test `/api?action=test-db` return success
- [ ] Test `/api?action=get-kategori` return 8 kategori
- [ ] Console browser tidak ada error
- [ ] Dropdown kategori menampilkan 8 kategori dari database

---

## 🎨 Cara Kerja Dropdown

### Flow Diagram:

```
User buka modal Tambah Buku
    ↓
Fetch /api?action=get-kategori
    ↓
┌─────────────────────────┐
│ Database Tersambung?    │
└─────────────────────────┘
    ↓           ↓
   YES         NO
    ↓           ↓
Ambil dari     Gunakan
 Database      Hardcoded
    ↓           ↓
    └───────┬───┘
            ↓
    Tampilkan di Dropdown
    (8 kategori tersedia)
```

### Keuntungan Fallback:

✅ **User Experience Tetap Baik**
- Dropdown selalu berfungsi
- Tidak perlu setup database dulu
- Bisa langsung pakai aplikasi

✅ **Flexible**
- Bisa setup database kapan saja
- Otomatis switch ke database jika tersedia
- Tidak ada downtime

✅ **Developer Friendly**
- Mudah development tanpa database
- Testing lebih cepat
- Deploy lebih simple

---

## 📊 Perbandingan Mode

| Aspek | Hardcoded | Database |
|-------|-----------|----------|
| Setup | ✅ Langsung jalan | ⚙️ Perlu setup MySQL |
| Kategori | 🔒 Fixed 8 kategori | ➕ Bisa tambah/edit |
| Performance | ⚡ Super cepat | 🚀 Cepat |
| Maintenance | 📝 Edit code | 💾 Edit data saja |
| Best for | Development | Production |

---

## 🚀 Rekomendasi

### Untuk Development/Testing:
✅ **Gunakan Hardcoded (default sekarang)**
- Tidak perlu setup database
- Langsung bisa test fitur
- Cukup untuk demo

### Untuk Production:
✅ **Gunakan Database**
- Admin bisa tambah kategori baru tanpa coding
- Data tersimpan permanen
- Lebih professional

---

## 📝 Catatan Penting

1. **Dropdown sudah berfungsi sekarang** dengan atau tanpa database
2. Setup database **opsional** - hanya jika Anda ingin data dinamis
3. Jika database tersambung, otomatis pakai data dari MySQL
4. Jika database tidak tersambung, pakai data hardcoded
5. Tidak ada error atau "loading" stuck lagi

---

## 🎯 Next Steps

### Jika Ingin Pakai Database:
1. ✅ Install XAMPP/MySQL
2. ✅ Jalankan SQL script
3. ✅ Konfigurasi `.env.local`
4. ✅ Restart Next.js
5. ✅ Test koneksi

### Jika Tidak Pakai Database:
✅ **Sudah selesai!** Dropdown sudah berfungsi dengan hardcoded data.

---

**Dibuat oleh:** Rovo Dev  
**Tanggal:** 9 Desember 2025  
**Status:** ✅ Dropdown Kategori Sudah Berfungsi!
