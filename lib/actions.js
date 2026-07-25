// lib/actions.js
// CRUD Operations untuk Buku menggunakan localStorage

const STORAGE_KEY = "perpus_books_v1";

// Helper function untuk mengambil data dari localStorage
function getBooksFromStorage() {
try {
const data = localStorage.getItem(STORAGE_KEY);
return data ? JSON.parse(data) : [];
} catch (error) {
console.error("Error reading from localStorage:", error);
return [];
}
}

// Helper function untuk menyimpan data ke localStorage
function saveBooksToStorage(books) {
try {
localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
return true;
} catch (error) {
console.error("Error saving to localStorage:", error);
return false;
}
}

// ========================================
// CRUD BUKU
// ========================================

/**
 * Mengambil semua buku
 * @returns {Array} Array of books
 */
export function getAllBooks() {
try {
const books = getBooksFromStorage();
// Urutkan berdasarkan ID terbaru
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

/**
 * Mengambil detail buku berdasarkan ID
 * @param {string} id - ID buku
 * @returns {Object|null} Detail buku atau null jika tidak ditemukan
 */
export function getDetailBuku(id) {
try {
const books = getBooksFromStorage();
const book = books.find((b) => b.id === id);
return book || null;
} catch (error) {
console.error("Error getDetailBuku:", error);
return null;
}
}

/**
 * Menambah buku baru
 * @param {Object} bookData - Data buku { title, author, year, stock, category }
 * @returns {Object} { success: boolean, message: string, data?: Object }
 */
export function addBook(bookData) {
try {
const { title, author, year, stock, category } = bookData;

// Validasi input wajib
if (!title || !author) {
    return {
    success: false,
    message: "Judul dan Penulis wajib diisi!",
    };
}

// Generate ID baru
const books = getBooksFromStorage();
const newId = `B${(Math.random() * 9000 + 1000) | 0}`;

// Pastikan ID unik
const idExists = books.some((b) => b.id === newId);
if (idExists) {
    return addBook(bookData); // Retry dengan ID baru
}

// Buat object buku baru
const newBook = {
    id: newId,
    title: title.trim(),
    author: author.trim(),
    year: year ? parseInt(year) : new Date().getFullYear(),
    stock: stock ? parseInt(stock) : 1,
    category: category ? category.trim() : "Umum",
    createdAt: new Date().toISOString(),
};

// Tambahkan ke array
books.unshift(newBook); // Tambah di awal array

// Simpan ke localStorage
const saved = saveBooksToStorage(books);

if (saved) {
    return {
    success: true,
    message: "Buku berhasil ditambahkan!",
    data: newBook,
    };
} else {
    return {
    success: false,
    message: "Gagal menyimpan data ke storage!",
    };
}
} catch (error) {
console.error("Error addBook:", error);
return {
    success: false,
    message: "Gagal menambah buku: " + error.message,
};
}
}

/**
 * Mengupdate data buku
 * @param {Object} bookData - Data buku yang akan diupdate (harus include id)
 * @returns {Object} { success: boolean, message: string, data?: Object }
 */
export function updateBook(bookData) {
try {
const { id, title, author, year, stock, category } = bookData;

// Validasi input wajib
if (!id || !title || !author) {
    return {
    success: false,
    message: "ID, Judul, dan Penulis wajib diisi!",
    };
}

const books = getBooksFromStorage();
const bookIndex = books.findIndex((b) => b.id === id);

if (bookIndex === -1) {
    return {
    success: false,
    message: "Buku tidak ditemukan!",
    };
}

// Update data buku
const updatedBook = {
    ...books[bookIndex],
    title: title.trim(),
    author: author.trim(),
    year: year ? parseInt(year) : books[bookIndex].year,
    stock: stock !== undefined ? parseInt(stock) : books[bookIndex].stock,
    category: category ? category.trim() : books[bookIndex].category,
    updatedAt: new Date().toISOString(),
};

books[bookIndex] = updatedBook;

// Simpan ke localStorage
const saved = saveBooksToStorage(books);

if (saved) {
    return {
    success: true,
    message: "Buku berhasil diperbarui!",
    data: updatedBook,
    };
} else {
    return {
    success: false,
    message: "Gagal menyimpan perubahan!",
    };
}
} catch (error) {
console.error("Error updateBook:", error);
return {
    success: false,
    message: "Gagal update buku: " + error.message,
};
}
}

/**
 * Menghapus buku (soft delete dengan menambah deletedAt)
 * @param {string} id - ID buku yang akan dihapus
 * @returns {Object} { success: boolean, message: string }
 */
export function deleteBook(id) {
try {
if (!id) {
    return {
    success: false,
    message: "ID buku tidak valid!",
    };
}

const books = getBooksFromStorage();
const bookIndex = books.findIndex((b) => b.id === id);

if (bookIndex === -1) {
    return {
    success: false,
    message: "Buku tidak ditemukan!",
    };
}

// Soft delete: tambahkan timestamp deletedAt
books[bookIndex].deletedAt = new Date().toISOString();

// Atau hard delete (hapus langsung dari array):
// books.splice(bookIndex, 1);

const saved = saveBooksToStorage(books);

if (saved) {
    return {
    success: true,
    message: "Buku berhasil dihapus!",
    };
} else {
    return {
    success: false,
    message: "Gagal menghapus buku!",
    };
}
} catch (error) {
console.error("Error deleteBook:", error);
return {
    success: false,
    message: "Gagal menghapus buku: " + error.message,
};
}
}

/**
 * Mengupdate stok buku
 * @param {string} id - ID buku
 * @param {number} newStock - Jumlah stok baru
 * @returns {Object} { success: boolean, message: string }
 */
export function updateStock(id, newStock) {
try {
if (!id || newStock < 0) {
    return {
    success: false,
    message: "Data tidak valid!",
    };
}

const books = getBooksFromStorage();
const bookIndex = books.findIndex((b) => b.id === id);

if (bookIndex === -1) {
    return {
    success: false,
    message: "Buku tidak ditemukan!",
    };
}

books[bookIndex].stock = parseInt(newStock);
books[bookIndex].updatedAt = new Date().toISOString();

const saved = saveBooksToStorage(books);

if (saved) {
    return {
    success: true,
    message: "Stok berhasil diperbarui!",
    };
} else {
    return {
    success: false,
    message: "Gagal memperbarui stok!",
    };
}
} catch (error) {
console.error("Error updateStock:", error);
return {
    success: false,
    message: "Gagal update stok: " + error.message,
};
}
}

/**
 * Search buku berdasarkan query
 * @param {string} query - Keyword pencarian
 * @returns {Array} Array of books yang match
 */
export function searchBooks(query) {
try {
if (!query || query.trim() === "") {
    return getAllBooks();
}

const books = getAllBooks();
const searchTerm = query.toLowerCase().trim();

return books.filter(
    (book) =>
    book.title.toLowerCase().includes(searchTerm) ||
    book.author.toLowerCase().includes(searchTerm) ||
    book.id.toLowerCase().includes(searchTerm) ||
    (book.category && book.category.toLowerCase().includes(searchTerm))
);
} catch (error) {
console.error("Error searchBooks:", error);
return [];
}
}

/**
 * Filter buku berdasarkan kategori
 * @param {string} category - Nama kategori
 * @returns {Array} Array of books dalam kategori tersebut
 */
export function filterByCategory(category) {
try {
if (!category || category === "All") {
    return getAllBooks();
}

const books = getAllBooks();
return books.filter((book) => book.category === category);
} catch (error) {
console.error("Error filterByCategory:", error);
return [];
}
}

/**
 * Mendapatkan semua kategori unik
 * @returns {Array} Array of unique categories
 */
export function getAllCategories() {
try {
const books = getAllBooks();
const categories = [...new Set(books.map((book) => book.category))];
return categories.sort();
} catch (error) {
console.error("Error getAllCategories:", error);
return [];
}
}

/**
 * Reset data ke sample data
 * @returns {Object} { success: boolean, message: string }
 */
export function resetToSampleData() {
try {
const sampleBooks = [
    {
    id: "B001",
    title: "Belajar JavaScript Modern",
    author: "Ghara Arka",
    year: 2021,
    stock: 4,
    category: "Pemrograman",
    },
    {
    id: "B002",
    title: "Dasar-dasar Algoritma",
    author: "R. Satria",
    year: 2019,
    stock: 2,
    category: "Komputer",
    },
    {
    id: "B003",
    title: "Sejarah Dunia untuk Pelajar",
    author: "M. Hidayat",
    year: 2017,
    stock: 6,
    category: "Sejarah",
    },
];

const saved = saveBooksToStorage(sampleBooks);

if (saved) {
    return {
    success: true,
    message: "Data berhasil direset ke sample data!",
    };
} else {
    return {
    success: false,
    message: "Gagal reset data!",
    };
}
} catch (error) {
console.error("Error resetToSampleData:", error);
return {
    success: false,
    message: "Gagal reset data: " + error.message,
};
}
}