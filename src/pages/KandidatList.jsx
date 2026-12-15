import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '@/api/axiosClient';
import { useAuth } from '@/context/AuthContext';

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function KandidatList() {
  const { isAuthenticated } = useAuth();
  const [kandidat, setKandidat] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    let active = true;

    async function fetchKandidat() {
      try {
        setLoading(true);
        setError('');
        const res = await axiosClient.get('/kandidat', {
          params: search ? { search } : {},
        });
        if (active) {
          setKandidat(res.data?.data || []);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
              'Gagal mengambil data dari API. Pastikan server backend aktif di localhost:3000.'
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchKandidat();
    return () => {
      active = false;
    };
  }, [search]);

  const handleDelete = async (id, nama) => {
    const confirmed = window.confirm(`Yakin ingin menghapus kandidat "${nama}"?`);
    if (!confirmed) return;

    try {
      setError('');
      await axiosClient.delete(`/kandidat/${id}`);
      setKandidat((prev) => prev.filter((item) => item._id !== id));
      setFeedback(`Kandidat "${nama}" berhasil dihapus.`);
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menghapus kandidat.');
    }
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="serif-title">Daftar Pasangan Kandidat</h1>
          <p>Portal Pemilihan Raya Kampus &mdash; Data real-time dari endpoint GET /api/kandidat.</p>
        </div>

        <div className="header-tools">
          <input
            type="text"
            className="search-input"
            placeholder="Cari nama calon atau no. urut..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {isAuthenticated && (
            <Link to="/kandidat/tambah" className="btn-primary">
              + Tambah Kandidat
            </Link>
          )}
        </div>
      </div>

      {!isAuthenticated && (
        <div className="info-banner">
          Ingin menambah, mengedit, atau menghapus data kandidat?{' '}
          <Link to="/login">Masuk terlebih dahulu</Link>.
        </div>
      )}

      {feedback && <p className="status-box success">{feedback}</p>}
      {loading && <p className="status-box">Memuat data kandidat...</p>}
      {error && <p className="status-box error">{error}</p>}

      {!loading && !error && kandidat.length === 0 && (
        <p className="status-box">Tidak ada kandidat yang cocok dengan pencarian.</p>
      )}

      <div className="grid">
        {kandidat.map((item) => (
          <article key={item._id} className="card kandidat-card">
            <div className="card-top">
              <span className="badge">No. Urut {item.noUrut}</span>
              <span className="fakultas-tag">
                {item.fakultasId?.kode || 'UMUM'}
                {item.fakultasId?.nama ? ` — ${item.fakultasId.nama}` : ''}
              </span>
            </div>

            <div className="kandidat-title">
              <div className="avatar-circle">{getInitials(item.nama)}</div>
              <div>
                <h2>{item.nama}</h2>
                <p className="wakil">Wakil: {item.wakil}</p>
              </div>
            </div>

            <div className="visi-box">
              <strong>Visi Utama</strong>
              {item.profil?.visi || '-'}
            </div>

            {item.jalur?.length > 0 && (
              <div className="tag-row">
                {item.jalur.map((tag, idx) => (
                  <span key={idx} className="mini-tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="meta-row">
              <span className="supporter-count">
                <strong>{item.jumlahPendukung}</strong> pendukung
              </span>
              <div className="card-actions">
                <Link to={`/kandidat/${item._id}`} className="btn-outline btn-sm">
                  Profil
                </Link>
                {isAuthenticated && (
                  <>
                    <Link to={`/kandidat/edit/${item._id}`} className="btn-outline btn-sm">
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id, item.nama)}
                      className="btn-danger btn-sm"
                    >
                      Hapus
                    </button>
                  </>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}