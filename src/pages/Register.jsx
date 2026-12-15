import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nama: '',
    email: '',
    password: '',
    konfirmasiPassword: '',
    role: 'admin',
    alamat: {
      kota: '',
      provinsi: '',
    },
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  // Handler nested state untuk form.alamat.kota & form.alamat.provinsi
  const handleAlamatChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      alamat: {
        ...prev.alamat,
        [name]: value,
      },
    }));
    setErrors((prev) => ({ ...prev, [`alamat.${name}`]: '' }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.nama.trim() || form.nama.trim().length < 3) {
      nextErrors.nama = 'Nama lengkap minimal 3 karakter.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Format email tidak valid.';
    }
    if (!form.password || form.password.length < 6) {
      nextErrors.password = 'Password minimal 6 karakter.';
    }
    if (form.konfirmasiPassword !== form.password) {
      nextErrors.konfirmasiPassword = 'Konfirmasi password tidak cocok.';
    }
    if (!form.alamat.kota.trim()) {
      nextErrors['alamat.kota'] = 'Kota pada alamat wajib diisi.';
    }
    if (!form.alamat.provinsi.trim()) {
      nextErrors['alamat.provinsi'] = 'Provinsi pada alamat wajib diisi.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setSubmitting(true);
      await register({
        nama: form.nama.trim(),
        email: form.email.trim(),
        password: form.password,
        role: form.role,
        alamat: {
          kota: form.alamat.kota.trim(),
          provinsi: form.alamat.provinsi.trim(),
        },
      });
      navigate('/login', {
        state: { successMessage: 'Registrasi berhasil! Silakan masuk dengan akun Anda.' },
      });
    } catch (err) {
      setServerError(err.response?.data?.message || 'Registrasi gagal. Periksa kembali data Anda.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="auth-wrapper">
      <div className="card auth-card">
        <span className="eyebrow">Kuis 3 &bull; Registrasi Akun</span>
        <h1 className="serif-title">Daftar Akun Baru</h1>
        <p className="auth-subtitle">
          Buat akun untuk mengelola data pasangan kandidat Pemilihan Raya Kampus.
        </p>

        {serverError && <p className="status-box error">{serverError}</p>}

        <form onSubmit={handleSubmit} noValidate className="form-stack">
          <div className="form-group">
            <label htmlFor="nama">Nama Lengkap</label>
            <input
              id="nama"
              name="nama"
              type="text"
              placeholder="Contoh: Agus Firman"
              value={form.nama}
              onChange={handleChange}
              className={errors.nama ? 'input-error' : ''}
            />
            {errors.nama && <span className="field-error">{errors.nama}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="nama@mhs.mdp.ac.id"
              value={form.email}
              onChange={handleChange}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="role">Peran Akun (Role)</label>
            <select id="role" name="role" value={form.role} onChange={handleChange}>
              <option value="admin">Admin (Bisa Tambah, Edit, &amp; Hapus)</option>
              <option value="user">User (Pengguna Biasa)</option>
            </select>
          </div>

          <div className="nested-section">
            <h3>Alamat Domisili (Nested Object)</h3>

            <div className="form-group">
              <label htmlFor="kota">Kota / Kabupaten</label>
              <input
                id="kota"
                name="kota"
                type="text"
                placeholder="Contoh: Palembang"
                value={form.alamat.kota}
                onChange={handleAlamatChange}
                className={errors['alamat.kota'] ? 'input-error' : ''}
              />
              {errors['alamat.kota'] && (
                <span className="field-error">{errors['alamat.kota']}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="provinsi">Provinsi</label>
              <input
                id="provinsi"
                name="provinsi"
                type="text"
                placeholder="Contoh: Sumatera Selatan"
                value={form.alamat.provinsi}
                onChange={handleAlamatChange}
                className={errors['alamat.provinsi'] ? 'input-error' : ''}
              />
              {errors['alamat.provinsi'] && (
                <span className="field-error">{errors['alamat.provinsi']}</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Minimal 6 karakter"
              value={form.password}
              onChange={handleChange}
              className={errors.password ? 'input-error' : ''}
            />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="konfirmasiPassword">Konfirmasi Password</label>
            <input
              id="konfirmasiPassword"
              name="konfirmasiPassword"
              type="password"
              placeholder="Ulangi password"
              value={form.konfirmasiPassword}
              onChange={handleChange}
              className={errors.konfirmasiPassword ? 'input-error' : ''}
            />
            {errors.konfirmasiPassword && (
              <span className="field-error">{errors.konfirmasiPassword}</span>
            )}
          </div>

          <button type="submit" className="btn-primary btn-full" disabled={submitting}>
            {submitting ? 'Memproses...' : 'Daftar Sekarang'}
          </button>
        </form>

        <p className="auth-footer">
          Sudah punya akun? <Link to="/login">Masuk di sini</Link>
        </p>
      </div>
    </section>
  );
}