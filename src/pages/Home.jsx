import { Link } from 'react-router-dom';

export default function Home() {
  const apiUrl = import.meta.env.VITE_API_BASE_URL;
  const npm = import.meta.env.VITE_STUDENT_NPM || '2428240144';

  return (
    <section className="card">
      <h1>Pemilihan Raya Kampus (PAW II)</h1>
      <p>
        Aplikasi frontend React + Vite untuk mengonsumsi REST API Tugas 3 (Kandidat &amp; Fakultas).
      </p>

      <div className="info-grid">
        <div className="info-box">
          <span>Mahasiswa</span>
          <strong>Agus Firman ({npm})</strong>
        </div>
        <div className="info-box">
          <span>Endpoint API (.env)</span>
          <code>{apiUrl}</code>
        </div>
      </div>

      <div className="actions">
        <Link to="/kandidat" className="btn-primary">
          Lihat Daftar Kandidat
        </Link>
      </div>
    </section>
  );
}