"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Home, CheckCircle, BookOpen, LogOut, Menu, Clock, CheckCheck, XCircle, Calendar, User, Mail, Book, Filter } from "lucide-react";

export default function VerifikasiPage() {
  const router = useRouter();
  const [peminjaman, setPeminjaman] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('pending');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [catatan, setCatatan] = useState('');
  const [actionType, setActionType] = useState(''); // 'approve' or 'reject'

  useEffect(() => {
    fetchPeminjaman();
  }, []);

  useEffect(() => {
    if (filterStatus === 'all') {
      setFilteredData(peminjaman);
    } else {
      setFilteredData(peminjaman.filter(item => item.status === filterStatus));
    }
  }, [filterStatus, peminjaman]);

  const fetchPeminjaman = async () => {
    try {
      const response = await fetch('/api?action=get-peminjaman');
      const data = await response.json();
      
      if (data.success) {
        setPeminjaman(data.data);
        setFilteredData(data.data.filter(item => item.status === 'pending'));
      }
    } catch (error) {
      console.error('Error fetching peminjaman:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAction = (item, type) => {
    setSelectedItem(item);
    setActionType(type);
    setShowModal(true);
    setCatatan('');
  };

  const handleSubmitAction = async () => {
    if (!selectedItem) return;

    try {
      const response = await fetch('/api?action=update-status-peminjaman', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: selectedItem.id,
          status: actionType === 'approve' ? 'approved' : 'rejected',
          catatan_admin: catatan || null,
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert(data.message);
        setShowModal(false);
        fetchPeminjaman(); // Refresh data
      } else {
        alert(data.message || 'Gagal mengupdate status');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Terjadi kesalahan. Silakan coba lagi.');
    }
  };

  const handleLogout = () => {
    if (confirm('Apakah Anda yakin ingin logout?')) {
      localStorage.removeItem('user');
      router.push('/');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800 flex items-center gap-1"><Clock className="w-3 h-3" /> Pending</span>;
      case 'approved':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800 flex items-center gap-1"><CheckCheck className="w-3 h-3" /> Disetujui</span>;
      case 'rejected':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800 flex items-center gap-1"><XCircle className="w-3 h-3" /> Ditolak</span>;
      case 'returned':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Dikembalikan</span>;
      default:
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">{status}</span>;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const stats = {
    pending: peminjaman.filter(p => p.status === 'pending').length,
    approved: peminjaman.filter(p => p.status === 'approved').length,
    rejected: peminjaman.filter(p => p.status === 'rejected').length,
    total: peminjaman.length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-indigo-200 shadow-xl transition-all duration-300 flex flex-col fixed h-screen z-50`}>
        <div className="p-4 border-b border-indigo-200">
          <div className="flex items-center justify-between">
            {isSidebarOpen && (
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2 rounded-lg">
                  <BookOpen className="w-5 h-5 text-white" />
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

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <Link href="/admin-dashboard">
            <div className="p-3 rounded-lg hover:bg-indigo-50 transition-colors cursor-pointer group">
              <div className="flex items-center gap-3">
                <Home className="w-5 h-5 text-indigo-600 group-hover:text-indigo-700" />
                {isSidebarOpen && <span className="text-indigo-700 group-hover:text-indigo-800 font-medium">Dashboard</span>}
              </div>
            </div>
          </Link>

          <div className="p-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg shadow-md">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5" />
              {isSidebarOpen && <span className="font-medium">Pengajuan Verifikasi</span>}
            </div>
          </div>

          <Link href="/kelola-buku">
            <div className="p-3 rounded-lg hover:bg-indigo-50 transition-colors cursor-pointer group">
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-indigo-600 group-hover:text-indigo-700" />
                {isSidebarOpen && <span className="text-indigo-700 group-hover:text-indigo-800 font-medium">Kelola Buku</span>}
              </div>
            </div>
          </Link>
        </nav>

        <div className="p-4 border-t border-indigo-200">
          <button
            onClick={handleLogout}
            className="w-full p-3 rounded-lg bg-red-50 hover:bg-red-100 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <LogOut className="w-5 h-5 text-red-600" />
              {isSidebarOpen && <span className="text-red-600 font-medium">Logout</span>}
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
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Pengajuan Verifikasi Peminjaman
                </h1>
                <p className="text-sm text-indigo-600">Kelola pengajuan peminjaman buku dari siswa</p>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-indigo-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-indigo-600 font-medium">Total Pengajuan</p>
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
                  <p className="text-sm text-yellow-600 font-medium">Pending</p>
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

          {/* Filter */}
          <div className="bg-white rounded-xl shadow-sm border border-indigo-100 p-4">
            <div className="flex items-center gap-4">
              <Filter className="w-5 h-5 text-indigo-600" />
              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${filterStatus === 'all' ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'}`}
                >
                  Semua ({stats.total})
                </button>
                <button
                  onClick={() => setFilterStatus('pending')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${filterStatus === 'pending' ? 'bg-yellow-600 text-white' : 'bg-yellow-50 text-yellow-600 hover:bg-yellow-100'}`}
                >
                  Pending ({stats.pending})
                </button>
                <button
                  onClick={() => setFilterStatus('approved')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${filterStatus === 'approved' ? 'bg-green-600 text-white' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}
                >
                  Disetujui ({stats.approved})
                </button>
                <button
                  onClick={() => setFilterStatus('rejected')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${filterStatus === 'rejected' ? 'bg-red-600 text-white' : 'bg-red-50 text-red-600 hover:bg-red-100'}`}
                >
                  Ditolak ({stats.rejected})
                </button>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl shadow-sm border border-indigo-100 overflow-hidden">
            {isLoading ? (
              <div className="p-12 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
                <p className="text-indigo-600 mt-4">Memuat data...</p>
              </div>
            ) : filteredData.length === 0 ? (
              <div className="p-12 text-center">
                <BookOpen className="w-16 h-16 text-indigo-300 mx-auto mb-4" />
                <p className="text-indigo-600 font-medium">Tidak ada pengajuan {filterStatus !== 'all' ? filterStatus : ''}</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold">No</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Judul Buku</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Peminjam</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Email</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Tanggal Pinjam</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Tanggal Kembali</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-indigo-100">
                    {filteredData.map((item, index) => (
                      <tr key={item.id} className="hover:bg-indigo-50 transition-colors">
                        <td className="px-6 py-4 text-sm text-indigo-900">{index + 1}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Book className="w-4 h-4 text-indigo-600" />
                            <span className="font-medium text-indigo-900">{item.judul_buku}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-indigo-600" />
                            <span className="text-indigo-900">{item.nama_peminjam}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-indigo-600" />
                            <span className="text-indigo-700 text-sm">{item.email_peminjam || '-'}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-indigo-600" />
                            <span className="text-indigo-900 text-sm">{formatDate(item.tanggal_pinjam)}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-indigo-600" />
                            <span className="text-indigo-900 text-sm">{formatDate(item.tanggal_kembali)}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          {getStatusBadge(item.status)}
                        </td>
                        <td className="px-6 py-4">
                          {item.status === 'pending' ? (
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleAction(item, 'approve')}
                                className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors"
                              >
                                Setujui
                              </button>
                              <button
                                onClick={() => handleAction(item, 'reject')}
                                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
                              >
                                Tolak
                              </button>
                            </div>
                          ) : (
                            <span className="text-sm text-indigo-600">
                              {item.catatan_admin ? `Catatan: ${item.catatan_admin}` : '-'}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-indigo-900 mb-4">
              {actionType === 'approve' ? 'Setujui Pengajuan' : 'Tolak Pengajuan'}
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-indigo-600 mb-2">Judul Buku:</p>
                <p className="font-medium text-indigo-900">{selectedItem?.judul_buku}</p>
              </div>
              <div>
                <p className="text-sm text-indigo-600 mb-2">Peminjam:</p>
                <p className="font-medium text-indigo-900">{selectedItem?.nama_peminjam}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-indigo-700 mb-2">
                  Catatan Admin (Opsional):
                </label>
                <textarea
                  value={catatan}
                  onChange={(e) => setCatatan(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-indigo-200 rounded-lg focus:border-indigo-600 focus:outline-none transition-colors"
                  rows="3"
                  placeholder="Tambahkan catatan jika diperlukan..."
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-lg transition-colors"
                >
                  Batal
                </button>
                <button
                  onClick={handleSubmitAction}
                  className={`flex-1 px-4 py-3 ${actionType === 'approve' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'} text-white font-medium rounded-lg transition-colors`}
                >
                  {actionType === 'approve' ? 'Setujui' : 'Tolak'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
