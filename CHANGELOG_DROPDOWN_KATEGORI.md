# 📋 Changelog: Dropdown Kategori & Upload Cover

## 🎉 Fitur Baru yang Ditambahkan

### ✨ 1. Dropdown Kategori dari Database MySQL

**Sebelumnya:**
- Input kategori manual dengan ketik teks
- Rawan typo dan inkonsistensi
- Tidak tersinkronisasi dengan database

**Sekarang:**
- ✅ Dropdown select dengan pilihan kategori dari database
- ✅ Data real-time dari tabel `kategori` di MySQL
- ✅ Validasi kategori wajib dipilih
- ✅ Konsisten dan user-friendly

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

### 📸 2. Upload Cover Buku

**Fitur:**
- ✅ Upload gambar cover buku (PNG, JPG, JPEG)
- ✅ Preview real-time sebelum disimpan
- ✅ Validasi ukuran max 5MB
- ✅ Tombol hapus cover
- ✅ Tampil di tabel dengan thumbnail cantik

**UI Features:**
- Preview area dengan hover effect
- Drag & drop style upload button
- Placeholder icon jika tidak ada cover
- Responsive design

---

## 📁 File yang Dibuat/Diubah

### File Baru:
1. **`lib/database.js`** - Koneksi MySQL & fungsi CRUD
2. **`app/api/route.js`** - API handler SEMUA endpoint (satu file saja!)
3. **`.env.local`** - Konfigurasi database
4. **`.env.local.example`** - Template konfigurasi
5. **`SETUP_DATABASE.md`** - Dokumentasi setup lengkap

### File yang Diubah:
1. **`app/admin-dashboard/page.jsx`** - Tambah fitur upload & dropdown

---

## 🔄 Perubahan di `admin-dashboard/page.jsx`

### Import Baru:
```javascript
import { Upload, ImageIcon } from "lucide-react";
```

### State Baru:
```javascript
const [coverPreview, setCoverPreview] = useState("");
const [kategoriBuku, setKategoriBuku] = useState([]);
```

### Fungsi Baru:
```javascript
// Load kategori dari database
useEffect(() => {
  async function fetchKategori() {
    const response = await fetch('/api/kategori');
    const result = await response.json();
    if (result.success) {
      setKategoriBuku(result.data);
    }
  }
  fetchKategori();
}, []);

// Handle upload cover
function handleCoverChange(e) { ... }

// Handle hapus cover
function handleRemoveCover() { ... }
```

### UI Changes:

**1. Tabel - Tambah Kolom Cover:**
```jsx
<th>Cover</th>
...
<td>
  {b.cover ? (
    <img src={b.cover} className="w-12 h-16 object-cover rounded" />
  ) : (
    <div className="w-12 h-16 bg-slate-100 rounded">
      <ImageIcon className="w-6 h-6 text-slate-400" />
    </div>
  )}
</td>
```

**2. Modal Form - Upload Cover:**
```jsx
<div>
  <label>Cover Buku</label>
  <div className="flex gap-4">
    {/* Preview Area */}
    <div className="w-32 h-44">
      {coverPreview ? (
        <img src={coverPreview} />
      ) : (
        <div>No Cover</div>
      )}
    </div>
    
    {/* Upload Button */}
    <label className="cursor-pointer">
      <div className="border-dashed border-blue-300">
        <Upload />
        <p>Upload Cover Buku</p>
      </div>
      <input type="file" accept="image/*" onChange={handleCoverChange} />
    </label>
  </div>
</div>
```

**3. Modal Form - Dropdown Kategori:**
```jsx
<div>
  <label>Kategori *</label>
  <select
    value={form.category}
    onChange={(e) => setForm((s) => ({ ...s, category: e.target.value }))}
    required
  >
    <option value="">-- Pilih Kategori --</option>
    {kategoriBuku.map((kat) => (
      <option key={kat.id} value={kat.nama_kategori}>
        {kat.nama_kategori}
      </option>
    ))}
  </select>
  <p className="text-xs text-slate-500">
    {kategoriBuku.length} kategori tersedia
  </p>
</div>
```

---

## 🎯 Cara Penggunaan

### Tambah Buku dengan Cover & Kategori:

1. **Klik "Tambah Buku"** di dashboard
2. **Upload Cover:**
   - Klik area "Upload Cover Buku"
   - Pilih file gambar (max 5MB)
   - Preview akan muncul otomatis
