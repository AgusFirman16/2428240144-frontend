import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axiosClient from '@/api/axiosClient';

export default function KandidatDetail() {
  const { id } = useParams();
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

  if (loading) return <p className="status-box">Memuat detail kandidat...</p>;
  if (error) return <p className="status-box error">{error}</p>;
  if (!data) return <p className="status-box">Data kandidat tidak ditemukan.</p>;

  return (
    <section className="card">
      <Link to="/kandidat" className="back-link">
        &larr; Kembali ke Daftar Kandidat
      </Link>

      <div className="card-top" style={{ marginTop: '1rem' }}>
        <span className="badge">No. Urut {data.noUrut}</span>
        <span className="fakultas-tag">
          {data.fakultasId?.kode} — {data.fakultasId?.nama}
        </span>
      </div>

      <h1>
        {data.nama} &amp; {data.wakil}
      </h1>

      <div className="detail-list">
        <p><strong>Jumlah Pendukung:</strong> {data.jumlahPendukung} suara</p>
        <p><strong>Jalur Pengusung:</strong> {data.jalur?.join(', ') || '-'}</p>
        <p><strong>Visi:</strong> {data.profil?.visi || '-'}</p>
        <p><strong>Misi:</strong> {data.profil?.misi || '-'}</p>
      </div>
    </section>
  );
}