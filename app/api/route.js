import { Kategori, Users, Peminjaman, testConnection } from '@/lib/database';
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';

// Handler untuk semua API endpoint
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');

    switch (action) {
      case 'test-db':
        // Test koneksi database
        const isConnected = await testConnection();
        if (isConnected) {
          return NextResponse.json({
            success: true,
            message: '✅ Database connected successfully!'
          });
        } else {
          return NextResponse.json({
            success: false,
            message: '❌ Database connection failed!'
          }, { status: 500 });
        }

      case 'get-kategori':
        // Ambil semua kategori
        const categories = await Kategori.getAll();
        return NextResponse.json({
          success: true,
          data: categories
        });

      case 'get-peminjaman':
        // Ambil semua peminjaman
        const status = searchParams.get('status');
        let peminjaman;
        if (status) {
          peminjaman = await Peminjaman.getByStatus(status);
        } else {
          peminjaman = await Peminjaman.getAll();
        }
        return NextResponse.json({
          success: true,
          data: peminjaman
        });

      case 'get-peminjaman-by-user':
        // Ambil peminjaman by user ID
        const userId = searchParams.get('user_id');
        if (!userId) {
          return NextResponse.json({
            success: false,
            message: 'User ID required'
          }, { status: 400 });
        }
        const userPeminjaman = await Peminjaman.getByUser(userId);
        return NextResponse.json({
          success: true,
          data: userPeminjaman
        });

      default:
        return NextResponse.json({
          success: false,
          message: 'Action tidak dikenali. Gunakan: test-db, get-kategori'
        }, { status: 400 });
    }
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Terjadi kesalahan server',
        error: error.message 
      },
      { status: 500 }
    );
  }
}

