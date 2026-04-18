// components/EpisodeCard.jsx
import { Link } from 'react-router-dom';
import StarRating from './StarRating';
import { useWatched } from '../pages/useWatched';

function stripHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '').slice(0, 120) + '...';
}

export default function EpisodeCard({ episode }) {
  const { isWatched, toggleWatched } = useWatched();
  const watched = isWatched(episode.id);

  return (
    <Link
      to={`/episodes/${episode.id}`}
      className="block bg-prison-dark border border-prison-steel tattoo-border card-hover group animate-fade-up"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-video bg-prison-gray">
        {episode.image ? (
          <img
            src={episode.image.medium}
            alt={episode.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bar-overlay">
            <span className="font-display text-prison-bar text-4xl z-10 relative">S{String(episode.season).padStart(2,'0')}E{String(episode.number).padStart(2,'0')}</span>
          </div>
        )}
        {/* Episode badge */}
        <div className="absolute top-2 left-2 bg-prison-black/80 border border-prison-gold/40 px-2 py-1">
          <span className="font-mono text-xs text-prison-gold">
            S{String(episode.season).padStart(2,'0')} E{String(episode.number).padStart(2,'0')}
          </span>
        </div>
        {episode.rating?.average && (
          <div className="absolute top-2 right-2 bg-prison-black/80 border border-prison-gold/40 px-2 py-1 flex items-center gap-1">
            <span className="text-prison-gold text-xs">★</span>
            <span className="font-mono text-xs text-prison-cream">{episode.rating.average}</span>
          </div>
        )}
        
        {/* Watched Toggle Button */}
        <div 
          role="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWatched(episode.id);
          }}
          className={`absolute bottom-2 right-2 px-2 py-1 border flex items-center gap-1 transition-all duration-300 z-20 ${
            watched
              ? 'bg-prison-gold text-prison-dark border-prison-gold shadow-[0_0_10px_rgba(201,168,76,0.5)]'
              : 'bg-prison-black/80 text-prison-fog border-prison-bar hover:border-prison-gold hover:text-prison-gold'
          }`}
          title={watched ? "Mark as Unwatched" : "Mark as Watched"}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {watched 
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
            }
          </svg>
          <span className="font-mono text-xs">{watched ? 'WATCHED' : 'UNWATCHED'}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display tracking-wider text-lg text-prison-cream group-hover:text-prison-gold transition-colors mb-1 truncate">
          {episode.name}
        </h3>
        <p className="font-mono text-xs text-prison-fog mb-2">{episode.airdate}</p>
        {episode.summary && (
          <p className="font-body text-sm text-prison-fog leading-relaxed line-clamp-2">
            {stripHtml(episode.summary)}
          </p>
        )}
        
        {/* Rating System (preventDefault to stop Link navigation) */}
        <div onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}>
          <StarRating episodeId={episode.id} />
        </div>
      </div>
    </Link>
  );
}
