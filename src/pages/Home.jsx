import { Link } from 'react-router-dom';

export default function Home() {
  const apiUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';
  const npm = import.meta.env.VITE_STUDENT_NPM || '2428240144';

  return (
    <section className="card hero-card">
      <span className="eyebrow">PAW II &bull; Vite + React</span>
      <h1 className="serif-title">Sistem Informasi Pemilihan Raya Kampus</h1>
      <p className="hero-subtitle">
        Portal web modern untuk menelusuri profil pasangan calon, visi misi, serta sebaran
        fakultas yang terhubung langsung dengan REST API Tugas 3.
      </p>

      <div className="info-grid">
        <div className="info-box">
          <span>Identitas Mahasiswa</span>
          <strong>Agus Firman ({npm})</strong>
        </div>
        <div className="info-box">
          <span>Konfigurasi API (.env)</span>
          <code>{apiUrl}</code>
        </div>
        <div className="info-box">
          <span>Topik Resource</span>
          <strong>Kandidat &amp; Fakultas</strong>
        </div>
      </div>

      <div className="actions">
        <Link to="/kandidat" className="btn-primary">
          Jelajahi Daftar Kandidat &rarr;
        </Link>
      </div>
    </section>
  );
}