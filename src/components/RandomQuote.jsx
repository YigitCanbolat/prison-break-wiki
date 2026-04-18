import { useState, useEffect } from 'react';

const QUOTES = [
  { text: "Preparation can only take you so far. After that, you've got to take a few leaps of faith.", author: "Michael Scofield" },
  { text: "I choose to have faith, because without that, I have nothing. It's the only thing that's keeping me going.", author: "Michael Scofield" },
  { text: "Sometimes things happen that are just out of your control.", author: "Lincoln Burrows" },
  { text: "We are captives of our own identities, living in prisons of our own creation.", author: "Theodore 'T-Bag' Bagwell" },
  { text: "Just because you have the blueprints doesn't mean you know how to build the building.", author: "Alexander Mahone" },
  { text: "You can't run from your own blood.", author: "Fernando Sucre" },
  { text: "I'm getting you out of here.", author: "Michael Scofield" },
  { text: "Have a little faith.", author: "Michael Scofield" }
];

export default function RandomQuote() {
  const [quote, setQuote] = useState(QUOTES[0]);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Set an initial random quote on component mount
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  }, []);

  const getNewQuote = () => {
    setIsFading(true);
    setTimeout(() => {
      let newIndex;
      // Ensure we don't get the exact same quote twice in a row
      do {
        newIndex = Math.floor(Math.random() * QUOTES.length);
      } while (QUOTES[newIndex].text === quote.text);
      
      setQuote(QUOTES[newIndex]);
      setIsFading(false);
    }, 300); // 300ms fade duration matches Tailwind transition
  };

  return (
    <div className="bg-prison-dark border border-prison-steel tattoo-border p-8 md:p-12 relative overflow-hidden group">
      <div className="absolute -right-4 -top-8 text-prison-steel/20 text-[12rem] font-display pointer-events-none group-hover:scale-110 transition-transform duration-700">
        "
      </div>
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <p className="font-mono text-prison-gold text-xs tracking-[0.4em] mb-6">INMATE RECORDS</p>
        <div className={`transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
          <h2 className="font-body text-3xl md:text-4xl text-prison-cream italic leading-relaxed mb-6">"{quote.text}"</h2>
          <p className="font-display tracking-widest text-xl text-prison-fog">— {quote.author}</p>
        </div>
        <button onClick={getNewQuote} className="mt-10 border border-prison-bar text-prison-fog hover:border-prison-gold hover:text-prison-gold px-6 py-3 font-mono text-xs tracking-widest transition-colors duration-300">DECODE ANOTHER MESSAGE</button>
      </div>
    </div>
  );
}