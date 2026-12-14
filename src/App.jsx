import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Home from '@/pages/Home';
import KandidatList from '@/pages/KandidatList';
import KandidatDetail from '@/pages/KandidatDetail';

export default function App() {
  const npm = import.meta.env.VITE_STUDENT_NPM || '2428240144';

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/kandidat" element={<KandidatList />} />
            <Route path="/kandidat/:id" element={<KandidatDetail />} />
          </Routes>
        </main>
        <footer className="footer">
          PAW II &bull; Agus Firman &bull; NPM: <strong>{npm}</strong>
        </footer>
      </div>
    </BrowserRouter>
  );
}