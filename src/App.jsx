// App.jsx
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Seasons from './pages/Seasons';
import SeasonDetail from './pages/SeasonDetail';
import Episodes from './pages/Episodes';
import EpisodeDetail from './pages/EpisodeDetail';
import Cast from './pages/Cast';
import CastDetail from './pages/CastDetail';
import NotFound from './pages/NotFound';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-prison-black">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/seasons" element={<Seasons />} />
          <Route path="/seasons/:id" element={<SeasonDetail />} />
          <Route path="/episodes" element={<Episodes />} />
          <Route path="/episodes/:id" element={<EpisodeDetail />} />
          <Route path="/cast" element={<Cast />} />
          <Route path="/cast/:id" element={<CastDetail />} />
          
          {/* Show 404 screen for all unmatched routes (pages) */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      
      {/* Added globally to appear on every page */}
      <ScrollToTop />
      <Footer />
    </div>
  );
}
