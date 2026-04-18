// pages/Episodes.jsx
import { useState, useEffect, useMemo } from 'react';
import { api } from '../services/api';
import { LoadingState, ErrorState } from '../components/States';
import EpisodeCard from '../components/EpisodeCard';
import SearchBar from '../components/SearchBar';
import EpisodeSkeleton from '../components/EpisodeSkeleton';

export default function Episodes() {
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [seasonFilter, setSeasonFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [page, setPage] = useState(1);
  const PER_PAGE = 12;

  useEffect(() => {
    api.getEpisodes()
      .then(data => {
        // Özel bölümleri (null) ve The Final Break filmini (S04E23, S04E24) filtreleyip tam 88 bölüme düşürüyoruz
        const validEpisodes = data.filter(ep => {
          if (ep.number === null || ep.name === 'null') return false; // Kamera arkası/özet bölümler
          if (ep.season === 4 && (ep.number === 23 || ep.number === 24)) return false; // Sonradan çıkan 2 bölümlük film
          return true;
        });
        setEpisodes(validEpisodes);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const seasons = useMemo(() => {
    const s = [...new Set(episodes.map(e => e.season))].sort((a, b) => a - b);
    return s;
  }, [episodes]);

  const filtered = useMemo(() => {
    let list = episodes;
    if (seasonFilter !== 'all') list = list.filter(e => e.season === Number(seasonFilter));
    if (search.trim()) list = list.filter(e => e.name.toLowerCase().includes(search.toLowerCase()));
    
    // Sorting Operation
    let sortedList = [...list];
    if (sortBy === 'rating-desc') {
      sortedList.sort((a, b) => (b.rating?.average || 0) - (a.rating?.average || 0));
    }
    return sortedList;
  }, [episodes, seasonFilter, search, sortBy]);

  const paginated = filtered.slice(0, page * PER_PAGE);
  const hasMore = paginated.length < filtered.length;

  // Reset page on filter/search/sort change
  useEffect(() => { setPage(1); }, [search, seasonFilter, sortBy]);

  // Skeleton Loading Screen
  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-10">
            <p className="font-mono text-prison-gold text-xs tracking-[0.4em] mb-3">COMPLETE LIST</p>
            <h1 className="font-display text-6xl md:text-7xl tracking-wider text-prison-cream mb-4">EPISODES</h1>
            <div className="w-16 h-0.5 bg-prison-gold" />
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(12)].map((_, i) => (
              <EpisodeSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }
  if (error) return <div className="pt-24"><ErrorState message={error} /></div>;

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="mb-10">
          <p className="font-mono text-prison-gold text-xs tracking-[0.4em] mb-3">COMPLETE LIST</p>
          <h1 className="font-display text-6xl md:text-7xl tracking-wider text-prison-cream mb-4">EPISODES</h1>
          <div className="w-16 h-0.5 bg-prison-gold" />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <div className="flex-1">
            <SearchBar value={search} onChange={setSearch} placeholder="Search episodes by name..." />
          </div>
          <select
            value={seasonFilter}
            onChange={e => setSeasonFilter(e.target.value)}
            className="bg-prison-gray border border-prison-steel focus:border-prison-gold outline-none
                       px-4 py-3 font-mono text-sm text-prison-cream transition-colors duration-200 min-w-40"
          >
            <option value="all">ALL SEASONS</option>
            {seasons.map(s => (
              <option key={s} value={s}>SEASON {s}</option>
            ))}
          </select>
          
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="bg-prison-gray border border-prison-steel focus:border-prison-gold outline-none
                       px-4 py-3 font-mono text-sm text-prison-cream transition-colors duration-200 min-w-40"
          >
            <option value="default">DEFAULT ORDER</option>
            <option value="rating-desc">HIGHEST RATING</option>
          </select>
        </div>

        {/* Results count */}
        <p className="font-mono text-xs text-prison-fog mb-6 tracking-wider">
          SHOWING {paginated.length} OF {filtered.length} EPISODES
        </p>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-display text-2xl text-prison-fog tracking-wider">NO EPISODES FOUND</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {paginated.map(ep => (
              <EpisodeCard key={ep.id} episode={ep} />
            ))}
          </div>
        )}

        {/* Load more */}
        {hasMore && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setPage(p => p + 1)}
              className="border border-prison-gold text-prison-gold font-display tracking-widest px-10 py-3 hover:bg-prison-gold/10 transition-colors"
            >
              LOAD MORE
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
