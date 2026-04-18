import { useState, useEffect } from 'react';
import { useToast } from './ToastContext';

export default function StarRating({ episodeId }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const { showToast } = useToast();

  // Fetch user's previous rating from localStorage on page load
  useEffect(() => {
    const savedRatings = JSON.parse(localStorage.getItem('pb_ratings')) || {};
    if (savedRatings[episodeId]) {
      setRating(savedRatings[episodeId]);
    }
  }, [episodeId]);

  // Update both state and localStorage when a rating is given
  const handleRating = (currentRating) => {
    const savedRatings = JSON.parse(localStorage.getItem('pb_ratings')) || {};
    
    if (currentRating === rating) {
      // Remove rating if the same score is clicked again
      setRating(0);
      delete savedRatings[episodeId];
      localStorage.setItem('pb_ratings', JSON.stringify(savedRatings));
      showToast('RATING REMOVED', 'error'); // Red Toast notification
    } else {
      setRating(currentRating);
      savedRatings[episodeId] = currentRating;
      localStorage.setItem('pb_ratings', JSON.stringify(savedRatings));
      showToast(`RATING SAVED: ${currentRating}/5`, 'success'); // Yellow Toast notification
    }
  };

  return (
    <div className="flex items-center gap-1 mt-3">
      <div className="flex">
        {[...Array(5)].map((_, index) => {
          const ratingValue = index + 1;
          return (
            <button
              key={ratingValue}
              type="button"
              className={`text-xl focus:outline-none transition-colors duration-200 ${
                ratingValue <= (hover || rating) ? 'text-prison-gold' : 'text-prison-bar'
              }`}
              onClick={() => handleRating(ratingValue)}
              onMouseEnter={() => setHover(ratingValue)}
              onMouseLeave={() => setHover(0)}
              title={`Rate ${ratingValue} Stars`}
            >
              ★
            </button>
          );
        })}
      </div>
      <span className="ml-2 font-mono text-xs text-prison-fog mt-1">
        {rating > 0 ? `Your Rating: ${rating}/5` : 'Rate'}
      </span>
    </div>
  );
}