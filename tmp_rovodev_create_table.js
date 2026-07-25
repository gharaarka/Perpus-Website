// Script untuk membuat tabel peminjaman
import mysql from 'mysql2/promise';

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'perpustakaan_db',
  port: 3306
};

async function createTable() {
  let connection;
  try {
    connection = await mysql.createConnection(dbConfig);
    console.log('✅ Connected to database');

    // Create table
    const createTableSQL = `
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
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `;

    await connection.execute(createTableSQL);
    console.log('✅ Table peminjaman created successfully!');

    // Create indexes
    await connection.execute('CREATE INDEX IF NOT EXISTS idx_status ON peminjaman(status)');
    console.log('✅ Index idx_status created');

    await connection.execute('CREATE INDEX IF NOT EXISTS idx_user_id ON peminjaman(user_id)');
    console.log('✅ Index idx_user_id created');

    await connection.execute('CREATE INDEX IF NOT EXISTS idx_tanggal_pinjam ON peminjaman(tanggal_pinjam)');
    console.log('✅ Index idx_tanggal_pinjam created');

    console.log('\n🎉 All done! Table peminjaman is ready to use.');

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    if (connection) {
      await connection.end();
      console.log('Connection closed');
    }
  }
}

createTable();