// Handler untuk POST (tambah data)
export async function POST(request) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');
    const body = await request.json();

    switch (action) {
      case 'add-kategori':
        // Tambah kategori baru
        const { nama_kategori, deskripsi } = body;
        
        if (!nama_kategori) {
          return NextResponse.json(
            { success: false, message: 'Nama kategori wajib diisi!' },
            { status: 400 }
          );
        }

        await Kategori.create(nama_kategori, deskripsi);
        
        return NextResponse.json({
          success: true,
          message: 'Kategori berhasil ditambahkan!'
        });

      case 'login':
        // Login user
        const { email: loginEmail, password: loginPassword, role } = body;
        
        if (!loginEmail || !loginPassword) {
          return NextResponse.json(
            { success: false, message: 'Email dan password wajib diisi!' },
            { status: 400 }
          );
        }

        try {
          // Cari user by email
          const user = await Users.getByEmail(loginEmail);
          
          if (!user) {
            return NextResponse.json(
              { success: false, message: 'Email atau password salah!' },
              { status: 401 }
            );
          }

          // Verify password
          const isPasswordValid = await bcrypt.compare(loginPassword, user.password);
          
          if (!isPasswordValid) {
            return NextResponse.json(
              { success: false, message: 'Email atau password salah!' },
              { status: 401 }
            );
          }

          // Check role
          if (role && user.role !== role.toLowerCase()) {
            return NextResponse.json(
              { success: false, message: `Anda tidak memiliki akses sebagai ${role}!` },
              { status: 403 }
            );
          }

          // Check status
          if (user.status !== 'aktif') {
            return NextResponse.json(
              { success: false, message: 'Akun Anda tidak aktif. Hubungi admin!' },
              { status: 403 }
            );
          }

          // Login success
          return NextResponse.json({
            success: true,
            message: 'Login berhasil!',
            data: {
              id: user.id,
              username: user.username,
              nama: user.nama,
              email: user.email,
              role: user.role,
              kelas: user.kelas,
              foto_profil: user.foto_profil
            }
          });
        } catch (error) {
          // Fallback jika database tidak tersedia
          console.error('Database error, using fallback login');
          
          // Default accounts for testing
          const defaultAccounts = [
            { email: 'admin@perpus.com', password: 'admin123', role: 'admin', nama: 'Admin Perpustakaan' },
            { email: 'siswa@perpus.com', password: 'siswa123', role: 'siswa', nama: 'Siswa Test' }
          ];

          const account = defaultAccounts.find(acc => acc.email === loginEmail && acc.password === loginPassword);
          
          if (account && (!role || account.role === role.toLowerCase())) {
            return NextResponse.json({
              success: true,
              message: 'Login berhasil! (Mode Testing)',
              data: {
                username: account.email.split('@')[0],
                nama: account.nama,
                email: account.email,
                role: account.role
              }
            });
          }

          return NextResponse.json(
            { success: false, message: 'Email atau password salah!' },
            { status: 401 }
          );
        }

      case 'register':
        // Register user baru
        const { username, password: regPassword, nama, email: regEmail, kelas, role: userRole } = body;
        
        if (!username || !regPassword || !nama || !regEmail) {
          return NextResponse.json(
            { success: false, message: 'Semua field wajib diisi!' },
            { status: 400 }
          );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(regEmail)) {
          return NextResponse.json(
            { success: false, message: 'Format email tidak valid!' },
            { status: 400 }
          );
        }

        // Validate password length
        if (regPassword.length < 6) {
          return NextResponse.json(
            { success: false, message: 'Password minimal 6 karakter!' },
            { status: 400 }
          );
        }

        try {
          // Check if email already exists
          const existingUser = await Users.getByEmail(regEmail);
          if (existingUser) {
            return NextResponse.json(
              { success: false, message: 'Email sudah terdaftar!' },
              { status: 400 }
            );
          }

          // Check if username already exists
          const existingUsername = await Users.getByUsername(username);
          if (existingUsername) {
            return NextResponse.json(
              { success: false, message: 'Username sudah digunakan!' },
              { status: 400 }
            );
          }

          // Hash password
          const hashedPassword = await bcrypt.hash(regPassword, 10);

          // Create user
          await Users.create({
            username,
            password: hashedPassword,
            nama,
            email: regEmail,
            kelas: kelas || null,
            role: userRole ? userRole.toLowerCase() : 'siswa', // Role dari form atau default siswa
            status: 'aktif'
          });

          return NextResponse.json({
            success: true,
            message: 'Registrasi berhasil! Silakan login.'
          });
        } catch (error) {
          console.error('Register error:', error);
          return NextResponse.json(
            { success: false, message: 'Gagal mendaftar. Database belum tersedia.' },
            { status: 500 }
          );
        }

      case 'submit-peminjaman':
        // Submit pengajuan peminjaman buku
        const { judul_buku, nama_peminjam, email_peminjam, user_id, tanggal_pinjam, tanggal_kembali } = body;
        
        if (!judul_buku || !nama_peminjam || !tanggal_pinjam || !tanggal_kembali) {
          return NextResponse.json(
            { success: false, message: 'Semua field wajib diisi!' },
            { status: 400 }
          );
        }

        try {
          await Peminjaman.create({
            judul_buku,
            nama_peminjam,
            email_peminjam,
            user_id: user_id || null,
            tanggal_pinjam,
            tanggal_kembali
          });

          return NextResponse.json({
            success: true,
            message: 'Pengajuan peminjaman berhasil dikirim! Silakan tunggu persetujuan admin.'
          });
        } catch (error) {
          console.error('Submit peminjaman error:', error);
          return NextResponse.json(
            { success: false, message: 'Gagal mengirim pengajuan. Silakan coba lagi.' },
            { status: 500 }
          );
        }

      case 'update-status-peminjaman':
        // Update status peminjaman (approve/reject)
        const { id: peminjamanId, status: newStatus, catatan_admin } = body;
        
        if (!peminjamanId || !newStatus) {
          return NextResponse.json(
            { success: false, message: 'ID dan status wajib diisi!' },
            { status: 400 }
          );
        }

        try {
          await Peminjaman.updateStatus(peminjamanId, newStatus, catatan_admin || null);

          return NextResponse.json({
            success: true,
            message: `Pengajuan berhasil ${newStatus === 'approved' ? 'disetujui' : 'ditolak'}!`
          });
        } catch (error) {
          console.error('Update status error:', error);
          return NextResponse.json(
            { success: false, message: 'Gagal mengupdate status. Silakan coba lagi.' },
            { status: 500 }
          );
        }

      default:
        return NextResponse.json({
          success: false,
          message: 'Action tidak dikenali. Gunakan: add-kategori, login, register, submit-peminjaman, update-status-peminjaman'
        }, { status: 400 });
    }
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Terjadi kesalahan server',
        error: error.message 
      },
      { status: 500 }
    );
  }
}
