import React, { useEffect, useState, useRef, useMemo } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionValueEvent,
  type MotionValue,
} from 'motion/react';

type Story = {
  color: string;
  title?: string;
  image?: string;
  imageCredit?: string;
  imageCreditUrl?: string;
};

export type Category = {
  title: string;
  background: string;
  colors?: string[];
  cards?: {
    title: string;
    color: string;
    image?: string;
    imageCredit?: string;
    imageCreditUrl?: string;
  }[];
};

export const categories: Category[] = [
  {
    title: 'Insight',
    background: 'radial-gradient(circle at 50% 45%, #704332 0%, #2d2328 42%, #101820 100%)',
    cards: [
      { title: 'Statistik', color: '#E0B3D9', imageCredit: 'Foto oleh Lukas Blazek', imageCreditUrl: 'https://www.pexels.com/id-id/foto/orang-yang-memegang-pena-menunjuk-grafik-590020/' },
      { title: 'Administrasi', color: '#A6B9E0', imageCredit: 'Foto oleh Kindel Media', imageCreditUrl: 'https://www.pexels.com/id-id/foto/tumpukan-dokumen-fail-berkas-7054757/' },
      { title: 'Komunikasi', color: '#AEEEEE', imageCredit: 'Foto oleh Pixabay', imageCreditUrl: 'https://www.pexels.com/id-id/foto/fotografi-close-up-ikon-ponsel-cerdas-267350/' },
      { title: 'Manajemen', color: '#C3B7E8', imageCredit: 'Foto oleh Diva Plavalaguna', imageCreditUrl: 'https://www.pexels.com/id-id/foto/orang-orang-masyarakat-rakyat-manusia-6147365/' },
      { title: 'Bisnis', color: '#B3C7FF', imageCredit: 'Foto oleh Sora Shimazaki', imageCreditUrl: 'https://www.pexels.com/id-id/foto/rekan-multiras-berjabat-tangan-di-tempat-kerja-5668838/' },
      { title: 'Ekonomi', color: '#FFE6A7', imageCredit: 'Foto oleh Tony Wu', imageCreditUrl: 'https://www.pexels.com/id-id/foto/orang-orang-masyarakat-rakyat-manusia-5573441/' },
      { title: 'Investasi', color: '#FFDDA1', imageCredit: 'Foto oleh Aedrian Salazar', imageCreditUrl: 'https://www.pexels.com/id-id/foto/komputer-bisnis-reptil-monitor-pengawas-10653886/' },
      { title: 'Akuntansi', color: '#A0D8D0', imageCredit: 'Foto oleh Yan Krukau', imageCreditUrl: 'https://www.pexels.com/id-id/foto/tangan-pena-pulpen-memegang-8837378/' },
      { title: 'Logistik', color: '#FFD1A9', imageCredit: 'Foto oleh Simon R. Minshall', imageCreditUrl: 'https://www.pexels.com/id-id/foto/tumpukan-kontainer-pengiriman-di-laut-lepas-28438218/' },
      { title: 'Asuransi', color: '#A8E6C1', imageCredit: 'Foto oleh Susanne Jutzeler, suju-foto', imageCreditUrl: 'https://www.pexels.com/id-id/foto/penuh-warna-warna-warni-dekorasi-hiasan-25313507/' },
      { title: 'Inovasi', color: '#B2EBF2' },
      { title: 'Aset', color: '#C8E6C9' },
    ],
  },
  {
    title: 'Inside',
    background: 'radial-gradient(circle at 40% 40%, #315b69 0%, #203d4c 44%, #0c1822 100%)',
    cards: [
      { title: 'Finance', color: '#567985', imageCredit: 'Foto oleh Pixabay', imageCreditUrl: 'https://www.pexels.com/id-id/foto/aneka-uang-kertas-dan-koin-bulat-berwarna-perak-210574/' },
      { title: 'Debt', color: '#5f9ca0', imageCredit: 'Foto oleh RDNE Stock project', imageCreditUrl: 'https://www.pexels.com/id-id/foto/dokumen-kertas-perusahaan-kontrak-7841821/' },
      { title: 'Tax', color: '#3f6076', imageCredit: 'Foto oleh Nataliya Vaitkevich', imageCreditUrl: 'https://www.pexels.com/id-id/foto/klip-kertas-paperclip-nomor-angka-6863184/' },
      { title: 'Inventory', color: '#75a4a0', imageCredit: 'Foto oleh Tima Miroshnichenko', imageCreditUrl: 'https://www.pexels.com/id-id/foto/orang-kedudukan-posisi-coklat-6549358/' },
      { title: 'Purchasing', color: '#4a6984', imageCredit: 'Foto oleh Towfiqu barbhuiya', imageCreditUrl: 'https://www.pexels.com/id-id/foto/wanita-perempuan-kaum-wanita-perbelanjaan-11412587/' },
      { title: 'Procurement', color: '#508a8a', imageCredit: 'Foto oleh Paul Seling', imageCreditUrl: 'https://www.pexels.com/id-id/foto/keranjang-belanja-kosong-di-tempat-parkir-terbuka-29309258/' },
    ],
  },
];

