import { ExternalLink, Maximize2 } from 'lucide-react';
import { useState } from 'react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/portfolioData';

type GalleryFilter = 'all' | 'ghibli' | 'campus-logistics';

interface GallerySectionProps {
  onOpenPhoto: (photo: GalleryItem) => void;
}

export function GallerySection({ onOpenPhoto }: GallerySectionProps) {
  const [filter, setFilter] = useState<GalleryFilter>('all');

  const ghibliCount = GALLERY_ITEMS.filter((i) => i.group === 'ghibli').length;
  const otherCount = GALLERY_ITEMS.filter(
    (i) => i.group === 'campus-logistics'
  ).length;

  const visibleItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.group === filter);

  return (
    <section
      id="galeri"
      aria-labelledby="galeri-heading"
      className="relative py-16 sm:py-24 bg-gradient-to-b from-[#EADBC8] via-[#F2E6D7] to-[#F7F0E6] scroll-mt-20"
    >
      <div className="max-w-[1320px] mx-auto pl-4 pr-[52px] sm:pl-6 sm:pr-[52px] md:px-6 lg:px-8">
        {/* Header & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-9 border-b border-[#1D1D1F]/[0.08]">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#D95314] tracking-[-0.005em]">
              Galeri Foto &amp; Ilustrasi · Kampus ULBI &amp; Visual Logistik
            </p>
            <h2
              id="galeri-heading"
              className="mt-2 font-display font-bold text-[clamp(1.75rem,2.6vw,2.35rem)] leading-[1.15] tracking-[-0.025em] text-[#1D1D1F] [text-wrap:balance]"
            >
              Arsitektur Kampus ULBI, Ilustrasi Bergaya Ghibli &amp; Visual Logistik
            </h2>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[#525257]">
              Menampilkan {ghibliCount} ilustrasi kampus bergaya Ghibli terlebih dahulu, diikuti {otherCount} dokumentasi kampus. Klik kartu atau tautan untuk membuka gambar penuh.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter galeri"
            className="flex flex-wrap items-center gap-1.5"
          >
            {[
              { key: 'all' as const, label: `Semua (${GALLERY_ITEMS.length})` },
              { key: 'ghibli' as const, label: `Ilustrasi Ghibli (${ghibliCount})` },
              {
                key: 'campus-logistics' as const,
                label: `Kampus & Logistik (${otherCount})`,
              },
            ].map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`px-3.5 py-2 rounded-full text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] ${
                    active
                      ? 'bg-[#1D1D1F] text-white shadow-[0_4px_14px_rgba(29,29,31,0.16)]'
                      : 'bg-white/80 text-[#424245] border border-[#1D1D1F]/[0.07] hover:bg-white hover:text-[#1D1D1F]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Gallery Grid — All 14 Items Rendered with 9 Ghibli Illustrations First */}
        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((item, idx) => (
            <figure
              key={item.id}
              className="group liquid-glass-card rounded-[22px] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/90"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onOpenPhoto(item)}
                  aria-label={`Perbesar gambar: ${item.title}`}
                  className="relative block w-full aspect-[16/10] overflow-hidden bg-[#E6D6C3] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F26522]"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                      item.objectPosition === 'top'
                        ? 'object-top'
                        : 'object-center'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#1D1D1F]/0 group-hover:bg-[#1D1D1F]/25 transition-colors flex items-center justify-center"
                  >
                    <span className="w-10 h-10 rounded-full bg-white/90 text-[#1D1D1F] shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </span>
                </button>

                <figcaption className="p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 text-[11.5px]">
                    <span className="font-semibold text-[#D95314]">
                      {item.group === 'ghibli'
                        ? item.dateLabel
                          ? `Ilustrasi Ghibli · ${item.dateLabel}`
                          : 'Ilustrasi Ghibli'
                        : 'Kampus & Logistik'}
                    </span>
                    <span className="font-mono tabular-nums text-[#6E6E73]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-display font-bold text-[16px] leading-[1.3] text-[#1D1D1F]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.58] text-[#525257]">
                    {item.caption}
                  </p>
                </figcaption>
              </div>

              <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-[#1D1D1F]/[0.07] flex items-center justify-between gap-3 text-[12px]">
                <button
                  type="button"
                  onClick={() => onOpenPhoto(item)}
                  className="font-semibold text-[#1D1D1F] hover:text-[#D95314] transition-colors cursor-pointer"
                >
                  Pratinjau Penuh
                </button>
                <a
                  href={item.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#6E6E73] hover:text-[#D95314] transition-colors"
                >
                  <span>Buka berkas</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
