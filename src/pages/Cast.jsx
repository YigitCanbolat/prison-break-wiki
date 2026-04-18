// pages/Cast.jsx
import { useState, useEffect, useMemo } from 'react';
import { api } from '../services/api';
import { LoadingState, ErrorState } from '../components/States';
import CastCard from '../components/CastCard';
import SearchBar from '../components/SearchBar';

export default function Cast() {
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.getCast()
      .then(setCast)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    if (!search.trim()) return cast;
    const q = search.toLowerCase();
    return cast.filter(m =>
      m.person.name.toLowerCase().includes(q) ||
      m.character.name.toLowerCase().includes(q)
    );
  }, [cast, search]);

  if (loading) return <div className="pt-24"><LoadingState message="IDENTIFYING INMATES..." /></div>;
  if (error) return <div className="pt-24"><ErrorState message={error} /></div>;

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="mb-10">
          <p className="font-mono text-prison-gold text-xs tracking-[0.4em] mb-3">INMATES & OFFICERS</p>
          <h1 className="font-display text-6xl md:text-7xl tracking-wider text-prison-cream mb-4">CAST</h1>
          <div className="w-16 h-0.5 bg-prison-gold" />
        </div>

        {/* Search */}
        <div className="max-w-md mb-10">
          <SearchBar value={search} onChange={setSearch} placeholder="Search by actor or character name..." />
        </div>

        <p className="font-mono text-xs text-prison-fog mb-6 tracking-wider">
          {filtered.length} RESULTS
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-display text-2xl text-prison-fog tracking-wider">NO RESULTS FOUND</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filtered.map(member => (
              <CastCard key={member.person.id} member={member} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
