import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import ProtectedRoute from '@/components/ProtectedRoute';
import Home from '@/pages/Home';
import KandidatList from '@/pages/KandidatList';
import KandidatDetail from '@/pages/KandidatDetail';
import KandidatForm from '@/pages/KandidatForm';
import Login from '@/pages/Login';
import Register from '@/pages/Register';

export default function App() {
  const npm = import.meta.env.VITE_STUDENT_NPM || '2428240144';

  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Navbar />

          <main className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/kandidat" element={<KandidatList />} />
              <Route
                path="/kandidat/tambah"
                element={
                  <ProtectedRoute>
                    <KandidatForm />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/kandidat/edit/:id"
                element={
                  <ProtectedRoute>
                    <KandidatForm />
                  </ProtectedRoute>
                }
              />
              <Route path="/kandidat/:id" element={<KandidatDetail />} />
            </Routes>
          </main>

          <footer className="footer">
            PAW II &bull; Agus Firman &bull; <strong>NPM: {npm}</strong>
          </footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}