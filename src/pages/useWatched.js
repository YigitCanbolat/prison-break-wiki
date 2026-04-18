import { useState, useEffect, useCallback } from 'react';
import { useToast } from '../components/ToastContext';

export function useWatched() {
  const { showToast } = useToast();
  
  const [watched, setWatched] = useState(() => {
    const saved = localStorage.getItem('pb_watched');
    return saved ? JSON.parse(saved) : [];
  });

  // Diğer kartlardan gelen güncellemeleri dinle
  useEffect(() => {
    const handleSync = () => {
      const saved = localStorage.getItem('pb_watched');
      if (saved) setWatched(JSON.parse(saved));
    };
    window.addEventListener('pb_watched_change', handleSync);
    return () => window.removeEventListener('pb_watched_change', handleSync);
  }, []);

  const toggleWatched = useCallback((episodeId) => {
    // İşlem anında her zaman en güncel localStorage verisini al
    const saved = localStorage.getItem('pb_watched');
    const currentWatched = saved ? JSON.parse(saved) : [];
    let newWatched;

    if (currentWatched.includes(episodeId)) {
      showToast('REMOVED FROM WATCHED', 'error');
      newWatched = currentWatched.filter((id) => id !== episodeId);
    } else {
      showToast('MARKED AS WATCHED', 'success');
      newWatched = [...currentWatched, episodeId];
    }

    localStorage.setItem('pb_watched', JSON.stringify(newWatched));
    setWatched(newWatched);
    
    // Tüm uygulamaya izleme durumunun değiştiğini haber ver
    window.dispatchEvent(new Event('pb_watched_change'));
  }, [showToast]);

  const isWatched = useCallback((episodeId) => watched.includes(episodeId), [watched]);

  return { watched, toggleWatched, isWatched };
}