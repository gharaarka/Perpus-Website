# 🚀 API Documentation - Perpustakaan

## 📌 Penting!

**Semua API endpoint menggunakan SATU FILE saja:**
- File: `app/api/route.js`
- Tidak perlu banyak folder API
- Semua action menggunakan query parameter `?action=`

---

## 🔌 Available Endpoints

### 1. Test Koneksi Database

**Endpoint:**
```
GET /api?action=test-db
```

**Contoh Request:**
```bash
http://localhost:3000/api?action=test-db
```

**Response Success:**
```json
{
  "success": true,
  "message": "✅ Database connected successfully!"
}
```

**Response Error:**
```json
{
  "success": false,
  "message": "❌ Database connection failed!"
}
```

---

### 2. Get Semua Kategori

**Endpoint:**
```
GET /api?action=get-kategori
```

**Contoh Request:**
```bash
http://localhost:3000/api?action=get-kategori
```

**Response Success:**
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
    {
      "id": 2,
      "nama_kategori": "Non Fiksi",
      "deskripsi": "Buku berdasarkan fakta dan pengetahuan umum",
      "created_at": "2024-12-09T10:00:00.000Z",
      "updated_at": "2024-12-09T10:00:00.000Z"
    },
    ...
  ]
}
```

**Response Error:**
```json
{
  "success": false,
  "message": "Gagal mengambil data kategori",
  "error": "Error message detail"
}
```

---

### 3. Tambah Kategori Baru

**Endpoint:**
```
POST /api?action=add-kategori
```

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "nama_kategori": "Komik",
  "deskripsi": "Buku komik dan manga"
}
```

**Contoh Request (JavaScript):**
```javascript
const response = await fetch('/api?action=add-kategori', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    nama_kategori: 'Komik',
    deskripsi: 'Buku komik dan manga'
  })
});

const result = await response.json();
console.log(result);
```

**Response Success:**
```json
{
  "success": true,
  "message": "Kategori berhasil ditambahkan!"
}
```

**Response Error (Validasi):**
```json
{
  "success": false,
  "message": "Nama kategori wajib diisi!"
}
```

**Response Error (Server):**
```json
{
  "success": false,
  "message": "Gagal menambah kategori",
  "error": "Error message detail"
}
```

---

## 🎯 Cara Menggunakan di Frontend

### Di React/Next.js Component:

```javascript
// Ambil kategori
const fetchKategori = async () => {
  try {
    const response = await fetch('/api?action=get-kategori');
    const result = await response.json();
    
    if (result.success) {
      console.log('Kategori:', result.data);
      setKategoriBuku(result.data);
    } else {
      console.error('Error:', result.message);
    }
  } catch (error) {
    console.error('Fetch error:', error);
  }
};

// Test database
const testDatabase = async () => {
  try {
    const response = await fetch('/api?action=test-db');
    const result = await response.json();
    
    if (result.success) {
      alert('Database terhubung!');
    } else {
      alert('Database gagal terhubung!');
    }
  } catch (error) {
    console.error('Error:', error);
  }
};

// Tambah kategori
const addKategori = async (nama, deskripsi) => {
  try {
    const response = await fetch('/api?action=add-kategori', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nama_kategori: nama, deskripsi })
    });
    
    const result = await response.json();
    
    if (result.success) {
      alert('Kategori berhasil ditambahkan!');
      fetchKategori(); // Refresh list
    } else {
      alert('Gagal: ' + result.message);
    }
  } catch (error) {
    console.error('Error:', error);
  }
};
```

---

## 📂 Struktur File API

```
perpustakaan/
├── app/
│   └── api/
│       └── route.js         ← SATU FILE INI SAJA!
│
├── lib/
│   └── database.js          ← Fungsi database helper
│
└── .env.local               ← Konfigurasi DB
```

**Keuntungan Satu File:**
- ✅ Lebih sederhana dan mudah maintain
- ✅ Tidak banyak folder API
- ✅ Semua endpoint terpusat
- ✅ Mudah menambah action baru

---

## ➕ Menambah Action Baru

Edit file `app/api/route.js`:

### Untuk GET Request:

```javascript
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');

    switch (action) {
      case 'test-db':
        // ... existing code
        
      case 'get-kategori':
        // ... existing code
        
      // TAMBAH ACTION BARU DI SINI
      case 'get-books':
        const books = await Books.getAll();
        return NextResponse.json({
          success: true,
          data: books
        });
        
      default:
        return NextResponse.json({
          success: false,
          message: 'Action tidak dikenali'
        }, { status: 400 });
    }
  } catch (error) {
    // ... error handling
  }
}
```

### Untuk POST Request:

```javascript
export async function POST(request) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');
    const body = await request.json();

    switch (action) {
      case 'add-kategori':
        // ... existing code
        
      // TAMBAH ACTION BARU DI SINI
      case 'add-book':
        const { title, author } = body;
        await Books.create({ title, author });
        return NextResponse.json({
          success: true,
          message: 'Buku berhasil ditambahkan!'
        });
        
      default:
        return NextResponse.json({
          success: false,
          message: 'Action tidak dikenali'
        }, { status: 400 });
    }
  } catch (error) {
    // ... error handling
  }
}
```

---

## 🧪 Testing API

### Menggunakan Browser:
```
http://localhost:3000/api?action=test-db
http://localhost:3000/api?action=get-kategori
```

### Menggunakan cURL:
```bash
# Test database
curl http://localhost:3000/api?action=test-db

# Get kategori
curl http://localhost:3000/api?action=get-kategori

# Add kategori
curl -X POST http://localhost:3000/api?action=add-kategori \
  -H "Content-Type: application/json" \
  -d '{"nama_kategori":"Komik","deskripsi":"Buku komik"}'
```

### Menggunakan Postman:
1. **Test Database:**
   - Method: GET
   - URL: `http://localhost:3000/api?action=test-db`

2. **Get Kategori:**
   - Method: GET
   - URL: `http://localhost:3000/api?action=get-kategori`

3. **Add Kategori:**
   - Method: POST
   - URL: `http://localhost:3000/api?action=add-kategori`
   - Headers: `Content-Type: application/json`
   - Body (raw JSON):
     ```json
     {
       "nama_kategori": "Komik",
       "deskripsi": "Buku komik dan manga"
     }
     ```

---

## ⚠️ Error Handling

Semua API endpoint menggunakan format error yang konsisten:

```json
{
  "success": false,
  "message": "Pesan error yang user-friendly",
  "error": "Detail error teknis (opsional)"
}
```

**Status Codes:**
- `200` - Success
- `400` - Bad Request (validasi gagal)
- `500` - Internal Server Error (database error, dll)

---

## 🔒 Security Notes (Future Enhancement)

Untuk production, pertimbangkan:
1. **Authentication** - Validasi user sebelum akses API
2. **Rate Limiting** - Batasi jumlah request
3. **Input Validation** - Validasi lebih ketat
4. **SQL Injection Prevention** - Sudah aman dengan prepared statements
5. **CORS** - Atur origin yang diizinkan

---

Dibuat oleh: Rovo Dev  
Tanggal: 9 Desember 2025
