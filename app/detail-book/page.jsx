"use client";

import { useState } from "react";

export default function DetailBookPage() {
  const [activeMenu, setActiveMenu] = useState("landing");
  const [wishlist, setWishlist] = useState([]);

  // Fungsi Tambah Wishlist
  const addToWishlist = () => {
    const book = {
      id: 100,
      title: "Laskar Pelangi",
      author: "Andrea Hirata",
      year: 2005,
      category: "Novel",
      img: "/laskar.jpg",
    };

    // Cegah duplikat
    const exist = wishlist.find((b) => b.id === book.id);
    if (!exist) {
      setWishlist([...wishlist, book]);
      alert("Berhasil ditambahkan ke Wishlist!");
    } else {
      alert("Buku sudah ada di Wishlist!");
    }
  };

  const otherBooks = [
    { id: 1, title: "Anais Nin", author: "Anais Nin", color: "from-gray-800 to-black" },
    { id: 2, title: "Sapiens", author: "Yuval Noah Harari", color: "from-orange-100 to-orange-200" },
    { id: 3, title: "The Thorn Birds", author: "Colleen McCullough", color: "from-orange-500 to-yellow-500" },
    { id: 4, title: "The Alchemist", author: "Paulo Coelho", color: "from-red-400 to-pink-500" },
    { id: 5, title: "Dilan 1990", author: "Pidi Baiq", color: "from-teal-300 to-green-300" },
    { id: 6, title: "Elon Musk", author: "Ashlee Vance", color: "from-blue-900 to-indigo-900" },
    { id: 7, title: "Atomic Habits", author: "James Clear", color: "from-yellow-100 to-orange-100" },
    { id: 8, title: "Deep Work", author: "Cal Newport", color: "from-gray-900 to-black" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* SIDEBAR */}
      <div className="fixed left-0 top-0 h-full w-48 bg-white shadow-lg p-6">
        <div className="space-y-4">

          {/* Landing menu */}
          <button
            onClick={() => setActiveMenu("landing")}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg ${
              activeMenu === "landing"
                ? "bg-indigo-100 text-indigo-700"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Landing
          </button>

          {/* Wishlist menu */}
          <button
            onClick={() => setActiveMenu("wishlist")}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg ${
              activeMenu === "wishlist"
                ? "bg-indigo-100 text-indigo-700"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Wishlist
          </button>

          {/* Collections menu */}
          <button
            onClick={() => setActiveMenu("collections")}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg ${
              activeMenu === "collections"
                ? "bg-indigo-100 text-indigo-700"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Collections
          </button>

          {/* Profile menu */}
          <button
            onClick={() => setActiveMenu("profile")}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg ${
              activeMenu === "profile"
                ? "bg-indigo-100 text-indigo-700"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Profile
          </button>
        </div>
      </div>

      {/* ===================== MAIN CONTENT ===================== */}
      <div className="ml-48 flex-1">

        {/* ===================== 1. LANDING (DETAIL BOOK) ===================== */}
        {activeMenu === "landing" && (
          <>
            {/* Header */}
            <div className="bg-gradient-to-br from-indigo-700 to-indigo-600 px-12 py-8">
              <h1 className="text-indigo-900 text-3xl font-bold text-center mb-6">
                Detail Book !
              </h1>
            </div>

            {/* CARD */}
            <div className="bg-gradient-to-br from-indigo-700 to-indigo-600 px-12 pb-12">
              <div className="bg-indigo-600/50 backdrop-blur-sm rounded-2xl p-8 max-w-3xl">

                <div className="flex gap-6">
                  {/* PHOTO */}
                  <img
                    src="https://i.pinimg.com/736x/67/b2/b9/67b2b919c42a3adaabced760765dceb1.jpg"
                    className="w-48 h-64 rounded-lg shadow-xl object-cover"
                    alt="Laskar Pelangi"
                  />

                  {/* TEXT */}
                  <div className="text-white flex-1">
                    <h2 className="text-2xl font-bold mb-4">Laskar Pelangi</h2>

                    <p className="text-indigo-200"><b>Author:</b> Andrea Hirata</p>
                    <p className="text-indigo-200"><b>Publisher:</b> Bentang Pustaka</p>
                    <p className="text-indigo-200"><b>Publication:</b> 2005</p>
                    <p className="text-indigo-200"><b>Category:</b> Novel</p>

                    <button
                      onClick={addToWishlist}
                      className="mt-5 bg-indigo-500 hover:bg-indigo-400 px-6 py-2 rounded-full font-semibold"
                    >
                      + Add to Wishlist
                    </button>
                  </div>
                </div>

                {/* Synopsis */}
                <div className="mt-8 text-white">
                  <h3 className="font-bold text-lg">Synopsis</h3>
                  <p className="text-indigo-200">
                    Laskar Pelangi adalah novel karya Andrea Hirata tentang perjuangan 10 anak
                    miskin yang ingin tetap sekolah di Belitung.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* ===================== 2. WISHLIST ===================== */}
        {activeMenu === "wishlist" && (
          <div className="p-12">
            <h1 className="text-3xl font-bold text-indigo-700 mb-6">Wishlist Kamu</h1>

            {wishlist.length === 0 ? (
              <p className="text-gray-600">Belum ada buku yang ditambahkan.</p>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {wishlist.map((book) => (
                  <div
                    key={book.id}
                    className="bg-white p-4 shadow-lg rounded-xl"
                  >
                    <img
                      src="https://i.pinimg.com/736x/67/b2/b9/67b2b919c42a3adaabced760765dceb1.jpg"
                      className="w-full h-48 object-cover rounded-lg mb-3"
                    />
                    <h3 className="font-bold">{book.title}</h3>
                    <p className="text-gray-600 text-sm">{book.author}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
