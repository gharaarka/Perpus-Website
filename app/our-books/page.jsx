"use client";

import { useState, useMemo, useCallback, memo } from 'react';

// SearchBar Component - Memoized to prevent re-render
const SearchBar = memo(({ searchQuery, onSearchChange, onClear }) => {
  return (
    <div className="bg-indigo-700 px-8 pb-8">
      <div className="max-w-4xl mx-auto">
        <form onSubmit={(e) => e.preventDefault()} className="bg-white rounded-full px-6 py-4 shadow-lg flex items-center">
          <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search books by title or author..."
            value={searchQuery}
            onChange={onSearchChange}
            className="flex-1 outline-none text-gray-700 bg-transparent"
            autoComplete="off"
            autoFocus={false}
            id="search-input"
            name="search"
          />
          {searchQuery && (
            <button
              onClick={onClear}
              className="ml-2 text-gray-400 hover:text-gray-600 transition-colors"
              type="button"
              tabIndex={-1}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </form>
      </div>
    </div>
  );
});

SearchBar.displayName = 'SearchBar';

// Data buku
const allBooks = [
  { id: 1, title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling", category: "Fiksi", description: "Petualangan magis dimulai di Hogwarts", year: 1997, img: "/images/harry potter.png.jpg" },
  { id: 2, title: "Bumi Manusia", author: "Pramoedya Ananta Toer", category: "Fiksi", description: "Kisah epik Indonesia di masa kolonial", year: 1980, img: "/images/prmadoedya.png.jpg" },
  { id: 3, title: "It Ends With Us", author: "Colleen Hoover", category: "Romansa", description: "Kisah cinta, kekerasan, dan keberanian", year: 2016, img: "/images/it ends.png.jpg" },
  { id: 4, title: "Atomic Habits", author: "James Clear", category: "Non Fiksi", description: "Perubahan kecil, hasil luar biasa", year: 2018, img: "/images/atomic.png.jpg" },
  { id: 5, title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", category: "Sejarah", description: "Sejarah singkat umat manusia", year: 2011, img: "/images/a brief.png.jpg" },
  { id: 6, title: "The Thorn Birds", author: "Colleen McCullough", category: "Romansa", description: "Saga keluarga yang epik", year: 1977, img: "/images/the thorn.png.jpg" },
  { id: 7, title: "Delta of Venus", author: "Anais Nin", category: "Romansa", description: "Kumpulan cerita erotis", year: 1977, img: "/images/anais.png.jpg" },
  { id: 8, title: "Dasar-dasar Algoritma", author: "Rinaldi Munir", category: "Teknologi", description: "Panduan komprehensif algoritma pemrograman", year: 2020, img: "/images/algoritma.png.jpg" },
  { id: 9, title: "The Selection", author: "Kiera Cass", category: "Novel Remaja", description: "Kompetisi untuk menjadi putri", year: 2012, img: "/images/kiera cass.png.jpg" },
  { id: 10, title: "Different", author: "Kadek Pingetania", category: "Novel Remaja", description: "Kisah Karel yang dingin dan Kiara yang enerjik", year: 2017, img: "/images/diffent.png.jpg" },
  { id: 11, title: "The Wedding Date", author: "Jasmine Guillory", category: "Romansa", description: "Roman komedi kontemporer", year: 2018, img: "/images/wedding.png.jpg" },
  { id: 12, title: "Pengantin Remaja", author: "Mawar Segar", category: "Novel Remaja", description: "Kisah pernikahan di usia muda", year: 2010, img: "/images/pengantin remaja.png.jpg" },
  { id: 13, title: "Laskar Pelangi", author: "Andrea Hirata", category: "Fiksi", description: "Perjuangan anak-anak di Belitung", year: 2005, img: "/images/laskar pelangin.png.jpg" },
  { id: 14, title: "Dilan: Dia adalah Dilanku Tahun 1990", author: "Pidi Baiq", category: "Novel Remaja", description: "Kisah cinta remaja di tahun 1990-an", year: 2014, img: "/images/dilan.png.jpg" },
  { id: 15, title: "Elon Musk: Tesla, SpaceX, and the Quest for a Fantastic Future", author: "Ashlee Vance", category: "Biografi", description: "Biografi lengkap perjalanan hidup Elon Musk", year: 2015, img: "/images/elon musik .png.jpg" }
];

export default function LibraryApp() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState([]);
  const [collections, setCollections] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);

  // Handle search change (memoized)
  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value);
  }, []);

  // Handle clear search (memoized)
  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  // Filter books based on search (memoized to prevent unnecessary re-renders)
  const filteredBooks = useMemo(() => 
    allBooks.filter(book =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase())
    ),
    [searchQuery]
  );

  // Toggle wishlist (memoized)
  const toggleWishlist = useCallback((bookId) => {
    setWishlist(prev =>
      prev.includes(bookId)
        ? prev.filter(id => id !== bookId)
        : [...prev, bookId]
    );
  }, []);

  // Toggle collection (memoized)
  const toggleCollection = useCallback((bookId) => {
    setCollections(prev =>
      prev.includes(bookId)
        ? prev.filter(id => id !== bookId)
        : [...prev, bookId]
    );
  }, []);

  // Handle Logout
  const handleLogout = useCallback(() => {
    const confirmed = confirm("Are you sure you want to logout?");
    if (confirmed) {
      // Clear any saved data
      localStorage.removeItem("userProfile");
      localStorage.removeItem("wishlist");
      localStorage.removeItem("collections");
      
      // Redirect to login/home page
      window.location.href = '/';
    }
  }, []);

  // Sidebar Component
  const Sidebar = () => (
    <div className="fixed left-0 top-0 h-full w-64 bg-indigo-700 shadow-xl z-50 flex flex-col">
      {/* Header Sidebar */}
      <div className="p-6 border-b-2 border-indigo-600">
        <div className="flex items-center gap-3 mb-2">
          <svg className="w-8 h-8 text-cyan-400" viewBox="0 0 100 80" fill="none">
            <path d="M20 10 L20 70 L50 65 L80 70 L80 10 L50 15 Z" fill="currentColor" />
          </svg>
          <h2 className="text-white text-xl font-bold">Library</h2>
        </div>
        <p className="text-cyan-300 text-xs">Digital Book Collection</p>
      </div>

      {/* Menu Items */}
      <div className="p-4 flex-1 overflow-y-auto">
        <div className="space-y-2">
          <button
            onClick={() => setCurrentPage('landing')}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-all ${
              currentPage === 'landing'
                ? 'bg-white text-indigo-700 shadow-md'
                : 'text-white hover:bg-indigo-600'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="font-medium">Home</span>
          </button>

          <button
            onClick={() => setCurrentPage('wishlist')}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-all ${
              currentPage === 'wishlist'
                ? 'bg-white text-indigo-700 shadow-md'
                : 'text-white hover:bg-indigo-600'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span className="font-medium">Wishlist</span>
            {wishlist.length > 0 && (
              <span className="ml-auto bg-pink-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setCurrentPage('collections')}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-all ${
              currentPage === 'collections'
                ? 'bg-white text-indigo-700 shadow-md'
                : 'text-white hover:bg-indigo-600'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            <span className="font-medium">Collections</span>
            {collections.length > 0 && (
              <span className="ml-auto bg-green-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                {collections.length}
              </span>
            )}
          </button>

          <button
            onClick={() => window.location.href = '/my-loans'}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-all text-white hover:bg-indigo-600 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/30"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            <span className="font-medium">Peminjaman Saya</span>
            <svg className="w-4 h-4 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button
            onClick={() => window.location.href = '/personal-details'}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-all text-white hover:bg-indigo-600"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="font-medium">Profile</span>
          </button>
        </div>
      </div>

      {/* Logout Button at Bottom */}
      <div className="p-4 border-t border-indigo-600">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-all bg-red-500 hover:bg-red-600 text-white"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );

  // Book Card Component
  const BookCard = ({ book, showActions = true }) => (
    <div className="group">
      <div 
        className="rounded-lg shadow-xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer bg-white"
        onClick={() => setSelectedBook(book)}
      >
        <div className="aspect-[2/3] relative">
          <img 
            src={book.img} 
            alt={book.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="mt-3 text-white text-sm">
        <p className="font-semibold truncate">{book.title}</p>
        <p className="text-indigo-200 text-xs truncate">{book.author}</p>
        {showActions && (
          <div className="flex gap-2 mt-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                window.location.href = `/borrow?book=${encodeURIComponent(book.title)}`;
              }}
              className="flex-1 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white text-xs px-4 py-2 rounded-full transition-all font-semibold shadow-md hover:shadow-lg flex items-center justify-center gap-1"
              title="Ajukan peminjaman buku ini"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Pinjam
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist(book.id);
              }}
              className={`px-3 py-2 rounded-full transition-all shadow-md hover:shadow-lg ${
                wishlist.includes(book.id)
                  ? 'bg-pink-500 hover:bg-pink-600 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white'
              }`}
              title={wishlist.includes(book.id) ? 'Hapus dari wishlist' : 'Tambah ke wishlist'}
            >
              ♥
            </button>
          </div>
        )}
      </div>
    </div>
  );

  // Book Detail Modal
  const BookDetailModal = () => {
    if (!selectedBook) return null;

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedBook(null)}>
        <div className="bg-white rounded-lg max-w-2xl w-full p-8" onClick={(e) => e.stopPropagation()}>
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-2xl font-bold text-gray-800">{selectedBook.title}</h2>
            <button
              onClick={() => setSelectedBook(null)}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="rounded-lg h-96 overflow-hidden bg-gray-100">
              <img 
                src={selectedBook.img} 
                alt={selectedBook.title}
                className="w-full h-full object-contain"
              />
            </div>
            
            <div className="text-gray-700">
              <p className="text-lg"><strong>Author:</strong> {selectedBook.author}</p>
              <p className="text-lg"><strong>Year:</strong> {selectedBook.year}</p>
              <p className="mt-4">{selectedBook.description}</p>
            </div>

            <div className="flex flex-col gap-3 pt-4">
              {/* Tombol Pinjam Buku - Primary Action */}
              <button
                onClick={() => {
                  window.location.href = `/borrow?book=${encodeURIComponent(selectedBook.title)}`;
                }}
                className="w-full py-3 rounded-lg font-semibold transition-all bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Pinjam Buku Ini
              </button>

              {/* Secondary Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    toggleWishlist(selectedBook.id);
                    setSelectedBook(null);
                  }}
                  className={`flex-1 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${
                    wishlist.includes(selectedBook.id)
                      ? 'bg-pink-500 hover:bg-pink-600 text-white'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  }`}
                >
                  <span className="text-lg">♥</span>
                  {wishlist.includes(selectedBook.id) ? 'Hapus dari Wishlist' : 'Tambah ke Wishlist'}
                </button>
                
                <button
                  onClick={() => {
                    toggleCollection(selectedBook.id);
                    setSelectedBook(null);
                  }}
                  className={`flex-1 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${
                    collections.includes(selectedBook.id)
                      ? 'bg-green-500 hover:bg-green-600 text-white'
                      : 'bg-cyan-400 hover:bg-cyan-500 text-indigo-900'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                  {collections.includes(selectedBook.id) ? 'Hapus dari Koleksi' : 'Tambah ke Koleksi'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Landing Page - Render directly in JSX to prevent re-creation
  const renderLandingPage = () => (
    <div>
      <div className="border-t-8 border-cyan-400">
        <div className="bg-indigo-700 pt-8 pb-6 px-8 text-center">
          <h1 className="text-indigo-900 text-3xl font-bold mb-2">Our Book !</h1>
        </div>

        <SearchBar 
          searchQuery={searchQuery} 
          onSearchChange={handleSearchChange}
          onClear={handleClearSearch}
        />

        <div className="bg-indigo-700 px-8 pb-16">
          {filteredBooks.length === 0 ? (
            <div className="text-center text-white py-12">
              <p className="text-xl">No books found matching "{searchQuery}"</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Wishlist Page
  const WishlistPage = () => {
    const wishlistBooks = allBooks.filter(book => wishlist.includes(book.id));

    return (
      <div className="bg-indigo-700 min-h-screen">
        <div className="border-t-8 border-cyan-400">
          <div className="pt-8 pb-6 px-8">
            <h1 className="text-white text-3xl font-bold mb-2">My Wishlist ♥</h1>
            <p className="text-indigo-200">Books you want to read</p>
          </div>

          <div className="px-8 pb-16">
            {wishlistBooks.length === 0 ? (
              <div className="text-center py-12">
                <svg className="w-24 h-24 mx-auto text-indigo-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <p className="text-white text-xl">Your wishlist is empty</p>
                <button
                  onClick={() => setCurrentPage('landing')}
                  className="mt-4 bg-cyan-400 text-indigo-900 px-6 py-2 rounded-full font-semibold hover:bg-cyan-300 transition-colors"
                >
                  Browse Books
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {wishlistBooks.map((book) => (
                  <div key={book.id} className="relative">
                    <BookCard book={book} showActions={false} />
                    <button
                      onClick={() => toggleWishlist(book.id)}
                      className="absolute top-2 right-2 bg-pink-500 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Collections Page
  const CollectionsPage = () => {
    const collectionBooks = allBooks.filter(book => collections.includes(book.id));

    return (
      <div className="bg-indigo-700 min-h-screen">
        <div className="border-t-8 border-cyan-400">
          <div className="pt-8 pb-6 px-8">
            <h1 className="text-white text-3xl font-bold mb-2">My Collections 📚</h1>
            <p className="text-indigo-200">Books you've collected</p>
          </div>

          <div className="px-8 pb-16">
            {collectionBooks.length === 0 ? (
              <div className="text-center py-12">
                <svg className="w-24 h-24 mx-auto text-indigo-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
                <p className="text-white text-xl">No books in your collection yet</p>
                <button
                  onClick={() => setCurrentPage('landing')}
                  className="mt-4 bg-cyan-400 text-indigo-900 px-6 py-2 rounded-full font-semibold hover:bg-cyan-300 transition-colors"
                >
                  Browse Books
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {collectionBooks.map((book) => (
                  <div key={book.id} className="relative">
                    <BookCard book={book} showActions={false} />
                    <button
                      onClick={() => toggleCollection(book.id)}
                      className="absolute top-2 right-2 bg-green-500 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };


  // Footer Component
  const Footer = () => (
    <footer className="bg-gray-400 border-t-4 border-cyan-400 px-8 py-8">
      <div className="grid md:grid-cols-3 gap-8 text-sm">
        <div>
          <h3 className="text-gray-800 font-bold mb-2">Address</h3>
          <p className="text-gray-700">
            Jl. Pendidikan No. 123<br />
            Jakarta, Indonesia<br />
            12345
          </p>
        </div>

        <div>
          <h3 className="text-gray-800 font-bold mb-2">Contact</h3>
          <p className="text-gray-700">
            Tel: (021) 1234-5678<br />
            Email: info@library.com<br />
            Web: www.library.com
          </p>
        </div>

        <div className="text-right">
          <p className="text-gray-700 mb-2">www.ourlibraryghara.std.id</p>
          <p className="text-gray-700 mb-4">Read Books</p>
          <div className="flex justify-end gap-3">
            <a href="#" className="w-8 h-8 bg-gray-600 hover:bg-gray-700 rounded flex items-center justify-center transition-colors">
              <span className="text-white text-sm">f</span>
            </a>
            <a href="#" className="w-8 h-8 bg-gray-600 hover:bg-gray-700 rounded flex items-center justify-center transition-colors">
              <span className="text-white text-sm">t</span>
            </a>
            <a href="#" className="w-8 h-8 bg-gray-600 hover:bg-gray-700 rounded flex items-center justify-center transition-colors">
              <span className="text-white text-sm">ig</span>
            </a>
            <a href="#" className="w-8 h-8 bg-gray-600 hover:bg-gray-700 rounded flex items-center justify-center transition-colors">
              <span className="text-white text-sm">p</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen bg-indigo-700">
      <Sidebar />
      
      <div className="ml-64">
        {currentPage === 'landing' && renderLandingPage()}
        {currentPage === 'wishlist' && <WishlistPage />}
        {currentPage === 'collections' && <CollectionsPage />}
        
        <Footer />
      </div>

      <BookDetailModal />
    </div>
  );
}