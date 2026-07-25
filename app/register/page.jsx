"use client";

import { useState } from 'react';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    nama: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    kelas: '',
    noTelepon: '',
    alamat: '',
    role: 'Siswa' // Default role
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(''); // Clear error saat user mengetik
  };

  const handleSubmit = async () => {
    // Reset error
    setError('');

    // Validasi input wajib
    if (!formData.nama || !formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Semua field wajib diisi!');
      return;
    }

    // Validasi format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Format email tidak valid!');
      return;
    }

    // Validasi password minimal 6 karakter
    if (formData.password.length < 6) {
      setError('Password minimal 6 karakter!');
      return;
    }

    // Validasi password match
    if (formData.password !== formData.confirmPassword) {
      setError('Password dan Konfirmasi Password tidak sama!');
      return;
    }

    setIsLoading(true);

    try {
      // Call API register
      const response = await fetch('/api?action=register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nama: formData.nama,
          username: formData.username,
          email: formData.email,
          password: formData.password,
          kelas: formData.kelas || null,
          role: formData.role || 'Siswa'
        })
      });

      const result = await response.json();

      if (result.success) {
        alert(`✅ ${result.message}\nSilakan login dengan akun Anda.`);
        // Redirect ke halaman login
        window.location.href = '/';
      } else {
        setError(result.message);
      }
    } catch (error) {
      console.error('Register error:', error);
      setError('Gagal terhubung ke server. Coba lagi nanti.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-700 via-indigo-700 to-indigo-800 py-12">
      <div className="w-full max-w-2xl px-6">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-full p-6 shadow-lg">
            <div className="flex flex-col items-center justify-center">
              <svg className="w-20 h-20" viewBox="0 0 100 80" fill="none">
                {/* Book Icon */}
                <path d="M20 10 L20 70 L50 65 L80 70 L80 10 L50 15 Z" fill="#E63946" />
                <path d="M50 15 L50 65" stroke="white" strokeWidth="2" />
                <path d="M50 15 L80 10 L80 70 L50 65 Z" fill="#F77F00" />
              </svg>
              <div className="mt-2 text-center">
                <div className="text-sm font-semibold text-gray-800">Perpustakaan</div>
                <div className="text-xs text-gray-600">perpustakaan online</div>
              </div>
            </div>
          </div>
        </div>

        {/* Register Form */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Buat Akun Baru</h2>
          
          {/* Error Message */}
          {error && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-sm text-red-600 font-medium">{error}</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Nama Lengkap */}
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Nama Lengkap *
              </label>
              <input
                type="text"
                name="nama"
                placeholder="Masukkan nama lengkap"
                value={formData.nama}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
                required
              />
            </div>

            {/* Username */}
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Username *
              </label>
              <input
                type="text"
                name="username"
                placeholder="Masukkan username"
                value={formData.username}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Email *
              </label>
              <input
                type="email"
                name="email"
                placeholder="Masukkan email"
                value={formData.email}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Password *
              </label>
              <input
                type="password"
                name="password"
                placeholder="Minimal 6 karakter"
                value={formData.password}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
                required
              />
            </div>

            {/* Konfirmasi Password */}
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Konfirmasi Password *
              </label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Ulangi password"
                value={formData.confirmPassword}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
                required
              />
            </div>

            {/* No Telepon */}
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                No. Telepon
              </label>
              <input
                type="tel"
                name="noTelepon"
                placeholder="Masukkan nomor telepon"
                value={formData.noTelepon}
                onChange={handleChange}
                className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
              />
            </div>

            {/* Role Selection */}
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-3">
                Daftar Sebagai
              </label>
              <div className="flex gap-4 mt-3">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value="Admin"
                    checked={formData.role === 'Admin'}
                    onChange={handleChange}
                    className="mr-2 w-4 h-4 accent-blue-600"
                  />
                  <span className="text-gray-600">Admin</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value="Petugas"
                    checked={formData.role === 'Petugas'}
                    onChange={handleChange}
                    className="mr-2 w-4 h-4 accent-blue-600"
                  />
                  <span className="text-gray-600">Petugas</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value="Siswa"
                    checked={formData.role === 'Siswa'}
                    onChange={handleChange}
                    className="mr-2 w-4 h-4 accent-blue-600"
                  />
                  <span className="text-gray-600">Siswa</span>
                </label>
              </div>
            </div>
          </div>

          {/* Alamat */}
          <div className="mt-6">
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Alamat
            </label>
            <textarea
              name="alamat"
              placeholder="Masukkan alamat lengkap"
              value={formData.alamat}
              onChange={handleChange}
              rows="3"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none transition-colors resize-none"
            ></textarea>
          </div>

          {/* Register Button */}
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="w-full mt-8 bg-blue-700 text-white py-3 px-6 rounded-full font-semibold hover:bg-blue-800 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Mendaftar...
              </>
            ) : (
              'Daftar Sekarang'
            )}
          </button>
        </div>

        {/* Login Link */}
        <div className="text-center mt-6">
          <p className="text-white text-sm">
            Sudah punya akun?{' '}
            <a href="/login" className="font-semibold underline hover:text-blue-200">
              Login di sini
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}