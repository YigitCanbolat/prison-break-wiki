// pages/Home.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { LoadingState, ErrorState } from '../components/States';
import RandomQuote from '../components/RandomQuote';
import { useWatched } from './useWatched';

function stripHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '');
}

const FACTS = [
  { label: 'SEASONS', value: '5' },
  { label: 'EPISODES', value: '88' },
  { label: 'PREMIERED', value: '2005' },
  { label: 'NETWORK', value: 'FOX' },
];

export default function Home() {
  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // İzleme İlerlemesi Hesaplamaları
  const { watched } = useWatched();
  const totalEpisodes = 88; // Prison Break has 88 episodes
  const watchedCount = watched.length;
  const progressPercentage = Math.round((watchedCount / totalEpisodes) * 100) || 0;

  useEffect(() => {
    api.getShow()
      .then(setShow)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingState message="BREAKING OUT..." />;
  if (error) return <ErrorState message={error} />;

  return (
    <div className="min-h-screen">

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image with bars overlay */}
        <div className="absolute inset-0">
          {show?.image?.original ? (
            <img
              src={show.image.original}
              alt="Prison Break"
              className="w-full h-full object-cover opacity-15"
            />
          ) : (
            <div className="w-full h-full bg-prison-dark" />
          )}
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-prison-black/60 via-prison-black/40 to-prison-black" />
          {/* Bar overlay */}
          <div className="absolute inset-0 bar-overlay opacity-100" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 text-center px-4 animate-fade-up">
          <p className="font-mono text-prison-gold text-xs tracking-[0.5em] mb-6 animate-flicker">
            FOX RIVER STATE PENITENTIARY — 2005
          </p>
          <h1 className="font-display text-7xl md:text-9xl tracking-widest text-prison-cream gold-glow mb-4">
            PRISON
          </h1>
          <h1 className="font-display text-7xl md:text-9xl tracking-widest text-prison-gold mb-8">
            BREAK
          </h1>
          <div className="w-24 h-px bg-prison-gold mx-auto mb-8" />
          <p className="font-body text-xl text-prison-fog max-w-2xl mx-auto italic mb-12 leading-relaxed">
            "When an innocent man is condemned to death, his genius brother deliberately gets himself incarcerated with the prison blueprints tattooed on his body to break them both out."
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/seasons"
              className="bg-prison-gold text-prison-black font-display tracking-widest px-8 py-3 hover:bg-prison-amber transition-colors"
            >
              EXPLORE SEASONS
            </Link>
            <Link
              to="/cast"
              className="border border-prison-gold text-prison-gold font-display tracking-widest px-8 py-3 hover:bg-prison-gold/10 transition-colors"
            >
              VIEW CAST
            </Link>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-px h-12 bg-gradient-to-b from-prison-gold to-transparent mx-auto" />
        </div>
      </section>

      {/* STATS BAR */}
      <section className="border-y border-prison-steel/50 bg-prison-dark py-8">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-prison-steel/50">
          {FACTS.map(fact => (
            <div key={fact.label} className="text-center py-4 px-6">
              <p className="font-display text-4xl text-prison-gold mb-1">{fact.value}</p>
              <p className="font-mono text-xs tracking-widest text-prison-fog">{fact.label}</p>
            </div>
          ))}
        </div>
      </section>
      
      {/* ESCAPE PROGRESS */}
      <section className="max-w-4xl mx-auto px-4 pt-16">
        <div className="bg-prison-dark border border-prison-steel tattoo-border p-8 relative overflow-hidden group">
          {/* Background accent */}
          <div className="absolute inset-0 opacity-10 bg-bars-h pointer-events-none" />

          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row justify-between items-end mb-4 gap-4">
              <div>
                <p className="font-mono text-prison-gold text-xs tracking-widest mb-1">YOUR ESCAPE PLAN</p>
                <h2 className="font-display text-4xl text-prison-cream tracking-widest">EPISODES WATCHED</h2>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-display text-5xl text-prison-gold drop-shadow-[0_0_10px_rgba(201,168,76,0.5)]">
                  {progressPercentage}%
                </p>
                <p className="font-mono text-xs text-prison-fog tracking-widest">
                  {watchedCount} / {totalEpisodes} DECODED
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-6 bg-prison-black border border-prison-steel rounded-sm overflow-hidden mt-2 relative shadow-inner">
              <div
                className="h-full bg-prison-gold transition-all duration-1000 ease-out relative"
                style={{ width: `${progressPercentage}%` }}
              >
                {/* Animated diagonal stripes over the progress bar */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, #000 10px, #000 20px)' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SYNOPSIS */}
      <section className="max-w-4xl mx-auto px-4 py-20">
        <div className="flex items-center gap-4 mb-10">
          <div className="h-px flex-1 bg-prison-steel/50" />
          <h2 className="font-display tracking-widest text-3xl text-prison-cream">THE STORY</h2>
          <div className="h-px flex-1 bg-prison-steel/50" />
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="font-body text-lg text-prison-fog leading-relaxed">
              {show?.summary ? stripHtml(show.summary) : 'When Michael Scofield\'s brother Lincoln Burrows is wrongly convicted of murdering the Vice President\'s brother and sentenced to death, Michael devises an elaborate plan to help Lincoln escape from the Fox River State Penitentiary.'}
            </p>
          </div>
          <div className="space-y-4">
            {[
              { label: 'Genre', value: show?.genres?.join(', ') || 'Drama, Crime, Thriller' },
              { label: 'Status', value: show?.status || 'Ended' },
              { label: 'Runtime', value: show?.runtime ? `${show.runtime} min / episode` : '60 min / episode' },
              { label: 'Language', value: show?.language || 'English' },
              { label: 'Rating', value: show?.rating?.average ? `${show.rating.average}/10` : 'N/A' },
            ].map(item => (
              <div key={item.label} className="flex gap-4 border-b border-prison-steel/30 pb-3">
                <span className="font-mono text-xs text-prison-fog w-24 shrink-0 pt-1 uppercase tracking-wider">{item.label}</span>
                <span className="font-body text-prison-cream">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RANDOM QUOTE GENERATOR */}
      <section className="max-w-4xl mx-auto px-4 pb-20">
        <RandomQuote />
      </section>

      {/* NAVIGATION CARDS */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="flex items-center gap-4 mb-10">
          <div className="h-px flex-1 bg-prison-steel/50" />
          <h2 className="font-display tracking-widest text-3xl text-prison-cream">EXPLORE</h2>
          <div className="h-px flex-1 bg-prison-steel/50" />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { to: '/seasons', title: 'SEASONS', sub: 'Five seasons of escapes, twists & brotherhood', icon: '🗓' },
            { to: '/episodes', title: 'EPISODES', sub: 'Every plan, twist & betrayal', icon: '📺' },
            { to: '/cast', title: 'CAST', sub: 'The inmates & the officers', icon: '👤' },
          ].map(card => (
            <Link
              key={card.to}
              to={card.to}
              className="block bg-prison-dark border border-prison-steel tattoo-border card-hover p-8 group"
            >
              <div className="text-4xl mb-4">{card.icon}</div>
              <h3 className="font-display tracking-widest text-2xl text-prison-cream group-hover:text-prison-gold transition-colors mb-2">
                {card.title}
              </h3>
              <p className="font-mono text-sm text-prison-fog">{card.sub}</p>
              <div className="mt-4 w-8 h-px bg-prison-gold/50 group-hover:w-16 transition-all duration-300" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
