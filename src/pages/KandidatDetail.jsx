import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axiosClient from '@/api/axiosClient';
import { useAuth } from '@/context/AuthContext';

export default function KandidatDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchDetail() {
      try {
        setLoading(true);
        const res = await axiosClient.get(`/kandidat/${id}`);
        setData(res.data?.data || null);
      } catch (err) {
        setError(err.response?.data?.message || 'Gagal memuat detail kandidat.');
      } finally {
        setLoading(false);
      }
    }

    fetchDetail();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm(`Yakin ingin menghapus kandidat "${data?.nama}"?`)) return;
    try {
      await axiosClient.delete(`/kandidat/${id}`);
      navigate('/kandidat');
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menghapus kandidat.');
    }
  };

  if (loading) return <p className="status-box">Memuat profil kandidat...</p>;
  if (error) return <p className="status-box error">{error}</p>;
  if (!data) return <p className="status-box">Data kandidat tidak ditemukan.</p>;

  return (
    <section>
      <Link to="/kandidat" className="back-link">
        &larr; Kembali ke Daftar Kandidat
      </Link>

      <div className="card">
        <div className="detail-header">
          <div>
            <div className="card-top" style={{ marginBottom: '0.5rem' }}>
              <span className="badge">No. Urut {data.noUrut}</span>
              <span className="fakultas-tag">
                {data.fakultasId?.kode} &mdash; {data.fakultasId?.nama}
              </span>
            </div>
            <h1 className="serif-title">{data.nama}</h1>
            <p className="wakil" style={{ fontSize: '0.96rem' }}>
              Calon Wakil Ketua: <strong>{data.wakil}</strong>
            </p>
          </div>

          <div className="detail-stat">
            <span>Total Pendukung</span>
            <strong>{data.jumlahPendukung}</strong>
          </div>
        </div>

        <div className="detail-grid">
          <div className="detail-panel">
            <h3>Visi</h3>
            <p>{data.profil?.visi || '-'}</p>
          </div>

          <div className="detail-panel">
            <h3>Misi</h3>
            <p>{data.profil?.misi || '-'}</p>
          </div>
        </div>

        <div className="detail-panel">
          <h3>Jalur Pengusung</h3>
          <div className="tag-row" style={{ marginBottom: 0, marginTop: '0.5rem' }}>
            {data.jalur?.length ? (
              data.jalur.map((item, idx) => (
                <span key={idx} className="mini-tag">
                  {item}
                </span>
              ))
            ) : (
              <span>-</span>
            )}
          </div>
        </div>

        {isAuthenticated && (
          <div className="actions" style={{ marginTop: '1.5rem' }}>
            <Link to={`/kandidat/edit/${data._id}`} className="btn-primary">
              Edit Kandidat
            </Link>
            <button type="button" onClick={handleDelete} className="btn-danger">
              Hapus Kandidat
            </button>
          </div>
        )}
      </div>
    </section>
  );
}