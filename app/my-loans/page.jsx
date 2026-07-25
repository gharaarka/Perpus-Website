"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Home, 
  BookOpen, 
  Clock, 
  CheckCheck, 
  XCircle, 
  Calendar, 
  ArrowLeft,
  User,
  Mail,
  AlertCircle,
  Book
} from "lucide-react";

export default function MyLoansPage() {
  const router = useRouter();
  const [loans, setLoans] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    if (!userData) {
      alert('Silakan login terlebih dahulu');
      router.push('/');
      return;
    }
    
    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    fetchMyLoans(parsedUser.id);
  }, []);

  const fetchMyLoans = async (userId) => {
    try {
      const response = await fetch(`/api?action=get-peminjaman-by-user&user_id=${userId}`);
      const data = await response.json();
      
      if (data.success) {
        setLoans(data.data);
      }
    } catch (error) {
      console.error('Error fetching loans:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return (
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800 flex items-center gap-1 w-fit">
            <Clock className="w-3 h-3" /> Menunggu Persetujuan
          </span>
        );
      case 'approved':
        return (
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800 flex items-center gap-1 w-fit">
            <CheckCheck className="w-3 h-3" /> Disetujui
          </span>
        );
      case 'rejected':
        return (
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800 flex items-center gap-1 w-fit">
            <XCircle className="w-3 h-3" /> Ditolak
          </span>
        );
      case 'returned':
        return (
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 flex items-center gap-1 w-fit">
            <CheckCheck className="w-3 h-3" /> Selesai
          </span>
        );
      default:
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">{status}</span>;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const filteredLoans = filterStatus === 'all' 
    ? loans 
    : loans.filter(loan => loan.status === filterStatus);

  const stats = {
    pending: loans.filter(l => l.status === 'pending').length,
    approved: loans.filter(l => l.status === 'approved').length,
    rejected: loans.filter(l => l.status === 'rejected').length,
    total: loans.length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white border-b border-indigo-200 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.back()}
                className="p-2 rounded-lg hover:bg-indigo-50 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-indigo-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Peminjaman Saya
                </h1>
                <p className="text-sm text-indigo-600">Lihat status peminjaman buku Anda</p>
              </div>
            </div>
            {user && (
              <div className="flex items-center gap-3 bg-indigo-50 px-4 py-2 rounded-lg">
                <User className="w-5 h-5 text-indigo-600" />
                <div>
                  <p className="text-sm font-semibold text-indigo-900">{user.nama}</p>
                  <p className="text-xs text-indigo-600">{user.email}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-indigo-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-indigo-600 font-medium">Total Peminjaman</p>
                <p className="text-3xl font-bold text-indigo-900 mt-1">{stats.total}</p>
              </div>
              <div className="bg-indigo-100 p-3 rounded-lg">
                <BookOpen className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-yellow-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-600 font-medium">Menunggu</p>
                <p className="text-3xl font-bold text-yellow-900 mt-1">{stats.pending}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-green-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Disetujui</p>
                <p className="text-3xl font-bold text-green-900 mt-1">{stats.approved}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCheck className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-red-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-600 font-medium">Ditolak</p>
                <p className="text-3xl font-bold text-red-900 mt-1">{stats.rejected}</p>
              </div>
              <div className="bg-red-100 p-3 rounded-lg">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="bg-white rounded-xl shadow-sm border border-indigo-100 p-4">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'all' 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
              }`}
            >
              Semua ({stats.total})
            </button>
            <button
              onClick={() => setFilterStatus('pending')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'pending' 
                  ? 'bg-yellow-600 text-white' 
                  : 'bg-yellow-50 text-yellow-600 hover:bg-yellow-100'
              }`}
            >
              Menunggu ({stats.pending})
            </button>
            <button
              onClick={() => setFilterStatus('approved')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'approved' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-green-50 text-green-600 hover:bg-green-100'
              }`}
            >
              Disetujui ({stats.approved})
            </button>
            <button
              onClick={() => setFilterStatus('rejected')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'rejected' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-red-50 text-red-600 hover:bg-red-100'
              }`}
            >
              Ditolak ({stats.rejected})
            </button>
          </div>
        </div>

        {/* Loans List */}
        <div className="space-y-4">
          {isLoading ? (
            <div className="bg-white rounded-xl shadow-sm border border-indigo-100 p-12 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
              <p className="text-indigo-600 mt-4">Memuat data...</p>
            </div>
          ) : filteredLoans.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-indigo-100 p-12 text-center">
              <BookOpen className="w-16 h-16 text-indigo-300 mx-auto mb-4" />
              <p className="text-indigo-600 font-medium text-lg mb-2">
                {filterStatus === 'all' 
                  ? 'Belum ada peminjaman' 
                  : `Tidak ada peminjaman dengan status ${filterStatus}`}
              </p>
              <p className="text-indigo-400 mb-6">Mulai pinjam buku favoritmu sekarang!</p>
              <Link
                href="/our-books"
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                <BookOpen className="w-5 h-5" />
                Jelajahi Buku
              </Link>
            </div>
          ) : (
            filteredLoans.map((loan) => (
              <div
                key={loan.id}
                className="bg-white rounded-xl shadow-sm border border-indigo-100 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="bg-indigo-100 p-2 rounded-lg">
                        <Book className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-indigo-900 mb-1">
                          {loan.judul_buku}
                        </h3>
                        {getStatusBadge(loan.status)}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-indigo-700">
                        <Calendar className="w-4 h-4" />
                        <span><strong>Pinjam:</strong> {formatDate(loan.tanggal_pinjam)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-indigo-700">
                        <Calendar className="w-4 h-4" />
                        <span><strong>Kembali:</strong> {formatDate(loan.tanggal_kembali)}</span>
                      </div>
                    </div>

                    {loan.catatan_admin && (
                      <div className="flex items-start gap-2 bg-blue-50 p-3 rounded-lg">
                        <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-blue-900 mb-1">Catatan Admin:</p>
                          <p className="text-sm text-blue-700">{loan.catatan_admin}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <p className="text-xs text-indigo-500">
                      Diajukan: {formatDate(loan.created_at)}
                    </p>
                    {loan.status === 'pending' && (
                      <div className="bg-yellow-50 px-3 py-2 rounded-lg text-center">
                        <p className="text-xs text-yellow-700 font-medium">
                          Menunggu persetujuan admin
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Action Button */}
        <div className="text-center">
          <Link
            href="/borrow"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-semibold transition-colors shadow-lg hover:shadow-xl"
          >
            <BookOpen className="w-5 h-5" />
            Ajukan Peminjaman Baru
          </Link>
        </div>
      </main>
    </div>
  );
}
