-- Jalankan query ini di phpMyAdmin atau MySQL client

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
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE INDEX idx_status ON peminjaman(status);
CREATE INDEX idx_user_id ON peminjaman(user_id);
CREATE INDEX idx_tanggal_pinjam ON peminjaman(tanggal_pinjam);
