"use client";

import React, { useEffect, useMemo, useState } from "react";
import { BookOpen, Plus, Search, TrendingUp, Library, Tag, Edit2, Trash2, X, Upload, ImageIcon, Menu, LogOut, CheckCircle, Home } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// ========================================
// ACTIONS - CRUD Operations
// ========================================

const STORAGE_KEY = "perpus_books_v1";

function getBooksFromStorage() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error reading from localStorage:", error);
    return [];
  }
}

function saveBooksToStorage(books) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    return true;
  } catch (error) {
    console.error("Error saving to localStorage:", error);
    return false;
  }
}

function getAllBooks() {
  try {
    const books = getBooksFromStorage();
    return books.sort((a, b) => {
      const numA = parseInt(a.id.replace(/\D/g, ""));
      const numB = parseInt(b.id.replace(/\D/g, ""));
      return numB - numA;
    });
  } catch (error) {
    console.error("Error getAllBooks:", error);
    return [];
  }
}

function addBook(bookData) {
  try {
    const { title, author, year, stock, category, cover } = bookData;

    if (!title || !author) {
      return { success: false, message: "Judul dan Penulis wajib diisi!" };
    }

    const books = getBooksFromStorage();
    const newId = `B${(Math.random() * 9000 + 1000) | 0}`;

    const newBook = {
      id: newId,
      title: title.trim(),
      author: author.trim(),
      year: year ? parseInt(year) : new Date().getFullYear(),
      stock: stock ? parseInt(stock) : 1,
      category: category ? category.trim() : "Umum",
      cover: cover || "",
      createdAt: new Date().toISOString(),
    };

    books.unshift(newBook);
    const saved = saveBooksToStorage(books);

    if (saved) {
      return { success: true, message: "Buku berhasil ditambahkan!", data: newBook };
    } else {
      return { success: false, message: "Gagal menyimpan data ke storage!" };
    }
  } catch (error) {
    console.error("Error addBook:", error);
    return { success: false, message: "Gagal menambah buku: " + error.message };
  }
}

function updateBook(bookData) {
  try {
    const { id, title, author, year, stock, category, cover } = bookData;

    if (!id || !title || !author) {
      return { success: false, message: "ID, Judul, dan Penulis wajib diisi!" };
    }

    const books = getBooksFromStorage();
    const bookIndex = books.findIndex((b) => b.id === id);

    if (bookIndex === -1) {
      return { success: false, message: "Buku tidak ditemukan!" };
    }

    const updatedBook = {
      ...books[bookIndex],
      title: title.trim(),
      author: author.trim(),
      year: year ? parseInt(year) : books[bookIndex].year,
      stock: stock !== undefined ? parseInt(stock) : books[bookIndex].stock,
      category: category ? category.trim() : books[bookIndex].category,
      cover: cover !== undefined ? cover : books[bookIndex].cover,
      updatedAt: new Date().toISOString(),
    };

    books[bookIndex] = updatedBook;
    const saved = saveBooksToStorage(books);

    if (saved) {
      return { success: true, message: "Buku berhasil diperbarui!", data: updatedBook };
    } else {
      return { success: false, message: "Gagal menyimpan perubahan!" };
    }
  } catch (error) {
    console.error("Error updateBook:", error);
    return { success: false, message: "Gagal update buku: " + error.message };
  }
}

function deleteBook(id) {
  try {
    if (!id) {
      return { success: false, message: "ID buku tidak valid!" };
    }

    const books = getBooksFromStorage();
    const filteredBooks = books.filter((b) => b.id !== id);

    if (books.length === filteredBooks.length) {
      return { success: false, message: "Buku tidak ditemukan!" };
    }

    const saved = saveBooksToStorage(filteredBooks);

    if (saved) {
      return { success: true, message: "Buku berhasil dihapus!" };
    } else {
      return { success: false, message: "Gagal menghapus buku!" };
    }
  } catch (error) {
    console.error("Error deleteBook:", error);
    return { success: false, message: "Gagal menghapus buku: " + error.message };
  }
}

// ========================================
// MAIN COMPONENT
// ========================================

