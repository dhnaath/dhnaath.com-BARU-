import React, { useState } from 'react';

interface ExperiencePhotoGridProps {
  images: string[];
  alt: string;
  imageLayout?: 'collage-right-tall';
  accentColor?: string;
}

function PhotoFrame({
  src,
  alt,
  index,
  accentColor = '#345B96',
  className = '',
}: {
  src: string;
  alt: string;
  index: number;
  accentColor?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#E5E1D9] dark:bg-[#2F3134] ${className}`}
      >
        <div
          style={{ borderColor: accentColor }}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-dashed opacity-55"
        >
          <span className="text-[11px] font-semibold tracking-wider text-[#5B6572] dark:text-[#F2F0EF]/70">
            0{index + 1}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="eager"
      decoding="async"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover pointer-events-none select-none ${className}`}
      onContextMenu={(e) => e.preventDefault()}
      draggable={false}
    />
  );
}

export function ExperiencePhotoGrid({
  images,
  alt,
  imageLayout,
  accentColor,
}: ExperiencePhotoGridProps) {
  if (images.length === 0) {
    return null;
  }

  if (images.length === 1) {
    return (
      <div className="aspect-[4/3] sm:aspect-[16/9] overflow-hidden">
        <PhotoFrame src={images[0]} alt={alt} index={0} accentColor={accentColor} />
      </div>
    );
  }

  if (images.length === 2) {
    return (
      <div className="grid grid-cols-2 gap-1 aspect-[4/3] sm:aspect-[16/9]">
        {images.map((src, i) => (
          <div key={`${src}-${i}`} className="overflow-hidden">
            <PhotoFrame src={src} alt={alt} index={i} accentColor={accentColor} />
          </div>
        ))}
      </div>
    );
  }

  if (images.length === 3) {
    if (imageLayout === 'collage-right-tall') {
      return (
        <div className="grid grid-cols-2 gap-1 aspect-square sm:aspect-[4/3]">
          <div className="grid grid-rows-2 gap-1 h-full min-h-0">
            <div className="overflow-hidden h-full min-h-0">
              <PhotoFrame src={images[0]} alt={alt} index={0} accentColor={accentColor} />
            </div>
            <div className="overflow-hidden h-full min-h-0">
              <PhotoFrame src={images[1]} alt={alt} index={1} accentColor={accentColor} />
            </div>
          </div>
          <div className="overflow-hidden h-full min-h-0">
            <PhotoFrame
              src={images[2]}
              alt={alt}
              index={2}
              accentColor={accentColor}
              className="object-right"
            />
          </div>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-3 gap-1 aspect-[4/3] sm:aspect-[16/9]">
        {images.map((src, i) => (
          <div key={`${src}-${i}`} className="overflow-hidden">
            <PhotoFrame src={src} alt={alt} index={i} accentColor={accentColor} />
          </div>
        ))}
      </div>
    );
  }

  if (images.length === 4) {
    return (
      <div className="grid grid-cols-2 gap-1 aspect-square sm:aspect-[4/3]">
        {images.map((src, i) => (
          <div key={`${src}-${i}`} className="overflow-hidden">
            <PhotoFrame src={src} alt={alt} index={i} accentColor={accentColor} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-6 gap-1 aspect-square sm:aspect-[4/3]">
      {images.slice(0, 2).map((src, i) => (
        <div key={`${src}-${i}`} className="col-span-3 overflow-hidden">
          <PhotoFrame src={src} alt={alt} index={i} accentColor={accentColor} />
        </div>
      ))}
      {images.slice(2, 5).map((src, i) => (
        <div key={`${src}-${i + 2}`} className="col-span-2 overflow-hidden">
          <PhotoFrame src={src} alt={alt} index={i + 2} accentColor={accentColor} />
        </div>
      ))}
    </div>
  );
}
