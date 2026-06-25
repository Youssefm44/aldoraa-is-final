import React from 'react';

interface BookCoverProps {
  title: string;
  volumes?: string;
  coverColor?: string;
  imageUrl?: string;
}

export default function BookCover({ title, volumes, coverColor = '#123D26', imageUrl }: BookCoverProps) {
  const [imageError, setImageError] = React.useState(false);
  const hasImage = !!imageUrl && imageUrl.trim() !== '' && !imageError;

  return (
    <div
      style={{ backgroundColor: coverColor }}
      className="relative w-full aspect-[3/4] rounded-lg shadow-xl overflow-hidden flex flex-col justify-between p-4 border border-amber-500/20 group-hover:shadow-2xl transition-all duration-300"
    >
      {/* Custom Book Cover Image support */}
      {hasImage && (
        <img
          src={imageUrl}
          alt={title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover z-0"
          onError={() => {
            setImageError(true);
          }}
        />
      )}

      {/* 3D Spine Illusion */}
      <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-black/30 backdrop-blur-[1px] border-r border-amber-400/20 z-10" />
      <div className="absolute left-2.5 top-0 bottom-0 w-0.5 bg-white/10 z-10" />

      {/* Luxury Golden Border - Hidden when we have an image to show the design clearly */}
      {!hasImage && (
        <>
          <div className="absolute inset-2 border border-amber-400/40 rounded pointer-events-none z-0" />
          <div className="absolute inset-3 border-2 border-amber-300/10 rounded pointer-events-none z-0" />

          {/* Decorative Golden Corners inside border */}
          <div className="absolute top-4 right-4 w-2.5 h-2.5 border-t border-r border-amber-400/80" />
          <div className="absolute top-4 left-6 w-2.5 h-2.5 border-t border-l border-amber-400/80" />
          <div className="absolute bottom-4 right-4 w-2.5 h-2.5 border-b border-r border-amber-400/80" />
          <div className="absolute bottom-4 left-6 w-2.5 h-2.5 border-b border-l border-amber-400/80" />
        </>
      )}

      {/* Publisher Banner Header - Hidden when we have an image representing the real cover */}
      {!hasImage && (
        <div className="relative text-center z-10 text-[9px] text-amber-200/90 font-sans tracking-widest mt-2 uppercase bg-black/30 backdrop-blur-[1px] px-1.5 py-0.5 rounded inline-block mx-auto">
          مؤلفات الشيخ ابن عثيمين
        </div>
      )}

      {/* Center Calligraphic Block - Hidden when we have an image representing the real cover */}
      {!hasImage ? (
        <div className="relative flex-1 flex flex-col justify-center items-center px-2 text-center z-10 mt-1.5 select-none">
          {/* Decorative Arabesque Accent */}
          <div className="text-amber-300/40 text-[11px] mb-0.5 font-serif">❦</div>
          
          <h3 className="text-white font-bold text-[10px] sm:text-[11px] md:text-xs leading-normal tracking-wide text-shadow-sm font-sans max-h-[52px] overflow-hidden line-clamp-3">
            {title}
          </h3>

          <div className="text-amber-300/40 text-[11px] mt-0.5 font-serif">❦</div>
        </div>
      ) : (
        <div className="flex-1" /> /* Spacer to keep layout balanced */
      )}

      {/* Book Bottom Info (Author & Volume Badge) */}
      <div className="relative flex flex-col items-center gap-1 z-10 mb-1.5">
        {/* Author - Hidden when we have an image to let the real image stand out */}
        {!hasImage && (
          <span className="text-[8px] text-amber-100/90 font-medium px-1.5 py-0.5 bg-black/40 backdrop-blur-[1px] rounded text-center leading-none">
            فضيلة الشيخ محمد بن صالح العثيمين
          </span>
        )}

        {/* Volume badge - Kept as high-contrast overlay badge for ease of reading */}
        {volumes && (
          <span className="inline-block text-[8px] text-amber-300 font-bold border border-amber-400/45 px-1.5 py-0.5 bg-black/50 rounded-full font-mono leading-none">
            {volumes}
          </span>
        )}
      </div>

      {/* Golden Foil Reflection Overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 opacity-30 mix-blend-overlay pointer-events-none" />
    </div>
  );
}
