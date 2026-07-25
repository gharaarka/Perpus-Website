# 📚 Cara Load 15 Buku ke Dashboard Admin

## 🎉 Data Buku Sudah Ditambahkan!

Data buku lengkap dari MySQL sudah dimasukkan ke dalam aplikasi:

### 📋 15 Buku yang Tersedia:

1. **It Ends With Us** - Colleen Hoover (Romansa) - Stok: 10
2. **The Thorn Birds** - Colleen McCullough (Romansa) - Stok: 8
3. **The Wedding Date** - Jasmine Guillory (Romansa) - Stok: 10
4. **Delta of Venus** - Anais Nin (Romansa) - Stok: 10
5. **Laskar Pelangi** - Andrea Hirata (Fiksi) - Stok: 5
6. **Bumi Manusia** - Pramoedya Ananta Toer (Fiksi) - Stok: 9
7. **Dasar-dasar Algoritma** - Rinaldi Munir (Teknologi) - Stok: 3
8. **Harry Potter and the Philosopher's Stone** - J.K. Rowling (Fiksi) - Stok: 8
9. **Sapiens: A Brief History of Humankind** - Yuval Noah Harari (Non Fiksi) - Stok: 8
10. **Atomic Habits** - James Clear (Non Fiksi) - Stok: 6
11. **Elon Musk: Tesla, SpaceX...** - Ashlee Vance (Biografi) - Stok: 8
12. **Dilan: Dia adalah Dilanku Tahun 1990** - Pidi Baiq (Novel Remaja) - Stok: 4
13. **A Brief History of Time** - Stephen Hawking (Sains) - Stok: 9
14. **Different** - Kadek Pingetania (Novel Remaja) - Stok: 7
15. **The Selection** - Kiera Cass (Novel Remaja) - Stok: 10

**Total Stok: 105 buku**

---

## 🚀 Cara Load Data ke Dashboard

### Metode 1: Tombol Reset Data (Recommended)

1. **Buka Admin Dashboard**
   ```
   http://localhost:3000/admin-dashboard
   ```

2. **Klik tombol "Reset Data"** di pojok kanan atas (tombol hijau)

3. **Konfirmasi** dengan klik OK

4. **Done!** 15 buku langsung muncul dengan cover!

---

### Metode 2: Manual Clear localStorage

Jika tombol Reset Data tidak muncul, lakukan manual:

1. **Buka Developer Tools** (F12)

2. **Buka tab Console**

3. **Jalankan command:**
   ```javascript
   localStorage.removeItem('perpus_books_v1');
   location.reload();
   ```

4. **Refresh halaman** (F5)

5. **Done!** 15 buku akan muncul otomatis

---

### Metode 3: Clear dari Application Tab

1. **Buka Developer Tools** (F12)

2. **Klik tab "Application"**

3. **Klik "Local Storage" > "http://localhost:3000"**

4. **Cari key** `perpus_books_v1`

5. **Klik kanan > Delete**

6. **Refresh halaman** (F5)

---

## ✅ Verifikasi Data Berhasil Dimuat

Setelah reset, Anda harus melihat:

### Di Dashboard:
- ✅ **Total Buku: 15**
- ✅ **Total Stok: 105**
- ✅ **Kategori: 6** (Romansa, Fiksi, Teknologi, Non Fiksi, Biografi, Novel Remaja, Sains)

### Di Tabel:
- ✅ 15 buku dengan **cover image**
- ✅ Nama buku dan author yang benar
- ✅ Kategori yang sesuai
- ✅ Stok yang bervariasi

### Distribusi Kategori:
- **Romansa:** 4 buku
- **Fiksi:** 3 buku
- **Novel Remaja:** 3 buku
- **Non Fiksi:** 2 buku
- **Teknologi:** 1 buku
- **Biografi:** 1 buku
- **Sains:** 1 buku

---

## 🎨 Fitur yang Sudah Include:

### ✅ Cover Buku
Semua buku sudah memiliki path gambar cover:
- `/images/it ends.png.jpg`
- `/images/the thorn.png.jpg`
- `/images/wedding.png.jpg`
- Dan seterusnya...

### ✅ Data Lengkap
Setiap buku memiliki:
- ID unik (B001 - B015)
- Judul
- Author
- Tahun terbit
- Stok
- Kategori
- Penerbit
- Deskripsi
- Cover image path

---

## 🔄 Cara Kerja Auto-Load

```javascript
// Saat pertama kali buka dashboard:
useEffect(() => {
  const loadedBooks = getAllBooks();
  
  if (loadedBooks.length === 0) {
    // Jika localStorage kosong, load data default (15 buku)
    saveBooksToStorage(SAMPLE);
    setBooks(SAMPLE);
  } else {
    // Jika sudah ada data, pakai data yang ada
    setBooks(loadedBooks);
  }
}, []);
```

