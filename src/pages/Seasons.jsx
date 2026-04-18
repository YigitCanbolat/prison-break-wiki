// pages/Seasons.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { LoadingState, ErrorState } from '../components/States';

function stripHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '');
}

const SEASON_SUBTITLES = {
  1: 'Fox River State Penitentiary',
  2: 'The Great Escape',
  3: 'Penitenciaria Federal de Sona',
  4: 'The Company & Beyond',
};

export default function Seasons() {
  const [seasons, setSeasons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.getSeasons()
      .then(setSeasons)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="pt-24"><LoadingState message="MAPPING THE ESCAPE ROUTES..." /></div>;
  if (error) return <div className="pt-24"><ErrorState message={error} /></div>;

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* Page header */}
        <div className="mb-14">
          <p className="font-mono text-prison-gold text-xs tracking-[0.4em] mb-3">BROWSE BY</p>
          <h1 className="font-display text-6xl md:text-7xl tracking-wider text-prison-cream mb-4">SEASONS</h1>
          <div className="w-16 h-0.5 bg-prison-gold" />
        </div>

        {/* Season cards */}
        <div className="space-y-8">
          {seasons.map((season, idx) => (
            <Link
              key={season.id}
              to={`/seasons/${season.id}`}
              className="block group"
            >
              <div className="bg-prison-dark border border-prison-steel tattoo-border card-hover flex flex-col md:flex-row overflow-hidden">
                {/* Season number — big */}
                <div className="md:w-64 shrink-0 bg-prison-gray flex items-center justify-center p-10 border-b md:border-b-0 md:border-r border-prison-steel bar-overlay relative">
                  <div className="relative z-10 text-center">
                    <p className="font-mono text-xs text-prison-fog tracking-widest mb-2">SEASON</p>
                    <p className="font-display text-8xl text-prison-gold group-hover:scale-110 transition-transform duration-300">
                      {season.number}
                    </p>
                  </div>
                </div>

                {/* Season info */}
                <div className="flex-1 p-8">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h2 className="font-display text-3xl tracking-wider text-prison-cream group-hover:text-prison-gold transition-colors mb-1">
                        {SEASON_SUBTITLES[season.number] || `Season ${season.number}`}
                      </h2>
                      <p className="font-mono text-xs text-prison-fog tracking-wider">
                        {season.premiereDate} – {season.endDate || 'ONGOING'}
                      </p>
                    </div>
                    <div className="shrink-0 bg-prison-black/50 border border-prison-gold/30 px-4 py-2 text-center">
                      <p className="font-display text-2xl text-prison-gold">{season.episodeOrder || '?'}</p>
                      <p className="font-mono text-xs text-prison-fog tracking-wider">EPISODES</p>
                    </div>
                  </div>

                  {season.summary && (
                    <p className="font-body text-prison-fog leading-relaxed mb-6 max-w-2xl">
                      {stripHtml(season.summary).slice(0, 250)}...
                    </p>
                  )}

                  <div className="flex items-center gap-2 text-prison-gold">
                    <span className="font-display tracking-widest text-sm">VIEW EPISODES</span>
                    <svg className="w-4 h-4 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
