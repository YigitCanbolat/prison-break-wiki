// components/Footer.jsx
export default function Footer() {
  return (
    <footer className="border-t border-prison-steel/50 mt-20 py-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-display tracking-widest text-prison-fog text-sm">
          PRISON BREAK WIKI — SE 3355 MIDTERM PROJECT
        </p>
        <p className="font-mono text-xs text-prison-bar">
          Data provided by{' '}
          <a
            href="https://www.tvmaze.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-prison-gold hover:underline"
          >
            TVmaze API
          </a>
        </p>
        <p className="font-mono text-xs text-prison-bar">
          "Scofield never stops." — Fox River, 2005
        </p>
      </div>
    </footer>
  );
}
