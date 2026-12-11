import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AcademicSection } from './components/AcademicSection';
import { GallerySection } from './components/GallerySection';
import { HeroShowcase } from './components/HeroShowcase';
import { PhotoLightboxModal, TranscriptModal } from './components/Modals';
import { ThesisSection } from './components/ThesisSection';
import type { GalleryItem } from './data/portfolioData';

export type StlSectionId = 'beranda' | 'galeri' | 'akademik' | 'skripsi';

interface SarjanaTerapanLogistikShowcaseProps {
  initialSection?: StlSectionId;
  scrollContainerRef?: React.RefObject<HTMLDivElement | null>;
}

export function SarjanaTerapanLogistikShowcase({
  initialSection = 'beranda',
  scrollContainerRef,
}: SarjanaTerapanLogistikShowcaseProps) {
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const lastInitialRef = useRef<StlSectionId | null>(null);

  const navigateToSection = useCallback(
    (sectionId: string, behavior: ScrollBehavior = 'smooth') => {
      if (sectionId === 'beranda' && scrollContainerRef?.current) {
        scrollContainerRef.current.scrollTo({ top: 0, behavior });
        return;
      }

      const rootEl = rootRef.current;
      const target = rootEl
        ? rootEl.querySelector<HTMLElement>(`#${CSS.escape(sectionId)}`)
        : document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior, block: 'start' });
      }
    },
    [scrollContainerRef]
  );

  useEffect(() => {
    if (lastInitialRef.current === initialSection) return;
    const isFirstMount = lastInitialRef.current === null;
    lastInitialRef.current = initialSection;

    if (isFirstMount && initialSection === 'beranda') {
      return;
    }

    const raf = requestAnimationFrame(() => {
      navigateToSection(initialSection, isFirstMount ? 'auto' : 'smooth');
    });
    return () => cancelAnimationFrame(raf);
  }, [initialSection, navigateToSection]);

  return (
    <div ref={rootRef} className="stl-root relative min-h-full w-full font-sans">
      <a
        href="#beranda"
        onClick={(e) => {
          e.preventDefault();
          navigateToSection('beranda');
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#1D1D1F] focus:text-white focus:text-sm"
      >
        Langsung ke konten utama
      </a>

      <main>
        <HeroShowcase
          onExploreThesis={() => navigateToSection('skripsi')}
          onOpenTranscript={() => setTranscriptOpen(true)}
          onExploreAcademic={() => navigateToSection('akademik')}
        />
        <GallerySection onOpenPhoto={setSelectedPhoto} />
        <AcademicSection onOpenTranscript={() => setTranscriptOpen(true)} />
        <ThesisSection />
      </main>

      <TranscriptModal
        open={transcriptOpen}
        onClose={() => setTranscriptOpen(false)}
      />
      <PhotoLightboxModal
        photo={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />
    </div>
  );
}