export default function AdminDashboard() {
  const SAMPLE = [
    { id: "B001", title: "It Ends With Us", author: "Colleen Hoover", year: 2016, stock: 10, category: "Romansa", penerbit: "Gramedia Pustaka Utama", deskripsi: "Novel tentang cinta, kekerasan, dan keberanian", cover: "/images/it ends.png.jpg" },
    { id: "B002", title: "The Thorn Birds", author: "Colleen McCullough", year: 1977, stock: 8, category: "Romansa", penerbit: "Gramedia Utama", deskripsi: "Kisah cinta epik lintas generasi", cover: "/images/the thorn.png.jpg" },
    { id: "B003", title: "The Wedding Date", author: "Jasmine Guillory", year: 2018, stock: 10, category: "Romansa", penerbit: "Elexmedia", deskripsi: "Roman komedi kontemporer", cover: "/images/wedding.png.jpg" },
    { id: "B004", title: "Delta of Venus", author: "Anais Nin", year: 1977, stock: 10, category: "Romansa", penerbit: "Elexmedia", deskripsi: "Kumpulan cerita erotis", cover: "/images/anais.png.jpg" },
    { id: "B005", title: "Laskar Pelangi", author: "Andrea Hirata", year: 2005, stock: 5, category: "Fiksi", penerbit: "Bentang Pustaka", deskripsi: "Novel tentang perjuangan anak-anak di Belitung", cover: "/images/laskar pelangin.png.jpg" },
    { id: "B006", title: "Bumi Manusia", author: "Pramoedya Ananta Toer", year: 1980, stock: 9, category: "Fiksi", penerbit: "Hasta Mitra", deskripsi: "Novel sejarah tentang kehidupan di masa kolonial", cover: "/images/prmadoedya.png.jpg" },
    { id: "B007", title: "Dasar-dasar Algoritma", author: "Rinaldi Munir", year: 2020, stock: 3, category: "Teknologi", penerbit: "Informatika", deskripsi: "Buku panduan algoritma dan pemrograman", cover: "/images/algoritma.png.jpg" },
    { id: "B008", title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling", year: 2001, stock: 8, category: "Fiksi", penerbit: "Gramedia", deskripsi: "Novel fantasi tentang petualangan penyihir muda", cover: "/images/harry potter.png.jpg" },
    { id: "B009", title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", year: 2014, stock: 8, category: "Non Fiksi", penerbit: "Penguin", deskripsi: "Sejarah evolusi manusia dari zaman batu hingga modern", cover: "/images/a brief.png.jpg" },
    { id: "B010", title: "Atomic Habits", author: "James Clear", year: 2019, stock: 6, category: "Non Fiksi", penerbit: "Gramedia Pustaka Utama", deskripsi: "Panduan praktis membangun kebiasaan baik dan menghilangkan kebiasaan buruk", cover: "/images/atomic.png.jpg" },
    { id: "B011", title: "Elon Musk: Tesla, SpaceX, and the Quest for a Fantastic Future", author: "Ashlee Vance", year: 2015, stock: 8, category: "Biografi", penerbit: "Bentang Pustaka", deskripsi: "Biografi lengkap tentang perjalanan hidup Elon Musk", cover: "/images/elon musik .png.jpg" },
    { id: "B012", title: "Dilan: Dia adalah Dilanku Tahun 1990", author: "Pidi Baiq", year: 2014, stock: 4, category: "Novel Remaja", penerbit: "DAR! Mizan", deskripsi: "Novel romantis tentang kisah cinta remaja di tahun 1990-an", cover: "/images/dilan.png.jpg" },
    { id: "B013", title: "A Brief History of Time", author: "Stephen Hawking", year: 1998, stock: 9, category: "Sains", penerbit: "Gramedia", deskripsi: "Penjelasan tentang alam semesta, lubang hitam, dan teori fisika", cover: "/images/a brief.png.jpg" },
    { id: "B014", title: "Different", author: "Kadek Pingetania", year: 2017, stock: 7, category: "Novel Remaja", penerbit: "Grasindo", deskripsi: "Kisah Karel Antonio yang dingin dan berandal, dan Kiara Ifania yang polos dan enerjik", cover: "/images/diffent.png.jpg" },
    { id: "B015", title: "The Selection", author: "Kiera Cass", year: 2012, stock: 10, category: "Novel Remaja", penerbit: "HarperCollins", deskripsi: "Kompetisi untuk menjadi putri", cover: "/images/kiera cass.png.jpg" }
  ];

  const router = useRouter();
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [stats, setStats] = useState({ total: 0, categories: {} });
  const [filterCategory, setFilterCategory] = useState("All");
  const [sortBy, setSortBy] = useState("title");
  const [kategoriBuku, setKategoriBuku] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [peminjamanStats, setPeminjamanStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0
  });

  const [form, setForm] = useState({
    id: "",
    title: "",
    author: "",
    year: "",
    stock: "",
    category: "",
    cover: "",
  });

  const [coverPreview, setCoverPreview] = useState("");

  // Load books on mount
  useEffect(() => {
    const loadedBooks = getAllBooks();
    if (loadedBooks.length === 0) {
      saveBooksToStorage(SAMPLE);
      setBooks(SAMPLE);
    } else {
      setBooks(loadedBooks);
    }
  }, []);

  // Load kategori dari database
  useEffect(() => {
    async function fetchKategori() {
      try {
        const response = await fetch('/api?action=get-kategori');
        const result = await response.json();
        
        if (result.success) {
          setKategoriBuku(result.data);
          console.log('âœ… Kategori berhasil dimuat dari database');
        } else {
          // Fallback ke data hardcoded jika database gagal (tanpa error log)
          setKategoriBuku([
            { id: 1, nama_kategori: "Fiksi" },
            { id: 2, nama_kategori: "Non Fiksi" },
            { id: 3, nama_kategori: "Teknologi" },
            { id: 4, nama_kategori: "Sejarah" },
            { id: 5, nama_kategori: "Sains" },
            { id: 6, nama_kategori: "Biografi" },
            { id: 7, nama_kategori: "Romansa" },
            { id: 8, nama_kategori: "Novel Remaja" }
          ]);
          console.log('â„¹ï¸ Menggunakan data kategori default (database belum terkoneksi)');
        }
      } catch (error) {
        // Fallback ke data hardcoded jika fetch error (tanpa error log)
        setKategoriBuku([
          { id: 1, nama_kategori: "Fiksi" },
          { id: 2, nama_kategori: "Non Fiksi" },
          { id: 3, nama_kategori: "Teknologi" },
          { id: 4, nama_kategori: "Sejarah" },
          { id: 5, nama_kategori: "Sains" },
          { id: 6, nama_kategori: "Biografi" },
          { id: 7, nama_kategori: "Romansa" },
          { id: 8, nama_kategori: "Novel Remaja" }
        ]);
        console.log('â„¹ï¸ Menggunakan data kategori default (database belum terkoneksi)');
      }
    }
    
    fetchKategori();
  }, []);

  // Load peminjaman stats dari database
  useEffect(() => {
    async function fetchPeminjamanStats() {
      try {
        const response = await fetch('/api?action=get-peminjaman');
        const result = await response.json();
        
        if (result.success) {
          const data = result.data;
          const stats = {
            total: data.length,
            pending: data.filter(p => p.status === 'pending').length,
            approved: data.filter(p => p.status === 'approved').length,
            rejected: data.filter(p => p.status === 'rejected').length
          };
          setPeminjamanStats(stats);
          console.log('✅ Stats peminjaman berhasil dimuat');
        }
      } catch (error) {
        console.log('ℹ️ Belum ada data peminjaman');
      }
    }
    
    fetchPeminjamanStats();
    
    // Refresh setiap 30 detik
    const interval = setInterval(fetchPeminjamanStats, 30000);
    return () => clearInterval(interval);
  }, []);

  // Update stats when books change
  useEffect(() => {
    const categories = books.reduce((acc, b) => {
      acc[b.category] = (acc[b.category] || 0) + 1;
      return acc;
    }, {});
    setStats({ total: books.length, categories });
  }, [books]);

  const categories = useMemo(() => {
    const set = new Set(books.map((b) => b.category));
    return ["All", ...Array.from(set)];
  }, [books]);

  const visible = useMemo(() => {
    let arr = books.slice();
    if (filterCategory !== "All")
      arr = arr.filter((b) => b.category === filterCategory);

    if (query.trim()) {
      const q = query.toLowerCase();
      arr = arr.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.id.toLowerCase().includes(q)
      );
    }

    if (sortBy === "title") arr.sort((a, b) => a.title.localeCompare(b.title));
    else if (sortBy === "year") arr.sort((a, b) => b.year - a.year);
    else if (sortBy === "stock") arr.sort((a, b) => b.stock - a.stock);

    return arr;
  }, [books, query, filterCategory, sortBy]);

  function openAdd() {
    setSelected(null);
    setForm({
      id: "",
      title: "",
      author: "",
      year: new Date().getFullYear(),
      stock: 1,
      category: "",
      cover: "",
    });
    setCoverPreview("");
    setShowForm(true);
  }

  function openEdit(book) {
    setSelected(book.id);
    setForm({ ...book });
    setCoverPreview(book.cover || "");
    setShowForm(true);
  }

  function handleCoverChange(e) {
    const file = e.target.files?.[0];
    if (file) {
      // Validasi file
      if (!file.type.startsWith('image/')) {
        alert('File harus berupa gambar!');
        return;
      }
      
      // Validasi ukuran (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Ukuran file maksimal 5MB!');
        return;
      }

      // Convert to base64 untuk preview dan penyimpanan
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setCoverPreview(base64String);
        setForm((s) => ({ ...s, cover: base64String }));
      };
      reader.readAsDataURL(file);
    }
  }

  function handleRemoveCover() {
    setCoverPreview("");
    setForm((s) => ({ ...s, cover: "" }));
  }

  function handleSaveForm() {
    if (selected) {
      // Update existing book
      const result = updateBook({
        id: selected,
        title: form.title,
        author: form.author,
        year: form.year,
        stock: form.stock,
        category: form.category,
        cover: form.cover,
      });

      if (result.success) {
        setBooks(getAllBooks());
        setShowForm(false);
        alert(result.message);
      } else {
        alert(result.message);
      }
    } else {
      // Add new book
      const result = addBook({
        title: form.title,
        author: form.author,
        year: form.year,
        stock: form.stock,
        category: form.category,
        cover: form.cover,
      });

      if (result.success) {
        setBooks(getAllBooks());
        setShowForm(false);
        alert(result.message);
      } else {
        alert(result.message);
      }
    }
  }

  function handleRemoveBook(id) {
    if (!confirm("Hapus buku ini?")) return;

    const result = deleteBook(id);
    if (result.success) {
      setBooks(getAllBooks());
      alert(result.message);
    } else {
      alert(result.message);
    }
  }

  function adjustStock(id, delta) {
    const book = books.find((b) => b.id === id);
    if (!book) return;

    const newStock = Math.max(0, book.stock + delta);
    const result = updateBook({
      id: book.id,
      title: book.title,
      author: book.author,
      year: book.year,
      stock: newStock,
      category: book.category,
    });

    if (result.success) {
      setBooks(getAllBooks());
    }
  }

  const totalStock = books.reduce((sum, b) => sum + b.stock, 0);

  const handleLogout = () => {
    if (confirm('Apakah Anda yakin ingin logout?')) {
      localStorage.removeItem('user');
      router.push('/');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-indigo-200 shadow-xl transition-all duration-300 flex flex-col fixed h-screen z-50`}>
        {/* Sidebar Header */}
        <div className="p-4 border-b border-indigo-200">
          <div className="flex items-center justify-between">
            {isSidebarOpen && (
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2 rounded-lg">
                  <Library className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-indigo-900">Perpustakaan</h2>
                  <p className="text-xs text-indigo-600">Admin Panel</p>
                </div>
              </div>
            )}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg hover:bg-indigo-50 transition-colors"
            >
              <Menu className="w-5 h-5 text-indigo-600" />
            </button>
          </div>
        </div>

        {/* Sidebar Menu */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {/* Dashboard - Active */}
          <div className="p-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg shadow-md">
            <div className="flex items-center gap-3">
              <Home className="w-5 h-5" />
              {isSidebarOpen && <span className="font-medium">Dashboard</span>}
            </div>
          </div>

          {/* Pengajuan Verifikasi */}
          <Link href="/admin/verifikasi">
            <div className="p-3 rounded-lg hover:bg-indigo-50 transition-colors cursor-pointer group">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-indigo-600 group-hover:text-indigo-700" />
                {isSidebarOpen && (
                  <span className="text-indigo-700 group-hover:text-indigo-800 font-medium">
                    Pengajuan Verifikasi
                  </span>
                )}
              </div>
            </div>
          </Link>

          {/* Kelola Buku */}
          <Link href="/kelola-buku">
            <div className="p-3 rounded-lg hover:bg-indigo-50 transition-colors cursor-pointer group">
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-indigo-600 group-hover:text-indigo-700" />
                {isSidebarOpen && (
                  <span className="text-indigo-700 group-hover:text-indigo-800 font-medium">
                    Kelola Buku
                  </span>
                )}
              </div>
            </div>
          </Link>
        </nav>

        {/* Sidebar Footer - Logout */}
        <div className="p-4 border-t border-indigo-200">
          <button
            onClick={handleLogout}
            className="w-full p-3 rounded-lg bg-red-50 hover:bg-red-100 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <LogOut className="w-5 h-5 text-red-600" />
              {isSidebarOpen && (
                <span className="text-red-600 font-medium">Logout</span>
              )}
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`flex-1 ${isSidebarOpen ? 'ml-64' : 'ml-20'} transition-all duration-300`}>
        {/* Header */}
        <header className="bg-white border-b border-indigo-200 shadow-sm sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2 rounded-lg">
                  <Library className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Dashboard Admin</h1>
                  <p className="text-sm text-indigo-600">Sistem Manajemen Perpustakaan</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                  if (confirm('Reset semua data buku ke data default (15 buku)?')) {
                    localStorage.removeItem(STORAGE_KEY);
                    saveBooksToStorage(SAMPLE);
                    setBooks(SAMPLE);
                    alert('âœ… Data berhasil direset! 15 buku baru telah dimuat.');
                  }
                }}
                className="px-4 py-2 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg transition-colors text-sm font-medium"
              >
                Reset Data
              </button>
              <button 
                onClick={() => {
                  if (confirm('Keluar dari dashboard admin?')) {
                    // Clear any admin session data
                    localStorage.removeItem('admin_session');
                    // Redirect ke halaman login
                    window.location.href = '/';
                  }
                }}
                className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors text-sm font-medium flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Sign Out
              </button>
            </div>
          </div>
        </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Stats Cards - Buku */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-indigo-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-indigo-600">Total Buku</p>
                <p className="text-3xl font-bold text-indigo-900 mt-2">{stats.total}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <BookOpen className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-indigo-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-indigo-600">Total Stok</p>
                <p className="text-3xl font-bold text-indigo-900 mt-2">{totalStock}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-indigo-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-indigo-600">Kategori</p>
                <p className="text-3xl font-bold text-indigo-900 mt-2">
                  {Object.keys(stats.categories).length}
                </p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <Tag className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl shadow-sm p-6 text-white">
            <p className="text-sm font-medium text-blue-100 mb-3">Aksi Cepat</p>
            <button
              onClick={openAdd}
              className="w-full bg-white text-indigo-600 hover:bg-indigo-100 px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Tambah Buku
            </button>
          </div>
        </div>

        {/* Stats Cards - Peminjaman */}
        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold mb-1">📚 Statistik Peminjaman Buku</h3>
              <p className="text-cyan-100 text-sm">Data peminjaman real-time dari sistem</p>
            </div>
            <Link href="/admin/verifikasi">
              <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Lihat Semua
              </button>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-lg">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{peminjamanStats.total}</p>
                  <p className="text-xs text-cyan-100">Total Peminjaman</p>
                </div>
              </div>
            </div>

            <div className="bg-yellow-500/20 backdrop-blur-sm rounded-lg p-4 border border-yellow-400/30">
              <div className="flex items-center gap-3">
                <div className="bg-yellow-400/30 p-2 rounded-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-2xl font-bold">{peminjamanStats.pending}</p>
                  <p className="text-xs text-cyan-100">Menunggu Persetujuan</p>
                </div>
              </div>
            </div>

            <div className="bg-green-500/20 backdrop-blur-sm rounded-lg p-4 border border-green-400/30">
              <div className="flex items-center gap-3">
                <div className="bg-green-400/30 p-2 rounded-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-2xl font-bold">{peminjamanStats.approved}</p>
                  <p className="text-xs text-cyan-100">Disetujui</p>
                </div>
              </div>
            </div>

            <div className="bg-red-500/20 backdrop-blur-sm rounded-lg p-4 border border-red-400/30">
              <div className="flex items-center gap-3">
                <div className="bg-red-400/30 p-2 rounded-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-2xl font-bold">{peminjamanStats.rejected}</p>
                  <p className="text-xs text-cyan-100">Ditolak</p>
                </div>
              </div>
            </div>
          </div>

          {peminjamanStats.pending > 0 && (
            <div className="mt-4 bg-yellow-500/20 backdrop-blur-sm border border-yellow-400/30 rounded-lg p-3 flex items-center gap-3">
              <svg className="w-5 h-5 text-yellow-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="text-sm font-medium">
                Ada <span className="font-bold">{peminjamanStats.pending}</span> peminjaman yang menunggu persetujuan Anda!
              </p>
            </div>
          )}
        </div>

        {/* Category Stats */}
        {Object.keys(stats.categories).length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-indigo-100 p-6">
            <h3 className="text-lg font-semibold text-indigo-900 mb-4">Distribusi Kategori</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(stats.categories).map(([k, v]) => (
                <div key={k} className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                  <p className="text-sm text-indigo-600">{k}</p>
                  <p className="text-2xl font-bold text-indigo-900 mt-1">{v}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-sm border border-indigo-100 p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari judul, penulis, atau ID buku..."
                className="w-full pl-10 pr-4 py-3 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-3 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === "All" ? "Semua Kategori" : c}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
            >
              <option value="title">Urut: Judul</option>
              <option value="year">Urut: Tahun</option>
              <option value="stock">Urut: Stok</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm border border-indigo-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-indigo-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-indigo-600 uppercase tracking-wider">Cover</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-indigo-600 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-indigo-600 uppercase tracking-wider">Judul</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-indigo-600 uppercase tracking-wider">Penulis</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-indigo-600 uppercase tracking-wider">Tahun</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-indigo-600 uppercase tracking-wider">Kategori</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-indigo-600 uppercase tracking-wider">Stok</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-indigo-600 uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center">
                      <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                      <p className="text-indigo-600 font-medium">Tidak ada buku ditemukan</p>
                      <p className="text-indigo-400 text-sm mt-1">Coba ubah filter atau tambah buku baru</p>
                    </td>
                  </tr>
                )}

                {visible.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      {b.cover ? (
                        <img
                          src={b.cover}
                          alt={b.title}
                          className="w-12 h-16 object-cover rounded border border-indigo-100 shadow-sm"
                        />
                      ) : (
                        <div className="w-12 h-16 bg-indigo-100 rounded border border-indigo-100 flex items-center justify-center">
                          <ImageIcon className="w-6 h-6 text-indigo-400" />
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm font-medium text-indigo-700">{b.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-indigo-900">{b.title}</p>
                    </td>
                    <td className="px-6 py-4 text-indigo-600">{b.author}</td>
                    <td className="px-6 py-4 text-indigo-600">{b.year}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {b.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => adjustStock(b.id, -1)}
                          className="w-7 h-7 flex items-center justify-center bg-indigo-100 hover:bg-indigo-200 rounded border border-indigo-200 text-indigo-700 transition-colors"
                        >
                          âˆ’
                        </button>
                        <span className="w-10 text-center font-semibold text-indigo-900">{b.stock}</span>
                        <button
                          onClick={() => adjustStock(b.id, +1)}
                          className="w-7 h-7 flex items-center justify-center bg-indigo-100 hover:bg-indigo-200 rounded border border-indigo-200 text-indigo-700 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openEdit(b)}
                          className="p-2 bg-amber-100 hover:bg-amber-200 text-amber-700 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleRemoveBook(b.id)}
                          className="p-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                {selected ? "Edit Buku" : "Tambah Buku Baru"}
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-white hover:bg-white/20 rounded-lg p-1 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Upload Cover Buku */}
              <div>
                <label className="block text-sm font-medium text-indigo-700 mb-2">Cover Buku</label>
                <div className="flex flex-col md:flex-row gap-4">
                  {/* Preview Area */}
                  <div className="flex-shrink-0">
                    {coverPreview ? (
                      <div className="relative w-32 h-44 rounded-lg overflow-hidden border-2 border-indigo-100 shadow-sm group">
                        <img
                          src={coverPreview}
                          alt="Cover Preview"
                          className="w-full h-full object-cover"
                        />
                        <button
                          onClick={handleRemoveCover}
                          className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                        >
                          <X className="w-6 h-6 text-white" />
                        </button>
                      </div>
                    ) : (
                      <div className="w-32 h-44 rounded-lg border-2 border-dashed border-indigo-200 bg-slate-50 flex flex-col items-center justify-center text-indigo-400">
                        <ImageIcon className="w-8 h-8 mb-2" />
                        <span className="text-xs">No Cover</span>
                      </div>
                    )}
                  </div>

                  {/* Upload Button */}
                  <div className="flex-1 flex flex-col justify-center">
                    <label className="cursor-pointer">
                      <div className="border-2 border-dashed border-blue-300 bg-indigo-100 hover:bg-blue-100 rounded-lg p-6 transition-colors text-center">
                        <Upload className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                        <p className="text-sm font-medium text-indigo-600 mb-1">
                          {coverPreview ? "Ganti Cover" : "Upload Cover Buku"}
                        </p>
                        <p className="text-xs text-indigo-600">
                          PNG, JPG, JPEG (Max 5MB)
                        </p>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleCoverChange}
                        className="hidden"
                      />
                    </label>
                    {coverPreview && (
                      <button
                        onClick={handleRemoveCover}
                        className="mt-2 text-xs text-red-600 hover:text-red-700 font-medium"
                      >
                        Hapus Cover
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-indigo-100 pt-5"></div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-indigo-700 mb-2">Kategori *</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((s) => ({ ...s, category: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
                    required
                  >
                    <option value="">-- Pilih Kategori --</option>
                    {kategoriBuku.map((kat) => (
                      <option key={kat.id} value={kat.nama_kategori}>
                        {kat.nama_kategori}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-indigo-600 mt-1">
                    {kategoriBuku.length > 0 ? `${kategoriBuku.length} kategori tersedia` : 'Memuat kategori...'}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-indigo-700 mb-2">Tahun Terbit</label>
                  <input
                    type="number"
                    value={form.year}
                    onChange={(e) => setForm((s) => ({ ...s, year: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="2024"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-indigo-700 mb-2">Judul Buku *</label>
                <input
                  value={form.title}
                  onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))}
                  className="w-full px-4 py-2.5 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Masukkan judul buku"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-indigo-700 mb-2">Penulis *</label>
                  <input
                    value={form.author}
                    onChange={(e) => setForm((s) => ({ ...s, author: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Nama penulis"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-indigo-700 mb-2">Stok</label>
                  <input
                    type="number"
                    value={form.stock}
                    onChange={(e) => setForm((s) => ({ ...s, stock: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="1"
                    min="0"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-indigo-100">
                <button
                  onClick={() => setShowForm(false)}
                  className="px-5 py-2.5 bg-indigo-100 hover:bg-indigo-200 text-indigo-700 rounded-lg font-medium transition-colors"
                >
                  Batal
                </button>
                <button
                  onClick={handleSaveForm}
                  className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg font-medium transition-all shadow-sm hover:shadow"
                >
                  {selected ? "Simpan Perubahan" : "Tambah Buku"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