const LEVEL2_INITIAL_FOCUS: Record<string, { categoryIndex: number; cardIndex: number }> = {
  'approach-method': { categoryIndex: 0, cardIndex: 0 },
  'approach-process': { categoryIndex: 1, cardIndex: 3 },
  'approach-strategy': { categoryIndex: 0, cardIndex: 4 },
  'approach-research': { categoryIndex: 0, cardIndex: 5 },
  'approach-execution': { categoryIndex: 1, cardIndex: 4 },
  'approach-iteration': { categoryIndex: 0, cardIndex: 10 },
};

const categoryTransitionVariants = {
  enter: (direction: number) => ({ opacity: 0, x: direction > 0 ? 60 : -60 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction > 0 ? -60 : 60 }),
};

interface CoverFlowSectionProps {
  activeLevel2Id?: string | null;
  isLightSurface?: boolean;
}

export default function CoverFlowSection({
  activeLevel2Id = null,
  isLightSurface = false,
}: CoverFlowSectionProps) {
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [active, setActive] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [backgroundDirection, setBackgroundDirection] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  const scrollX = useMotionValue(0);
  const springX = useSpring(scrollX, { stiffness: 150, damping: 30, mass: 1 });
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const categoryRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!activeLevel2Id) return;
    const mapping = LEVEL2_INITIAL_FOCUS[activeLevel2Id];
    if (!mapping) return;
    setCategoryIndex(mapping.categoryIndex);
    setActive(mapping.cardIndex);
    setActiveIndex(mapping.cardIndex);
    scrollX.set(mapping.cardIndex);
    springX.jump(mapping.cardIndex);
  }, [activeLevel2Id, scrollX, springX]);

  const stories: Story[] = useMemo(() => {
    const category = categories[categoryIndex];
    return category.cards
      ? category.cards.map((card) => ({
          color: card.color,
          title: card.title,
          image: card.image,
          imageCredit: card.imageCredit,
          imageCreditUrl: card.imageCreditUrl,
        }))
      : category.colors?.map((color): Story => ({ color })) || [];
  }, [categoryIndex]);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 639px), (pointer: coarse)');
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (categoryRefs.current[categoryIndex] && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const element = categoryRefs.current[categoryIndex];
      if (element) {
        if (isMobile) {
          const left =
            element.offsetLeft - container.clientWidth / 2 + element.clientWidth / 2;
          container.scrollTo({ left, behavior: 'smooth' });
        } else {
          const top =
            element.offsetTop - container.clientHeight / 2 + element.clientHeight / 2;
          container.scrollTo({ top, behavior: 'smooth' });
        }
      }
    }
  }, [categoryIndex, isMobile]);

  useMotionValueEvent(scrollX, 'change', (latest) => {
    const currentIndex = Math.round(latest);
    const validIndex = Math.min(Math.max(currentIndex, 0), stories.length - 1);
    setActiveIndex(validIndex);
  });

  const select = (index: number) => {
    const nextIndex = Math.min(Math.max(index, 0), stories.length - 1);
    setActive(nextIndex);
    scrollX.set(nextIndex);
  };

  const handleCategoryChange = (idx: number) => {
    setCategoryIndex(idx);
    setBackgroundDirection(Math.random() > 0.5 ? 1 : -1);
    const newLength =
      categories[idx].cards?.length ?? categories[idx].colors?.length ?? 0;
    const clampedIndex = Math.max(0, Math.min(active, newLength - 1));
    setActive(clampedIndex);
    setActiveIndex(clampedIndex);
    scrollX.set(clampedIndex);
    springX.jump(clampedIndex);
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let wheelTimeout: ReturnType<typeof setTimeout>;

    const handleWheel = (e: WheelEvent) => {
      if (isMobile) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 0) {
        e.preventDefault();
        e.stopPropagation();
        scrollX.set(scrollX.get() + e.deltaX * 0.005);
        clearTimeout(wheelTimeout);
        wheelTimeout = setTimeout(() => {
          select(Math.round(scrollX.get()));
        }, 150);
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', handleWheel);
      clearTimeout(wheelTimeout);
    };
  }, [scrollX, isMobile, stories.length]);

  const themeVars = {
    '--color-bg': 'transparent',
    '--color-text': '#111111',
    '--color-rail-text': isLightSurface ? '#141413' : '#FAF8F4',
    '--color-rail-muted': isLightSurface
      ? 'rgba(20, 20, 19, 0.55)'
      : 'rgba(255, 255, 255, 0.62)',
    '--color-surface-strong': 'rgba(255, 255, 255, 0.92)',
    '--color-border': 'rgba(0, 0, 0, 0.08)',
    '--color-glow': isLightSurface
      ? 'rgba(0, 0, 0, 0.25)'
      : 'rgba(255, 255, 255, 0.55)',
  } as React.CSSProperties;

  return (
    <section
      style={themeVars}
      onPointerDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      className="coverflow-root relative h-[82dvh] min-h-[500px] w-full shrink-0 overflow-hidden pt-[24pt] pb-[24pt] sm:h-[740px]"
    >
      <div
        className="theme-bg pointer-events-none absolute inset-0 overflow-hidden transition-colors duration-300"
        aria-hidden="true"
      />

      {/* Navigasi Kategori (Kiri di Desktop, Atas di Mobile) */}
      <div
        ref={scrollContainerRef}
        className="hide-scrollbar pointer-events-auto absolute top-0 right-0 left-0 z-20 mx-auto h-[10dvh] w-[85vw] overflow-auto sm:top-0 sm:right-auto sm:bottom-0 sm:left-0 sm:mx-0 sm:my-auto sm:h-[78dvh] sm:w-[7.5vw]"
      >
        <div className="flex h-full min-w-max flex-row items-center justify-start gap-[30pt] px-[38vw] sm:h-max sm:min-h-full sm:min-w-full sm:flex-col sm:justify-start sm:px-0 sm:py-[36dvh]">
          {categories.map((cat, idx) => (
            <button
              key={cat.title}
              type="button"
              ref={(el) => {
                categoryRefs.current[idx] = el;
              }}
              onClick={() => handleCategoryChange(idx)}
              style={{
                writingMode: isMobile ? 'horizontal-tb' : 'vertical-rl',
                transform: isMobile ? 'none' : 'rotate(180deg)',
                color:
                  categoryIndex === idx
                    ? 'var(--color-rail-text)'
                    : 'var(--color-rail-muted)',
              }}
              className={`cursor-pointer whitespace-nowrap text-[14pt] tracking-[0.15em] uppercase transition-all duration-300 sm:text-[22pt] ${
                categoryIndex === idx
                  ? 'scale-[1.15] font-bold opacity-100 [filter:drop-shadow(0_0_12px_var(--color-glow))]'
                  : 'opacity-65 hover:opacity-95'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Area Cover Flow */}
      <section className="pointer-events-none absolute inset-0 z-10 m-auto flex h-[80dvh] w-[85vw] items-center justify-center overflow-hidden rounded-[20pt]">
        <motion.div
          ref={containerRef}
          className="cf-entry pointer-events-auto relative h-full w-full touch-pan-y [perspective:1000px]"
          aria-label="Cover flow carousel"
          drag={isMobile ? 'y' : 'x'}
          dragElastic={0}
          dragMomentum={false}
          dragConstraints={isMobile ? { top: 0, bottom: 0 } : { left: 0, right: 0 }}
          onDrag={(_, info) => {
            const delta = isMobile ? info.delta.y : info.delta.x;
            scrollX.set(scrollX.get() - delta / 144);
          }}
          onDragEnd={(_, info) => {
            const velocity = isMobile ? info.velocity.y : info.velocity.x;
            select(Math.round(scrollX.get() - velocity * 0.002));
          }}
        >
          <div className="mx-auto h-16 w-[min(80vw,760px)] -translate-y-1/2 rounded-[50%] bg-black/45 blur-2xl absolute inset-x-0 top-1/2" />
          <AnimatePresence mode="wait" custom={backgroundDirection}>
            <motion.div
              key={categoryIndex}
              custom={backgroundDirection}
              initial="enter"
              animate="center"
              exit="exit"
              variants={categoryTransitionVariants}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 [&>*]:pointer-events-auto"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {stories.map((story, index) => (
                <CoverCard
                  key={`${categoryIndex}-${story.title ?? index}`}
                  story={story}
                  index={index}
                  scrollX={springX}
                  isMobile={isMobile}
                  isLightSurface={isLightSurface}
                  onSelect={select}
                  isActive={index === activeIndex}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Kredit Foto */}
        <div
          style={{ color: isLightSurface ? '#141413' : '#FAF8F4' }}
          className="pointer-events-auto absolute bottom-6 z-10 flex w-full items-center justify-center text-center text-[12pt] opacity-65 sm:text-[13.5pt]"
          aria-label="Image Credit"
        >
          {stories[activeIndex]?.imageCredit && (
            <AnimatePresence mode="wait">
              <motion.a
                key={stories[activeIndex].imageCredit}
                href={stories[activeIndex].imageCreditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-100"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {stories[activeIndex].imageCredit}
              </motion.a>
            </AnimatePresence>
          )}
        </div>
      </section>
    </section>
  );
}

function CoverCard({
  story,
  index,
  scrollX,
  isMobile,
  isLightSurface,
  onSelect,
  isActive,
}: {
  story: Story;
  index: number;
  scrollX: MotionValue<number>;
  isMobile: boolean;
  isLightSurface: boolean;
  onSelect: (index: number) => void;
  isActive: boolean;
}) {
  const getPosition = (value: number) => (index - value) * 162;

  const x = useTransform(scrollX, (value) => (isMobile ? 0 : getPosition(value)));
  const y = useTransform(scrollX, (value) => (isMobile ? getPosition(value) : 0));
  const scale = useTransform(scrollX, (value) => {
    const absolute = Math.abs(index - value);
    return absolute < 0.5 ? 0.85 + (0.5 - absolute) * 0.45 : 0.85;
  });

  return (
    <motion.button
      type="button"
      aria-label="Select cover"
      onClick={() => onSelect(index)}
      className={`absolute top-1/2 left-1/2 flex aspect-square h-[min(37vw,35dvh,208px)] w-[min(37vw,35dvh,208px)] cursor-pointer items-center justify-center overflow-hidden rounded-[20pt] text-left will-change-transform ${
        !isActive ? 'liquid-glass' : 'active-cover'
      }`}
      style={{
        x,
        y,
        scale,
        zIndex: useTransform(scrollX, (value) => 1000 - Math.abs(index - value) * 10),
        marginTop: 'calc(-0.5 * min(37vw, 35dvh, 208px))',
        marginLeft: 'calc(-0.5 * min(37vw, 35dvh, 208px))',
        transformStyle: 'preserve-3d',
        backgroundColor:
          !isActive && isLightSurface ? 'rgba(17, 24, 28, 0.28)' : undefined,
      }}
    >
      {story.title && (
        <span
          className={`px-6 text-center font-medium tracking-wide transition-all duration-300 ${
            !isActive
              ? 'text-[16pt] text-white opacity-85 [filter:drop-shadow(0_0_8px_rgba(0,0,0,0.35))] sm:text-[18pt]'
              : 'scale-105 text-[20pt] font-bold text-[#111111] opacity-100 [filter:drop-shadow(0_0_12px_rgba(0,0,0,0.18))] sm:text-[22pt]'
          }`}
          style={{ fontFamily: "'Times New Roman', Times, serif" }}
        >
          {story.title}
        </span>
      )}
    </motion.button>
  );
}