3. **Pilih Kategori:**
   - Klik dropdown "Kategori"
   - Pilih salah satu kategori dari list
4. **Isi Data Lainnya:**
   - Judul Buku (wajib)
   - Penulis (wajib)
   - Tahun Terbit
   - Stok
5. **Klik "Tambah Buku"**

### Edit Buku:

1. **Klik tombol Edit** (icon pensil kuning) pada buku
2. **Cover saat ini akan ditampilkan**
3. **Kategori saat ini akan ter-select**
4. **Ubah data yang diperlukan**
5. **Klik "Simpan Perubahan"**

---

## 🔌 API Endpoints (Satu File Saja!)

Semua API endpoint menggunakan **satu file**: `app/api/route.js`

### GET `/api?action=get-kategori`
Ambil semua kategori dari database

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nama_kategori": "Fiksi",
      "deskripsi": "Novel, cerita pendek, dan karya fiksi lainnya",
      "created_at": "2024-01-01T00:00:00.000Z"
    },
    ...
  ]
}
```

### GET `/api?action=test-db`
Test koneksi database

**Response:**
```json
{
  "success": true,
  "message": "✅ Database connected successfully!"
}
```

### POST `/api?action=add-kategori`
Tambah kategori baru

**Request Body:**
```json
{
  "nama_kategori": "Komik",
  "deskripsi": "Buku komik dan manga"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Kategori berhasil ditambahkan!"
}
```

---

## ⚙️ Konfigurasi Database

File: `.env.local`
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=perpustakaan_db
DB_PORT=3306
```

---

## 📊 Database Schema (Relevan)

### Tabel `kategori`:
```sql
CREATE TABLE kategori (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_kategori VARCHAR(50) NOT NULL UNIQUE,
    deskripsi TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Tabel `books` (dengan field cover):
```sql
CREATE TABLE books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(200) NOT NULL,
    pengarang VARCHAR(100) NOT NULL,
    kategori_id INT,
    cover_buku VARCHAR(255),  -- Untuk menyimpan path/base64 cover
    ...
    FOREIGN KEY (kategori_id) REFERENCES kategori(id)
);
```

---

## 🎨 Teknologi yang Digunakan

- **Frontend:** Next.js 16, React, Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** MySQL 
- **ORM/Query:** mysql2 (Promise-based)
- **Icons:** Lucide React
- **Storage (temporary):** localStorage (untuk demo), database (untuk production)

---

## 📈 Improvement Selanjutnya (Opsional)

1. **Upload ke Server:**
   - Simpan gambar ke folder `public/uploads/covers/`
   - Gunakan API route untuk handle file upload
   - Simpan path file ke database bukan base64

2. **Image Optimization:**
   - Compress gambar sebelum save
   - Generate thumbnail otomatis
   - Lazy loading untuk performa

3. **Manajemen Kategori:**
   - Halaman admin untuk CRUD kategori
   - Tambah/edit/hapus kategori dari UI
   - Validasi kategori tidak boleh duplikat

4. **Validasi Form yang Lebih Baik:**
   - React Hook Form untuk validasi
   - Error message yang lebih detail
   - Loading state saat submit

---

## ✅ Testing Checklist

- [ ] MySQL service running
- [ ] Database `perpustakaan_db` sudah dibuat
- [ ] Tabel `kategori` terisi data
- [ ] File `.env.local` sudah dikonfigurasi
- [ ] `npm install` sudah dijalankan
- [ ] `npm run dev` berjalan tanpa error
- [ ] Test API `/api/test-db` return success
- [ ] Test API `/api/kategori` return data kategori
- [ ] Dropdown kategori muncul di form
- [ ] Upload cover berfungsi
- [ ] Preview cover tampil
- [ ] Cover tersimpan saat submit
- [ ] Cover tampil di tabel

---

## 🐛 Known Issues & Solutions

### Issue 1: "kategoriBuku.map is not a function"
**Solusi:** Pastikan API `/api/kategori` return array, bukan object

### Issue 2: "Cover tidak tersimpan"
**Solusi:** Pastikan fungsi `addBook()` dan `updateBook()` sudah include parameter `cover`

### Issue 3: "Dropdown kosong"
**Solusi:** 
1. Cek koneksi database
2. Pastikan tabel `kategori` ada data
3. Lihat Network tab di DevTools untuk error API

---

**Dibuat oleh:** Rovo Dev  
**Tanggal:** 9 Desember 2025  
**Versi:** 1.0.0