**Artinya:**
- Jika localStorage kosong → auto load 15 buku
- Jika localStorage sudah ada data → pakai data existing
- Untuk load ulang 15 buku → pakai tombol "Reset Data"

---

## 📊 Screenshot Expected Result

Setelah reset data, Anda akan melihat:

### Header Stats:
```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ Total Buku   │ Total Stok   │ Kategori     │ Aksi Cepat   │
│    15        │    105       │     6        │ Tambah Buku  │
└──────────────┴──────────────┴──────────────┴──────────────┘
```

### Distribusi Kategori:
```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ Romansa: 4   │ Fiksi: 3     │ Novel Remaja │ Non Fiksi    │
│              │              │      3       │      2       │
└──────────────┴──────────────┴──────────────┴──────────────┘
```

### Tabel Buku:
```
┌────────┬──────┬─────────────────────┬──────────────┬──────┬──────────┬──────┬────────┐
│ Cover  │  ID  │       Judul         │   Penulis    │ Tahun│ Kategori │ Stok │  Aksi  │
├────────┼──────┼─────────────────────┼──────────────┼──────┼──────────┼──────┼────────┤
│ [IMG]  │ B001 │ It Ends With Us     │ C. Hoover    │ 2016 │ Romansa  │  10  │ [✏][🗑]│
│ [IMG]  │ B002 │ The Thorn Birds     │ C. McCullough│ 1977 │ Romansa  │   8  │ [✏][🗑]│
│ [IMG]  │ B003 │ The Wedding Date    │ J. Guillory  │ 2018 │ Romansa  │  10  │ [✏][🗑]│
│ ...    │ ...  │ ...                 │ ...          │ ...  │ ...      │ ...  │ ...    │
└────────┴──────┴─────────────────────┴──────────────┴──────┴──────────┴──────┴────────┘
```

---

## 🎯 Testing Checklist

Setelah reset data, test semua fitur:

- [ ] Total buku = 15
- [ ] Total stok = 105
- [ ] Semua cover image muncul (tidak ada icon placeholder)
- [ ] Bisa search buku
- [ ] Bisa filter by kategori
- [ ] Bisa sort by judul/tahun/stok
- [ ] Bisa edit buku (dropdown kategori muncul)
- [ ] Bisa tambah buku baru
- [ ] Bisa hapus buku
- [ ] Bisa adjust stok dengan tombol +/-
- [ ] Data tersimpan setelah refresh

---

## 🐛 Troubleshooting

### Problem: Buku tidak muncul setelah reset

**Solusi:**
1. Hard refresh browser: **Ctrl+Shift+R** (Windows) atau **Cmd+Shift+R** (Mac)
2. Clear cache browser
3. Coba metode 2 (manual clear localStorage)

### Problem: Cover image tidak muncul

**Penyebab:** File gambar tidak ada di folder `public/images/`

**Solusi:**
1. Pastikan semua file gambar ada di folder `public/images/`
2. Nama file harus exact match:
   - `it ends.png.jpg` ✅
   - `It Ends.png.jpg` ❌ (case sensitive)

### Problem: Tombol Reset Data tidak ada

**Penyebab:** Belum refresh setelah edit kode

**Solusi:**
1. Stop Next.js server (Ctrl+C)
2. Jalankan lagi: `npm run dev`
3. Refresh browser

---

## 📝 Catatan Penting

### Data Persistence:
- Data disimpan di **localStorage browser**
- Jika clear localStorage atau ganti browser → data hilang
- Untuk production, gunakan **database MySQL**

### Menambah Buku Manual:
1. Klik "Tambah Buku" di dashboard
2. Upload cover (opsional)
3. Pilih kategori dari dropdown
4. Isi judul, penulis, tahun, stok
5. Klik "Tambah Buku"

### Reset ke Data Default:
- Kapan saja bisa reset dengan tombol "Reset Data"
- Semua perubahan akan hilang
- Kembali ke 15 buku default

---

## 🎉 Summary

✅ **15 buku sudah ditambahkan** ke data default  
✅ **Tombol Reset Data** untuk load ulang  
✅ **Semua buku punya cover image**  
✅ **Data lengkap** (judul, author, kategori, dll)  
✅ **Auto-load** saat pertama kali buka dashboard  

**Tinggal klik "Reset Data" dan selesai!** 🚀

---

**Dibuat oleh:** Rovo Dev  
**Tanggal:** 9 Desember 2025  
**Status:** ✅ Ready to Use!
