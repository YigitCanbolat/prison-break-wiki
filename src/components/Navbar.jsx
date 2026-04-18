// components/Navbar.jsx
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { path: '/', label: 'HOME' },
  { path: '/seasons', label: 'SEASONS' },
  { path: '/episodes', label: 'EPISODES' },
  { path: '/cast', label: 'CAST' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-prison-black/95 backdrop-blur-sm border-b border-prison-gold/20">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 border-2 border-prison-gold flex items-center justify-center">
            <span className="text-prison-gold font-display text-sm leading-none">PB</span>
          </div>
          <span className="font-display text-xl tracking-widest text-prison-cream group-hover:text-prison-gold transition-colors">
            PRISON BREAK WIKI
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-display tracking-widest text-sm transition-all duration-200 pb-1 ${
                pathname === link.path
                  ? 'text-prison-gold border-b border-prison-gold'
                  : 'text-prison-fog hover:text-prison-cream'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-prison-fog hover:text-prison-gold transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 bg-current transition-transform ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-current transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-current transition-transform ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-prison-dark border-t border-prison-steel py-4">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={`block px-6 py-3 font-display tracking-widest text-sm ${
                pathname === link.path ? 'text-prison-gold' : 'text-prison-fog hover:text-prison-cream'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
