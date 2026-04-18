// pages/SeasonDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { LoadingState, ErrorState } from '../components/States';
import EpisodeCard from '../components/EpisodeCard';

export default function SeasonDetail() {
  const { id } = useParams();
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.getSeasonEpisodes(id)
      .then(setEpisodes)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="pt-24"><LoadingState message="LOADING SEASON..." /></div>;
  if (error) return <div className="pt-24"><ErrorState message={error} /></div>;

  const seasonNum = episodes[0]?.season || id;

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        <Link to="/seasons" className="inline-flex items-center gap-2 font-mono text-xs text-prison-fog hover:text-prison-gold transition-colors mb-8 tracking-wider">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          BACK TO SEASONS
        </Link>

        <div className="mb-12">
          <p className="font-mono text-prison-gold text-xs tracking-[0.4em] mb-2">SEASON</p>
          <h1 className="font-display text-6xl tracking-wider text-prison-cream mb-2">{seasonNum}</h1>
          <p className="font-mono text-sm text-prison-fog">{episodes.length} episodes</p>
          <div className="w-16 h-0.5 bg-prison-gold mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {episodes.map(ep => (
            <EpisodeCard key={ep.id} episode={ep} />
          ))}
        </div>
      </div>
    </div>
  );
}
