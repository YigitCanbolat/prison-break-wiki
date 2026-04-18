// pages/EpisodeDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { LoadingState, ErrorState } from '../components/States';

function stripHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '');
}

export default function EpisodeDetail() {
  const { id } = useParams();
  const [episode, setEpisode] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.getEpisode(id)
      .then(setEpisode)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="pt-24"><LoadingState message="DECODING..." /></div>;
  if (error) return <div className="pt-24"><ErrorState message={error} /></div>;
  if (!episode) return null;

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4">

        <Link to="/episodes" className="inline-flex items-center gap-2 font-mono text-xs text-prison-fog hover:text-prison-gold transition-colors mb-8 tracking-wider">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          BACK TO EPISODES
        </Link>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Image */}
          <div className="relative">
            {episode.image?.original ? (
              <img
                src={episode.image.original}
                alt={episode.name}
                className="w-full object-cover border border-prison-steel"
              />
            ) : (
              <div className="aspect-video bg-prison-gray border border-prison-steel flex items-center justify-center bar-overlay">
                <span className="font-display text-5xl text-prison-bar z-10 relative">
                  S{String(episode.season).padStart(2,'0')}E{String(episode.number).padStart(2,'0')}
                </span>
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-prison-gold border border-prison-gold/40 px-2 py-1">
                S{String(episode.season).padStart(2,'0')} E{String(episode.number).padStart(2,'0')}
              </span>
              {episode.rating?.average && (
                <span className="font-mono text-xs text-prison-fog">★ {episode.rating.average}</span>
              )}
            </div>

            <h1 className="font-display text-4xl md:text-5xl tracking-wider text-prison-cream mb-3">
              {episode.name}
            </h1>
            <div className="w-12 h-0.5 bg-prison-gold mb-6" />

            <div className="space-y-3 mb-8">
              {[
                { label: 'Air Date', value: episode.airdate },
                { label: 'Air Time', value: episode.airtime || 'N/A' },
                { label: 'Runtime', value: episode.runtime ? `${episode.runtime} min` : 'N/A' },
              ].map(item => (
                <div key={item.label} className="flex gap-4 border-b border-prison-steel/30 pb-3">
                  <span className="font-mono text-xs text-prison-fog w-24 shrink-0 pt-1 uppercase tracking-wider">{item.label}</span>
                  <span className="font-body text-prison-cream">{item.value}</span>
                </div>
              ))}
            </div>

            {episode.summary && (
              <div>
                <p className="font-mono text-xs text-prison-fog tracking-widest mb-3">SYNOPSIS</p>
                <p className="font-body text-lg text-prison-fog leading-relaxed">
                  {stripHtml(episode.summary)}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation between episodes */}
        <div className="mt-16 flex justify-between border-t border-prison-steel/30 pt-8">
          <Link
            to="/episodes"
            className="font-display tracking-widest text-sm text-prison-fog hover:text-prison-gold transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            ALL EPISODES
          </Link>
          <Link
            to="/seasons"
            className="font-display tracking-widest text-sm text-prison-fog hover:text-prison-gold transition-colors flex items-center gap-2"
          >
            SEASONS
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
