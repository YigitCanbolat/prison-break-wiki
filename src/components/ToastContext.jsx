import React, { createContext, useState, useContext, useCallback, useRef } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const showToast = useCallback((message, type = 'success') => {
    // Clear timeout if there is already an open notification
    if (timerRef.current) clearTimeout(timerRef.current);
    
    setToast({ message, type });
    
    // Remove notification after 3 seconds
    timerRef.current = setTimeout(() => {
      setToast(null);
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      
      {/* Toast Notification UI to appear on screen */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-[100] animate-slide-in">
          <div 
            className={`px-6 py-4 rounded shadow-2xl border font-display tracking-widest text-xl flex items-center gap-3 transition-all duration-300 ${
              toast.type === 'success' 
                ? 'bg-prison-gold text-prison-dark border-prison-amber' 
                : 'bg-prison-rust text-prison-cream border-prison-black'
            }`}
          >
            {toast.type === 'success' ? '✓' : '✗'} {toast.message}
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    return { showToast: () => console.warn('ToastProvider is missing!') };
  }
  return context;
};