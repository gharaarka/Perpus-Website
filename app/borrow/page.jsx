"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function BorrowPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const bookTitle = searchParams.get("book");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    judulBuku: bookTitle || "",
    namaPeminjam: "",
    emailPeminjam: "",
    tanggalPinjam: "",
    tanggalKembali: "",
  });

  useEffect(() => {
    if (bookTitle) {
      setFormData((prev) => ({ ...prev, judulBuku: bookTitle }));
    }

    // Auto-fill dari localStorage jika ada user login
    const user = localStorage.getItem('user');
    if (user) {
      const userData = JSON.parse(user);
      setFormData((prev) => ({
        ...prev,
        namaPeminjam: userData.nama || "",
        emailPeminjam: userData.email || "",
      }));
    }
  }, [bookTitle]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validasi form
    if (!formData.judulBuku || !formData.namaPeminjam || !formData.tanggalPinjam || !formData.tanggalKembali) {
      alert("Harap isi semua field!");
      return;
    }

    // Validasi tanggal
    if (new Date(formData.tanggalKembali) <= new Date(formData.tanggalPinjam)) {
      alert("Tanggal kembali harus setelah tanggal pinjam!");
      return;
    }

    setIsSubmitting(true);

    try {
      // Get user ID if logged in
      const user = localStorage.getItem('user');
      const userId = user ? JSON.parse(user).id : null;

      const response = await fetch('/api?action=submit-peminjaman', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          judul_buku: formData.judulBuku,
          nama_peminjam: formData.namaPeminjam,
          email_peminjam: formData.emailPeminjam,
          user_id: userId,
          tanggal_pinjam: formData.tanggalPinjam,
          tanggal_kembali: formData.tanggalKembali,
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert(data.message);
        // Redirect ke halaman peminjaman saya
        router.push('/my-loans');
      } else {
        alert(data.message || 'Gagal mengirim pengajuan');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-700 via-indigo-600 to-indigo-800">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Transaksi Peminjaman Buku
          </h1>
          <p className="text-indigo-200">Isi form di bawah untuk meminjam buku</p>
        </div>

        {/* Form Card */}
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Judul Buku */}
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Judul Buku
              </label>
              <input
                type="text"
                placeholder="Masukkan judul buku"
                value={formData.judulBuku}
                onChange={(e) =>
                  setFormData({ ...formData, judulBuku: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-indigo-600 focus:outline-none transition-colors"
              />
            </div>

            {/* Nama Peminjam */}
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Nama Peminjam
              </label>
              <input
                type="text"
                placeholder="Masukkan nama peminjam"
                value={formData.namaPeminjam}
                onChange={(e) =>
                  setFormData({ ...formData, namaPeminjam: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-indigo-600 focus:outline-none transition-colors"
              />
            </div>

            {/* Email Peminjam */}
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Email Peminjam
              </label>
              <input
                type="email"
                placeholder="Masukkan email peminjam"
                value={formData.emailPeminjam}
                onChange={(e) =>
                  setFormData({ ...formData, emailPeminjam: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-indigo-600 focus:outline-none transition-colors"
              />
            </div>

            {/* Tanggal Pinjam */}
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Tanggal Pinjam
              </label>
              <input
                type="date"
                value={formData.tanggalPinjam}
                onChange={(e) =>
                  setFormData({ ...formData, tanggalPinjam: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-indigo-600 focus:outline-none transition-colors"
              />
            </div>

            {/* Tanggal Kembali */}
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Tanggal Kembali
              </label>
              <input
                type="date"
                value={formData.tanggalKembali}
                onChange={(e) =>
                  setFormData({ ...formData, tanggalKembali: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-indigo-600 focus:outline-none transition-colors"
              />
            </div>

            {/* Tombol Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-lg transition-colors shadow-lg hover:shadow-xl disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Mengirim...' : 'Pinjam Buku'}
            </button>

            {/* Tombol Kembali */}
            <button
              type="button"
              onClick={() => window.history.back()}
              className="w-full bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Kembali
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
