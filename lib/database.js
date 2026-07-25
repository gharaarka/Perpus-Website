import mysql from 'mysql2/promise';

// Konfigurasi koneksi database
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'perpustakaan_db',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
};

// Buat connection pool
let pool;

function getPool() {
  if (!pool) {
    pool = mysql.createPool(dbConfig);
  }
  return pool;
}

// Fungsi untuk test koneksi
export async function testConnection() {
  try {
    const connection = await getPool().getConnection();
    console.log('✅ Database connected successfully!');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    return false;
  }
}

// Fungsi query umum
export async function query(sql, params) {
  try {
    const [results] = await getPool().execute(sql, params);
    return results;
  } catch (error) {
    console.error('Query Error:', error.message);
    throw error;
  }
}

// ==================== USERS ====================
export const Users = {
  // Get all users
  async getAll() {
    return await query('SELECT * FROM users ORDER BY created_at DESC');
  },

  // Get user by ID
  async getById(id) {
    const results = await query('SELECT * FROM users WHERE id = ?', [id]);
    return results[0];
  },

  // Get user by username
  async getByUsername(username) {
    const results = await query('SELECT * FROM users WHERE username = ?', [username]);
    return results[0];
  },

  // Get user by email
  async getByEmail(email) {
    const results = await query('SELECT * FROM users WHERE email = ?', [email]);
    return results[0];
  },

  // Create new user
  async create(userData) {
    const { username, password, nama, email, kelas, role, status, foto_profil } = userData;
    return await query(
      'INSERT INTO users (username, password, nama, email, kelas, role, status, foto_profil) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [username, password, nama, email, kelas || null, role || 'siswa', status || 'aktif', foto_profil || null]
    );
  },

  // Update user
  async update(id, userData) {
    const { username, nama, email, kelas, status, foto_profil } = userData;
    return await query(
      'UPDATE users SET username = ?, nama = ?, email = ?, kelas = ?, status = ?, foto_profil = ? WHERE id = ?',
      [username, nama, email, kelas, status, foto_profil, id]
    );
  },

  // Update password
  async updatePassword(id, hashedPassword) {
    return await query('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, id]);
  },

  // Delete user
  async delete(id) {
    return await query('DELETE FROM users WHERE id = ?', [id]);
  },

  // Get students only
  async getStudents() {
    return await query("SELECT * FROM users WHERE role = 'siswa' ORDER BY nama");
  },

  // Get student activity
  async getStudentActivity() {
    return await query('SELECT * FROM view_aktivitas_siswa');
  }
};

// ==================== KATEGORI ====================
export const Kategori = {
  // Get all categories
  async getAll() {
    return await query('SELECT * FROM kategori ORDER BY nama_kategori');
  },

  // Get category by ID
  async getById(id) {
    const results = await query('SELECT * FROM kategori WHERE id = ?', [id]);
    return results[0];
  },

  // Create category
  async create(namaKategori, deskripsi) {
    return await query(
      'INSERT INTO kategori (nama_kategori, deskripsi) VALUES (?, ?)',
      [namaKategori, deskripsi]
    );
  },

  // Update category
  async update(id, namaKategori, deskripsi) {
    return await query(
      'UPDATE kategori SET nama_kategori = ?, deskripsi = ? WHERE id = ?',
      [namaKategori, deskripsi, id]
    );
  },

  // Delete category
  async delete(id) {
    return await query('DELETE FROM kategori WHERE id = ?', [id]);
  }
};

// ==================== BOOKS ====================
export const Books = {
  // Get all books (active only)
  async getAll() {
    return await query('SELECT * FROM view_katalog_buku');
  },

  // Get book by ID
  async getById(id) {
    const results = await query('SELECT * FROM books WHERE id = ? AND deleted_at IS NULL', [id]);
    return results[0];
  },

  // Get book detail from view
  async getDetailById(id) {
    const results = await query('SELECT * FROM view_katalog_buku WHERE id = ?', [id]);
    return results[0];
  },

  // Search books
  async search(keyword) {
    return await query(
      'SELECT * FROM view_katalog_buku WHERE judul LIKE ? OR pengarang LIKE ? OR penerbit LIKE ?',
      [`%${keyword}%`, `%${keyword}%`, `%${keyword}%`]
    );
  },

  // Get books by category
  async getByCategory(kategoriId) {
    return await query('SELECT * FROM view_katalog_buku WHERE nama_kategori = (SELECT nama_kategori FROM kategori WHERE id = ?)', [kategoriId]);
  },

  // Get available books only
  async getAvailable() {
    return await query('SELECT * FROM view_katalog_buku WHERE stok_tersedia > 0');
  },

  // Create book (using stored procedure)
  async create(bookData, adminId) {
    const { judul, pengarang, penerbit, tahun_terbit, kategori_id, deskripsi, jumlah_halaman, bahasa, isbn, stok, lokasi_rak } = bookData;
    return await query(
      'CALL sp_tambah_buku(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [judul, pengarang, penerbit, tahun_terbit, kategori_id, deskripsi, jumlah_halaman, bahasa || 'Indonesia', isbn, stok, lokasi_rak, adminId]
    );
  },

  // Update book (using stored procedure)
  async update(id, bookData, adminId) {
    const { judul, pengarang, penerbit, tahun_terbit, kategori_id, deskripsi, jumlah_halaman, bahasa, isbn, stok, lokasi_rak } = bookData;
    return await query(
      'CALL sp_update_buku(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [id, judul, pengarang, penerbit, tahun_terbit, kategori_id, deskripsi, jumlah_halaman, bahasa, isbn, stok, lokasi_rak, adminId]
    );
  },

  // Soft delete book (using stored procedure)
  async delete(id, adminId) {
    return await query('CALL sp_hapus_buku(?, ?)', [id, adminId]);
  },

  // Get stock information
  async getStock() {
    return await query('SELECT * FROM view_stok_buku');
  },

  // Update cover image
  async updateCover(id, coverPath) {
    return await query('UPDATE books SET cover_buku = ? WHERE id = ?', [coverPath, id]);
  }
};

// ==================== BORROWS (Peminjaman) ====================
export const Borrows = {
  // Get all borrows
  async getAll() {
    return await query('SELECT * FROM view_peminjaman_lengkap');
  },

  // Get borrow by ID
  async getById(id) {
    const results = await query('SELECT * FROM borrows WHERE id = ?', [id]);
    return results[0];
  },

  // Get borrow detail from view
  async getDetailById(id) {
    const results = await query('SELECT * FROM view_peminjaman_lengkap WHERE id_peminjaman = ?', [id]);
    return results[0];
  },

  // Get borrows by user
  async getByUser(userId) {
    return await query('SELECT * FROM view_peminjaman_lengkap WHERE nama_peminjam = (SELECT nama FROM users WHERE id = ?)', [userId]);
  },

  // Get borrows by status
  async getByStatus(status) {
    return await query('SELECT * FROM view_peminjaman_lengkap WHERE status = ?', [status]);
  },

  // Get pending borrows
  async getPending() {
    return await query("SELECT * FROM view_peminjaman_lengkap WHERE status = 'pending'");
  },

  // Get active borrows (approved or dipinjam)
  async getActive() {
    return await query("SELECT * FROM view_peminjaman_lengkap WHERE status IN ('approved', 'dipinjam')");
  },

  // Create borrow request
  async create(userId, bookId, tanggalPinjam, tanggalKembali) {
    return await query(
      'INSERT INTO borrows (user_id, book_id, tanggal_pinjam, tanggal_kembali, status) VALUES (?, ?, ?, ?, ?)',
      [userId, bookId, tanggalPinjam, tanggalKembali, 'pending']
    );
  },

  // Approve/Decline borrow (using stored procedure)
  async updateStatus(borrowId, status, catatan, adminId) {
    return await query('CALL sp_approve_peminjaman(?, ?, ?, ?)', [borrowId, status, catatan, adminId]);
  },

  // Return book
  async returnBook(borrowId, tanggalDikembalikan, adminId) {
    const connection = await getPool().getConnection();
    try {
      await connection.beginTransaction();

      // Get borrow info
      const [borrow] = await connection.execute('SELECT * FROM borrows WHERE id = ?', [borrowId]);
      const bookId = borrow[0].book_id;
      const tanggalKembali = borrow[0].tanggal_kembali;

      // Update borrow status
      await connection.execute(
        'UPDATE borrows SET status = ?, tanggal_dikembalikan = ? WHERE id = ?',
        ['dikembalikan', tanggalDikembalikan, borrowId]
      );

      // Update book stock
      await connection.execute(
        'UPDATE books SET stok_tersedia = stok_tersedia + 1 WHERE id = ?',
        [bookId]
      );

      // Check if late and create denda
      const keterlambatan = Math.floor((new Date(tanggalDikembalikan) - new Date(tanggalKembali)) / (1000 * 60 * 60 * 24));
      if (keterlambatan > 0) {
        const dendaPerHari = 1000;
        const jumlahDenda = keterlambatan * dendaPerHari;
        await connection.execute(
          'INSERT INTO denda (borrow_id, tanggal_pinjam, tanggal_kembali, tanggal_dikembalikan, keterlambatan, denda_per_hari, jumlah_denda) VALUES (?, ?, ?, ?, ?, ?, ?)',
          [borrowId, borrow[0].tanggal_pinjam, tanggalKembali, tanggalDikembalikan, keterlambatan, dendaPerHari, jumlahDenda]
        );
      }

      // Log activity
      await connection.execute(
        'INSERT INTO activity_log (user_id, action, table_name, record_id, description) VALUES (?, ?, ?, ?, ?)',
        [adminId, 'UPDATE', 'borrows', borrowId, 'Mengembalikan buku']
      );

      await connection.commit();
      return { success: true, keterlambatan };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  },

  // Get overdue borrows
  async getOverdue() {
    return await query('SELECT * FROM view_keterlambatan');
  }
};

// ==================== DENDA ====================
export const Denda = {
  // Get all denda
  async getAll() {
    return await query('SELECT * FROM denda ORDER BY created_at DESC');
  },

  // Get denda by borrow ID
  async getByBorrowId(borrowId) {
    const results = await query('SELECT * FROM denda WHERE borrow_id = ?', [borrowId]);
    return results[0];
  },

  // Get unpaid denda
  async getUnpaid() {
    return await query("SELECT * FROM denda WHERE status_bayar = 'belum_bayar'");
  },

  // Pay denda
  async pay(dendaId, tanggalBayar, metodeBayar, catatan) {
    return await query(
      "UPDATE denda SET status_bayar = 'sudah_bayar', tanggal_bayar = ?, metode_bayar = ?, catatan = ? WHERE id = ?",
      [tanggalBayar, metodeBayar, catatan, dendaId]
    );
  },

  // Get denda by user
  async getByUser(userId) {
    return await query(
      'SELECT d.* FROM denda d JOIN borrows b ON d.borrow_id = b.id WHERE b.user_id = ?',
      [userId]
    );
  }
};

// ==================== ACTIVITY LOG ====================
export const ActivityLog = {
  // Get all logs
  async getAll(limit = 100) {
    return await query('SELECT * FROM activity_log ORDER BY created_at DESC LIMIT ?', [limit]);
  },

  // Get logs by user
  async getByUser(userId, limit = 50) {
    return await query('SELECT * FROM activity_log WHERE user_id = ? ORDER BY created_at DESC LIMIT ?', [userId, limit]);
  },

  // Create log
  async create(userId, action, tableName, recordId, description) {
    return await query(
      'INSERT INTO activity_log (user_id, action, table_name, record_id, description) VALUES (?, ?, ?, ?, ?)',
      [userId, action, tableName, recordId, description]
    );
  }
};

// ==================== DASHBOARD ====================
export const Dashboard = {
  // Get dashboard summary
  async getSummary() {
    const results = await query('SELECT * FROM view_dashboard_summary');
    return results[0];
  },

  // Get statistics
  async getStatistics() {
    const summary = await this.getSummary();
    const popularBooks = await query(
      'SELECT b.judul, b.pengarang, COUNT(br.id) as total_pinjam FROM books b LEFT JOIN borrows br ON b.id = br.book_id WHERE br.status IN ("approved", "dipinjam", "dikembalikan") GROUP BY b.id ORDER BY total_pinjam DESC LIMIT 10'
    );
    const recentActivity = await ActivityLog.getAll(20);

    return {
      summary,
      popularBooks,
      recentActivity
    };
  }
};

// ==================== PEMINJAMAN (Simple Form) ====================
export const Peminjaman = {
  // Get all peminjaman
  async getAll() {
    return await query('SELECT * FROM peminjaman ORDER BY created_at DESC');
  },

  // Get by status
  async getByStatus(status) {
    return await query('SELECT * FROM peminjaman WHERE status = ? ORDER BY created_at DESC', [status]);
  },

  // Get pending
  async getPending() {
    return await query("SELECT * FROM peminjaman WHERE status = 'pending' ORDER BY created_at DESC");
  },

  // Create peminjaman
  async create(data) {
    const { judul_buku, nama_peminjam, email_peminjam, user_id, tanggal_pinjam, tanggal_kembali } = data;
    return await query(
      'INSERT INTO peminjaman (judul_buku, nama_peminjam, email_peminjam, user_id, tanggal_pinjam, tanggal_kembali, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [judul_buku, nama_peminjam, email_peminjam, user_id, tanggal_pinjam, tanggal_kembali, 'pending']
    );
  },

  // Update status
  async updateStatus(id, status, catatan_admin) {
    return await query(
      'UPDATE peminjaman SET status = ?, catatan_admin = ?, updated_at = NOW() WHERE id = ?',
      [status, catatan_admin, id]
    );
  },

  // Get by user
  async getByUser(userId) {
    return await query('SELECT * FROM peminjaman WHERE user_id = ? ORDER BY created_at DESC', [userId]);
  },

  // Delete
  async delete(id) {
    return await query('DELETE FROM peminjaman WHERE id = ?', [id]);
  }
};

// Export pool for custom queries
export default getPool;
