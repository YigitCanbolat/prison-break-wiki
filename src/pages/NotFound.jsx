import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen pt-24 pb-20 flex items-center justify-center relative overflow-hidden">
      {/* Arkaplan hapishane parmaklıkları */}
      <div className="absolute inset-0 bar-overlay opacity-30 pointer-events-none" />

      <div className="relative z-10 text-center px-4">
        <h1 className="font-display text-8xl md:text-9xl text-prison-gold mb-4 animate-flicker">404</h1>
        <p className="font-mono text-xl tracking-[0.3em] text-prison-cream mb-2">DEAD END</p>
        <p className="font-body text-prison-fog text-lg mb-8 max-w-md mx-auto">
          You took a wrong turn in the ventilation ducts. This escape route doesn't exist.
        </p>

        <Link
          to="/"
          className="inline-block border border-prison-gold text-prison-gold font-display tracking-widest px-8 py-3 hover:bg-prison-gold/10 transition-colors"
        >
          RETURN TO CELL
        </Link>
      </div>
    </div>
  );
}