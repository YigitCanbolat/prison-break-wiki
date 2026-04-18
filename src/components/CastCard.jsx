// components/CastCard.jsx
import { Link } from 'react-router-dom';

export default function CastCard({ member }) {
  const { person, character } = member;

  return (
    <Link
      to={`/cast/${person.id}`}
      className="block bg-prison-dark border border-prison-steel tattoo-border card-hover group animate-fade-up"
    >
      {/* Photo */}
      <div className="relative aspect-[3/4] bg-prison-gray overflow-hidden">
        {person.image ? (
          <img
            src={person.image.medium}
            alt={person.name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bar-overlay">
            <svg className="w-16 h-16 text-prison-bar z-10 relative" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </div>
        )}
        {/* Gold overlay on hover */}
        <div className="absolute inset-0 bg-prison-gold/0 group-hover:bg-prison-gold/10 transition-colors duration-300" />
      </div>

      {/* Info */}
      <div className="p-3 border-t border-prison-steel/50">
        <p className="font-display tracking-wider text-prison-cream group-hover:text-prison-gold transition-colors truncate">
          {character.name}
        </p>
        <p className="font-mono text-xs text-prison-fog mt-0.5 truncate">{person.name}</p>
      </div>
    </Link>
  );
}
