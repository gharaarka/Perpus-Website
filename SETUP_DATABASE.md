# 📚 Setup Database Perpustakaan

## ✅ Yang Sudah Dibuat

### 1. **File Database JavaScript** (`lib/database.js`)
- ✅ Koneksi MySQL dengan pooling
- ✅ Fungsi CRUD lengkap untuk semua tabel
- ✅ Support untuk Stored Procedures
- ✅ Support untuk Views

### 2. **API Routes** (Satu File Saja!)
- ✅ `/api?action=get-kategori` - Ambil semua kategori
- ✅ `/api?action=test-db` - Test koneksi database
- ✅ `/api?action=add-kategori` - Tambah kategori baru (POST)

### 3. **Fitur Upload Cover Buku**
- ✅ Upload gambar dengan preview
- ✅ Validasi file (max 5MB)
- ✅ Simpan sebagai base64
- ✅ Tampil di tabel dengan thumbnail

### 4. **Dropdown Kategori dari Database**
- ✅ Ambil kategori dari MySQL
- ✅ Dropdown select di form tambah/edit buku
- ✅ Auto-update saat ada kategori baru

---

## 🚀 Cara Setup

### Step 1: Install MySQL
Pastikan MySQL sudah terinstall. Jika menggunakan XAMPP:
1. Buka XAMPP Control Panel
2. Start **Apache** dan **MySQL**

### Step 2: Buat Database
Jalankan SQL script yang sudah Anda berikan di phpMyAdmin atau MySQL client:

```sql
-- Buat database
CREATE DATABASE perpustakaan_db;

-- Gunakan database
USE perpustakaan_db;

-- Jalankan semua CREATE TABLE dan INSERT statements...
```

### Step 3: Konfigurasi Environment Variables
Edit file `.env.local` di root project:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=          # Isi jika ada password
DB_NAME=perpustakaan_db
DB_PORT=3306

# Next.js Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Step 4: Install Dependencies
```bash
npm install
```

### Step 5: Jalankan Development Server
```bash
npm run dev
```

### Step 6: Test Koneksi Database
Buka browser dan akses:
```
http://localhost:3000/api?action=test-db
```

Jika berhasil, akan muncul:
```json
{
  "success": true,
  "message": "✅ Database connected successfully!"
}
```

### Step 7: Test API Kategori
```
http://localhost:3000/api?action=get-kategori
```

Jika berhasil, akan muncul:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nama_kategori": "Fiksi",
      "deskripsi": "Novel, cerita pendek, dan karya fiksi lainnya"
    },
    ...
  ]
}
```

---

## 🎯 Cara Menggunakan Fitur Dropdown Kategori

### Di Halaman Admin Dashboard:

1. **Tambah Buku Baru:**
   - Klik tombol "Tambah Buku" 
   - Pada field **Kategori**, akan muncul dropdown berisi kategori dari database:
     - Fiksi
     - Non Fiksi
     - Teknologi
     - Sejarah
     - Sains
     - Biografi
     - Romansa
     - Novel Remaja
   - Pilih kategori yang sesuai
   - Isi form lainnya dan klik "Tambah Buku"

2. **Edit Buku:**
   - Klik tombol Edit (icon pensil kuning)
   - Kategori yang sudah dipilih sebelumnya akan ter-select otomatis
   - Anda bisa mengubah ke kategori lain dari dropdown
   - Klik "Simpan Perubahan"

### Kelebihan Dropdown Kategori:
- ✅ **Konsisten** - Kategori tidak typo karena dipilih dari list
- ✅ **Data dari Database** - Otomatis sinkron dengan tabel `kategori`
- ✅ **User Friendly** - Tidak perlu mengetik manual
- ✅ **Auto Update** - Jika admin menambah kategori baru di database, langsung muncul di dropdown

---

## 🔧 Troubleshooting

### Error: "Database connection failed"
**Solusi:**
1. Pastikan MySQL service berjalan
2. Cek kredensial di `.env.local` sudah benar
3. Pastikan database `perpustakaan_db` sudah dibuat
4. Cek port MySQL (default: 3306)

### Error: "Kategori tidak muncul di dropdown"
**Solusi:**
1. Pastikan tabel `kategori` sudah ada dan terisi data
2. Cek API di browser: `http://localhost:3000/api?action=get-kategori`
3. Lihat console browser untuk error message

### Error: "mysql2 module not found"
**Solusi:**
```bash
npm install mysql2
```

---

## 📝 Struktur File

```
perpustakaan/
├── lib/
│   └── database.js          # Konfigurasi & fungsi database
├── app/
│   ├── api/
│   │   └── route.js         # API handler SEMUA endpoint (satu file!)
│   └── admin-dashboard/
│       └── page.jsx         # Dashboard dengan dropdown kategori
├── .env.local               # Konfigurasi database
└── .env.local.example       # Template konfigurasi
```

---

## 🎨 Fitur Lengkap yang Sudah Dibuat

### 1. **Upload Cover Buku**
- Upload & preview gambar
- Validasi format & ukuran
- Simpan ke localStorage
- Tampil di tabel

### 2. **Dropdown Kategori**
- Ambil data dari MySQL
- Auto-populate dropdown
- Validasi kategori wajib diisi

### 3. **CRUD Buku**
- Tambah buku baru
- Edit buku existing
- Hapus buku
- Filter & search

### 4. **Database Integration**
- Connection pooling
- Stored procedures support
- Views support
- Activity logging

---

## 📞 Jika Masih Ada Error

Jika masih ada error, silakan:
1. Cek log di terminal Next.js
2. Cek console browser (F12)
3. Test koneksi manual ke MySQL
4. Pastikan semua table sudah dibuat dengan benar

Semoga membantu! 🚀
