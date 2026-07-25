"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Siswa");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    // Reset error
    setError("");

    // Validasi input kosong
    if (!email || !password) {
      setError("Harap isi email dan password!");
      return;
    }

    // Validasi format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Format email tidak valid!");
      return;
    }

    setIsLoading(true);

    try {
      // Call API login
      const response = await fetch('/api?action=login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          role: role.toLowerCase()
        })
      });

      const result = await response.json();

      if (result.success) {
        // Simpan user data ke localStorage
        localStorage.setItem("user", JSON.stringify(result.data));
        localStorage.setItem("role", result.data.role);

        alert(`✅ ${result.message}\nSelamat datang, ${result.data.nama}!`);

        // Redirect berdasarkan role
        if (result.data.role === "admin") {
          window.location.href = "/admin-dashboard";
        } else {
          window.location.href = "/our-books";
        }
      } else {
        setError(result.message);
      }
    } catch (error) {
      console.error('Login error:', error);
      setError("Gagal terhubung ke server. Coba lagi nanti.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-700 via-indigo-700 to-indigo-800">
      <div className="w-full max-w-md px-6">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-full p-8 shadow-lg">
            <div className="flex flex-col items-center justify-center">
              <svg className="w-24 h-24" viewBox="0 0 100 80" fill="none">
                <path d="M20 10 L20 70 L50 65 L80 70 L80 10 L50 15 Z" fill="#E63946" />
                <path d="M50 15 L50 65" stroke="white" strokeWidth="2" />
                <path d="M50 15 L80 10 L80 70 L50 65 Z" fill="#F77F00" />
              </svg>
              <div className="mt-2 text-center">
                <div className="text-sm font-semibold text-gray-800">
                  Perpustakaan
                </div>
                <div className="text-xs text-gray-600">perpustakaan online</div>
              </div>
            </div>
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-lg shadow-xl p-8">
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

          {/* Email */}
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(""); // Clear error saat user mengetik
              }}
              disabled={isLoading}
              className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(""); // Clear error saat user mengetik
              }}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !isLoading) {
                  handleSubmit();
                }
              }}
              disabled={isLoading}
              className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-blue-600 focus:outline-none transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>

          {/* Role */}
          <div className="mb-8">
            <label className="block text-gray-700 text-sm font-semibold mb-3">
              Role
            </label>
            <div className="flex gap-6 justify-center">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="Siswa"
                  checked={role === "Siswa"}
                  onChange={(e) => setRole(e.target.value)}
                  disabled={isLoading}
                  className="mr-2 w-4 h-4 accent-blue-600 disabled:cursor-not-allowed"
                />
                <span className="text-gray-600">Siswa</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="Admin"
                  checked={role === "Admin"}
                  onChange={(e) => setRole(e.target.value)}
                  disabled={isLoading}
                  className="mr-2 w-4 h-4 accent-blue-600 disabled:cursor-not-allowed"
                />
                <span className="text-gray-600">Admin</span>
              </label>
            </div>
          </div>

          {/* Button */}
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="w-full bg-white text-blue-700 border-2 border-blue-700 py-2 px-6 rounded-full font-semibold hover:bg-blue-700 hover:text-white transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Loading...
              </>
            ) : (
              'Login'
            )}
          </button>
        </div>

        {/* Register */}
        <div className="text-center mt-6">
          <p className="text-white text-sm">
            Don't have an account?{" "}
            <a
              href="/register"
              className="font-semibold underline hover:text-blue-200"
            >
              Register here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
