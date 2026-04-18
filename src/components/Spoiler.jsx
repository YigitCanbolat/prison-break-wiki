import { useState } from 'react';

export default function Spoiler({ children }) {
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <div
      className={`relative rounded-md overflow-hidden transition-all duration-500 ${
        !isRevealed ? 'cursor-pointer group' : ''
      }`}
      onClick={() => setIsRevealed(true)}
      title={!isRevealed ? "Click to reveal" : ""}
    >
      {/* Main Content */}
      <div
        className={`transition-all duration-500 font-body text-prison-fog ${
          !isRevealed ? 'blur-md select-none opacity-60' : 'blur-none opacity-100'
        }`}
      >
        {children}
      </div>

      {/* Warning Label shown when hidden */}
      {!isRevealed && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span 
            className="bg-prison-gray border border-prison-rust text-prison-rust font-display text-xl px-4 py-1 rounded shadow-2xl 
                       opacity-90 group-hover:opacity-100 group-hover:scale-105 group-hover:bg-prison-steel 
                       transition-all duration-300"
          >
            SPOILER - CLICK TO REVEAL
          </span>
        </div>
      )}
    </div>
  );
}