import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axiosClient from '@/api/axiosClient';

const JALUR_OPTIONS = ['Independen', 'BEM', 'Koalisi UKM', 'Himpunan Jurusan'];

export default function KandidatForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [fakultasList, setFakultasList] = useState([]);
  const [form, setForm] = useState({
    noUrut: '',
    nama: '',
    wakil: '',
    fakultasId: '',
    jumlahPendukung: 0,
    jalur: [],
    profil: {
      visi: '',
      misi: '',
    },
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  // Ambil daftar fakultas untuk dropdown & data kandidat jika mode edit
  useEffect(() => {
    async function loadInitialData() {
      try {
        const fakRes = await axiosClient.get('/fakultas');
        setFakultasList(fakRes.data?.data || []);

        if (isEdit) {
          setLoading(true);
          const kandRes = await axiosClient.get(`/kandidat/${id}`);
          const d = kandRes.data?.data;
          if (d) {
            setForm({
              noUrut: d.noUrut ?? '',
              nama: d.nama ?? '',
              wakil: d.wakil ?? '',
              fakultasId: d.fakultasId?._id || d.fakultasId || '',
              jumlahPendukung: d.jumlahPendukung ?? 0,
              jalur: Array.isArray(d.jalur) ? d.jalur : [],
              profil: {
                visi: d.profil?.visi ?? '',
                misi: d.profil?.misi ?? '',
              },
            });
          }
        }
      } catch (err) {
        setServerError(err.response?.data?.message || 'Gagal memuat data awal dari server.');
      } finally {
        setLoading(false);
      }
    }

    loadInitialData();
  }, [id, isEdit]);

  // Handler field level utama
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  // Handler nested state (form.profil.visi & form.profil.misi)
  const handleProfilChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      profil: {
        ...prev.profil,
        [name]: value,
      },
    }));
    setErrors((prev) => ({ ...prev, [`profil.${name}`]: '' }));
  };

  // Handler checkbox array jalur
  const handleJalurToggle = (opsi) => {
    setForm((prev) => {
      const exists = prev.jalur.includes(opsi);
      return {
        ...prev,
        jalur: exists ? prev.jalur.filter((j) => j !== opsi) : [...prev.jalur, opsi],
      };
    });
    setErrors((prev) => ({ ...prev, jalur: '' }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!String(form.noUrut).trim()) nextErrors.noUrut = 'Nomor urut wajib diisi.';
    if (!form.nama.trim() || form.nama.trim().length < 3) {
      nextErrors.nama = 'Nama calon ketua minimal 3 karakter.';
    }
    if (!form.wakil.trim() || form.wakil.trim().length < 3) {
      nextErrors.wakil = 'Nama calon wakil minimal 3 karakter.';
    }
    if (!form.fakultasId) nextErrors.fakultasId = 'Fakultas wajib dipilih.';
    if (Number(form.jumlahPendukung) < 0 || Number.isNaN(Number(form.jumlahPendukung))) {
      nextErrors.jumlahPendukung = 'Jumlah pendukung tidak boleh negatif.';
    }
    if (!form.profil.visi.trim() || form.profil.visi.trim().length < 10) {
      nextErrors['profil.visi'] = 'Visi minimal 10 karakter.';
    }
    if (!form.profil.misi.trim() || form.profil.misi.trim().length < 10) {
      nextErrors['profil.misi'] = 'Misi minimal 10 karakter.';
    }
    if (form.jalur.length === 0) {
      nextErrors.jalur = 'Pilih minimal 1 jalur pengusung.';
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

    const payload = {
      noUrut: String(form.noUrut).trim(),
      nama: form.nama.trim(),
      wakil: form.wakil.trim(),
      fakultasId: form.fakultasId,
      jumlahPendukung: Number(form.jumlahPendukung),
      jalur: form.jalur,
      profil: {
        visi: form.profil.visi.trim(),
        misi: form.profil.misi.trim(),
      },
    };

    try {
      setSubmitting(true);
      if (isEdit) {
        await axiosClient.put(`/kandidat/${id}`, payload);
      } else {
        await axiosClient.post('/kandidat', payload);
      }
      navigate('/kandidat');
    } catch (err) {
      setServerError(
        err.response?.data?.message || 'Gagal menyimpan data kandidat. Pastikan Anda sudah login.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="status-box">Memuat data formulir...</p>;

  return (
    <section>
      <Link to="/kandidat" className="back-link">
        &larr; Kembali ke Daftar Kandidat
      </Link>

      <div className="card">
        <span className="eyebrow">
          {isEdit ? 'CRUD • Update Kandidat' : 'Kuis 3 & CRUD • Tambah Kandidat'}
        </span>
        <h1 className="serif-title" style={{ marginTop: 0, marginBottom: '0.35rem' }}>
          {isEdit ? 'Edit Data Pasangan Kandidat' : 'Tambah Pasangan Kandidat Baru'}
        </h1>
        <p className="hero-subtitle" style={{ marginBottom: '1.5rem' }}>
          Lengkapi informasi calon ketua, wakil, fakultas, serta profil visi dan misi.
        </p>

        {serverError && <p className="status-box error">{serverError}</p>}

        <form onSubmit={handleSubmit} noValidate className="form-stack">
          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="noUrut">Nomor Urut</label>
              <input
                id="noUrut"
                name="noUrut"
                type="text"
                placeholder="Contoh: 04"
                value={form.noUrut}
                onChange={handleChange}
                className={errors.noUrut ? 'input-error' : ''}
              />
              {errors.noUrut && <span className="field-error">{errors.noUrut}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="fakultasId">Fakultas</label>
              <select
                id="fakultasId"
                name="fakultasId"
                value={form.fakultasId}
                onChange={handleChange}
                className={errors.fakultasId ? 'input-error' : ''}
              >
                <option value="">-- Pilih Fakultas --</option>
                {fakultasList.map((fak) => (
                  <option key={fak._id} value={fak._id}>
                    {fak.kode} &mdash; {fak.nama}
                  </option>
                ))}
              </select>
              {errors.fakultasId && <span className="field-error">{errors.fakultasId}</span>}
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="nama">Nama Calon Ketua</label>
              <input
                id="nama"
                name="nama"
                type="text"
                placeholder="Nama lengkap ketua"
                value={form.nama}
                onChange={handleChange}
                className={errors.nama ? 'input-error' : ''}
              />
              {errors.nama && <span className="field-error">{errors.nama}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="wakil">Nama Calon Wakil</label>
              <input
                id="wakil"
                name="wakil"
                type="text"
                placeholder="Nama lengkap wakil"
                value={form.wakil}
                onChange={handleChange}
                className={errors.wakil ? 'input-error' : ''}
              />
              {errors.wakil && <span className="field-error">{errors.wakil}</span>}
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="jumlahPendukung">Jumlah Pendukung</label>
              <input
                id="jumlahPendukung"
                name="jumlahPendukung"
                type="number"
                min="0"
                value={form.jumlahPendukung}
                onChange={handleChange}
                className={errors.jumlahPendukung ? 'input-error' : ''}
              />
              {errors.jumlahPendukung && (
                <span className="field-error">{errors.jumlahPendukung}</span>
              )}
            </div>

            <div className="form-group">
              <label>Jalur Pengusung</label>
              <div className="checkbox-group">
                {JALUR_OPTIONS.map((opsi) => (
                  <label key={opsi} className="checkbox-pill">
                    <input
                      type="checkbox"
                      checked={form.jalur.includes(opsi)}
                      onChange={() => handleJalurToggle(opsi)}
                    />
                    <span>{opsi}</span>
                  </label>
                ))}
              </div>
              {errors.jalur && <span className="field-error">{errors.jalur}</span>}
            </div>
          </div>

          <div className="nested-section">
            <h3>Profil Visi &amp; Misi (Nested Object)</h3>

            <div className="form-group">
              <label htmlFor="visi">Visi Utama</label>
              <textarea
                id="visi"
                name="visi"
                rows="3"
                placeholder="Tuliskan visi utama pasangan kandidat..."
                value={form.profil.visi}
                onChange={handleProfilChange}
                className={errors['profil.visi'] ? 'input-error' : ''}
              />
              {errors['profil.visi'] && (
                <span className="field-error">{errors['profil.visi']}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="misi">Misi &amp; Program Kerja</label>
              <textarea
                id="misi"
                name="misi"
                rows="4"
                placeholder="Tuliskan misi dan program unggulan..."
                value={form.profil.misi}
                onChange={handleProfilChange}
                className={errors['profil.misi'] ? 'input-error' : ''}
              />
              {errors['profil.misi'] && (
                <span className="field-error">{errors['profil.misi']}</span>
              )}
            </div>
          </div>

          <div className="actions">
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting
                ? 'Menyimpan...'
                : isEdit
                  ? 'Simpan Perubahan'
                  : 'Tambahkan Kandidat'}
            </button>
            <Link to="/kandidat" className="btn-outline">
              Batal
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}