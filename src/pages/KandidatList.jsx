import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '@/api/axiosClient';

export default function KandidatList() {
  const [kandidat, setKandidat] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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
              'Gagal mengambil data dari API. Pastikan backend aktif di localhost:3000.'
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

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Daftar Kandidat Pemira</h1>
          <p>Data diambil langsung dari API Tugas 3 (`GET /api/kandidat`).</p>
        </div>
        <input
          type="text"
          className="search-input"
          placeholder="Cari nama / no urut..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <p className="status-box">Memuat data kandidat...</p>}
      {error && <p className="status-box error">{error}</p>}

      {!loading && !error && kandidat.length === 0 && (
        <p className="status-box">Belum ada data kandidat.</p>
      )}

      <div className="grid">
        {kandidat.map((item) => (
          <article key={item._id} className="card kandidat-card">
            <div className="card-top">
              <span className="badge">No. Urut {item.noUrut}</span>
              <span className="fakultas-tag">
                {item.fakultasId?.kode || '-'} — {item.fakultasId?.nama || 'Fakultas'}
              </span>
            </div>

            <h2>{item.nama}</h2>
            <p className="wakil">Calon Wakil: {item.wakil}</p>

            <p className="visi">
              <strong>Visi:</strong> {item.profil?.visi || '-'}
            </p>

            <div className="meta-row">
              <span>Pendukung: <strong>{item.jumlahPendukung}</strong></span>
              <Link to={`/kandidat/${item._id}`} className="btn-outline">
                Detail
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}