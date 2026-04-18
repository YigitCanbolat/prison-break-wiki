// components/LoadingState.jsx
export function LoadingState({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-64 gap-6">
      {/* Animated prison bars */}
      <div className="flex gap-2 items-end h-12">
        {[0, 1, 2, 3, 4].map(i => (
          <div
            key={i}
            className="w-1.5 bg-prison-gold rounded-sm animate-pulse"
            style={{
              height: `${24 + Math.sin(i) * 16}px`,
              animationDelay: `${i * 0.15}s`,
              animationDuration: '1s'
            }}
          />
        ))}
      </div>
      <p className="font-display tracking-widest text-prison-fog text-lg">{message}</p>
    </div>
  );
}

// components/ErrorState.jsx
export function ErrorState({ message = 'Failed to load data. Please try again.' }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-64 gap-4 text-center px-4">
      <div className="text-4xl">⚠️</div>
      <p className="font-display tracking-widest text-red-400 text-xl">ESCAPE FAILED</p>
      <p className="font-mono text-prison-fog text-sm max-w-md">{message}</p>
    </div>
  );
}
