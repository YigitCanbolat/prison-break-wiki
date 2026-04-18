export default function EpisodeSkeleton() {
  return (
    <div className="block bg-prison-dark border border-prison-steel tattoo-border animate-pulse shadow-lg">
      {/* Image Placeholder (Resim Alanı) */}
      <div className="aspect-video bg-prison-gray w-full border-b border-prison-steel"></div>

      {/* Content Placeholder (İçerik Alanı) */}
      <div className="p-4">
        {/* Title (Başlık) */}
        <div className="h-6 bg-prison-steel rounded w-3/4 mb-3"></div>
        
        {/* Date (Tarih) */}
        <div className="h-3 bg-prison-bar rounded w-1/3 mb-4"></div>
        
        {/* Summary (Özet 2 Satır) */}
        <div className="space-y-2 mb-4">
          <div className="h-3 bg-prison-steel rounded w-full"></div>
          <div className="h-3 bg-prison-steel rounded w-5/6"></div>
        </div>
        
        {/* Stars (Yıldızlar) */}
        <div className="flex gap-2 mt-4 pt-2">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="w-5 h-5 bg-prison-bar rounded-full"></div>
          ))}
        </div>
      </div>
    </div>
  );
}