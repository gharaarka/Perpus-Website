"use client";

import { useState } from 'react';
import { Search, BookOpen, ArrowRight, Sparkles } from 'lucide-react';

export default function DashboardSiswa() {
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredBook, setHoveredBook] = useState(null);

  const books = [
    {
      id: 1,
      title: "Laskar Pelangi",
      author: "Andrea Hirata",
      color: "from-pink-500 to-purple-600",
      category: "Fiksi"
    },
    {
      id: 2,
      title: "Bumi Manusia",
      author: "Pramoedya Ananta Toer",
      color: "from-amber-500 to-orange-600",
      category: "Fiksi"
    },
    {
      id: 3,
      title: "Dasar-dasar Algoritma",
      author: "Rinaldi Munir",
      color: "from-teal-500 to-blue-600",
      category: "Teknologi"
    },
    {
      id: 4,
      title: "Harry Potter and the Philosopher's Stone",
      author: "J.K. Rowling",
      color: "from-red-600 to-orange-600",
      category: "Fiksi"
    },
    {
      id: 5,
      title: "Atomic Habits",
      author: "James Clear",
      color: "from-gray-700 to-gray-900",
      category: "Non Fiksi"
    },
    {
      id: 6,
      title: "Dilan: Dia adalah Dilanku Tahun 1990",
      author: "Pidi Baiq",
      color: "from-blue-500 to-indigo-600",
      category: "Novel Remaja"
    },
    {
      id: 7,
      title: "It Ends With Us",
      author: "Colleen Hoover",
      color: "from-purple-400 to-pink-400",
      category: "Romansa"
    },
    {
      id: 8,
      title: "Elon Musk: Tesla, SpaceX",
      author: "Ashlee Vance",
      color: "from-green-500 to-teal-600",
      category: "Biografi"
    }
  ];

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header with Logo */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="bg-white rounded-3xl p-6 shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <svg className="w-24 h-24 md:w-32 md:h-32" viewBox="0 0 100 100" fill="none">
                <path d="M25 25 L25 75 L50 70 L50 20 Z" fill="#EF4444" />
                <path d="M50 20 L50 70 L75 75 L75 25 Z" fill="#F97316" />
                <path d="M20 70 L30 75 L50 72 L70 75 L80 70 L80 78 L50 80 L20 78 Z" fill="#06B6D4" />
                <path d="M50 72 L50 80" stroke="#06B6D4" strokeWidth="2" />
                <path d="M20 70 L30 75 L30 82 L20 78 Z" fill="#0891B2" />
                <path d="M70 75 L80 70 L80 78 L70 82 Z" fill="#0891B2" />
              </svg>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 flex items-center justify-center gap-3">
            <BookOpen className="w-10 h-10" />
            Perpustakaan Digital
          </h1>
          <p className="text-blue-200 text-lg">Temukan buku favoritmu dan mulai membaca</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8 max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Cari buku berdasarkan judul atau penulis..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-3 gap-4 mb-12 max-w-4xl mx-auto">
          <a 
            href="/our-books" 
            className="group relative bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-center py-5 px-6 rounded-2xl shadow-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-3"
          >
            <Sparkles className="w-5 h-5" />
            Mulai Menjelajah
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a 
            href="/my-loans" 
            className="group bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white text-center py-5 px-6 rounded-2xl shadow-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-3"
          >
            <BookOpen className="w-5 h-5" />
            Peminjaman Saya
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a 
            href="/register" 
            className="group bg-white hover:bg-gray-50 text-gray-800 text-center py-5 px-6 rounded-2xl shadow-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-3"
          >
            <BookOpen className="w-5 h-5" />
            Daftar Sekarang
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Books Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
              <BookOpen className="w-7 h-7" />
              Koleksi Populer
            </h2>
            <a 
              href="/all-books"
              className="text-blue-300 hover:text-white font-semibold flex items-center gap-2 transition-colors"
            >
              Lihat Semua
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Books Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {filteredBooks.map((book) => (
              <div 
                key={book.id} 
                className="group cursor-pointer"
                onMouseEnter={() => setHoveredBook(book.id)}
                onMouseLeave={() => setHoveredBook(null)}
              >
                <div className={`bg-gradient-to-br ${book.color} rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl relative`}>
                  <div className="aspect-[3/4] flex flex-col items-center justify-center p-4 relative">
                    {/* Category Badge */}
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-700">
                      {book.category}
                    </div>
                    
                    <div className="w-full h-full bg-white/20 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center p-4 transition-all duration-300 group-hover:bg-white/30">
                      <BookOpen className="w-12 h-12 md:w-16 md:h-16 text-white mb-3 opacity-80" />
                      <span className="text-white font-bold text-center text-sm md:text-base leading-tight">
                        {book.title}
                      </span>
                      
                      {/* Hover Overlay */}
                      {hoveredBook === book.id && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm rounded-xl transition-all duration-300">
                          <button className="bg-white text-gray-800 px-4 py-2 rounded-full font-semibold text-sm hover:bg-gray-100 transition-colors flex items-center gap-2">
                            <BookOpen className="w-4 h-4" />
                            Baca
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Book Info */}
                <div className="mt-3 text-center">
                  <p className="text-white font-semibold text-sm md:text-base mb-1">
                    {book.title}
                  </p>
                  <p className="text-blue-200 text-xs md:text-sm">
                    {book.author}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredBooks.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-white/50 mx-auto mb-4" />
              <p className="text-white text-lg">Tidak ada buku yang ditemukan</p>
              <p className="text-blue-200">Coba kata kunci lain</p>
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-center">
          <div className="inline-block bg-white/10 backdrop-blur-md rounded-2xl px-6 py-4 border border-white/20">
            <p className="text-white font-semibold mb-1">📚 {books.length}+ Buku Tersedia</p>
            <p className="text-blue-200 text-sm">Koleksi terus bertambah setiap minggu</p>
          </div>
        </div>
      </div>
    </div>
  );
}