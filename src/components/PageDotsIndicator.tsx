import { motion } from 'motion/react';
import { AppLanguage, BinderPage } from '../data/studioData';

interface PageDotsIndicatorProps {
  pages: BinderPage[];
  pageIndex: number;
  visible: boolean;
  language?: AppLanguage;
  onSelectPage: (index: number) => void;
}

export function PageDotsIndicator({
  pages,
  pageIndex,
  visible,
  language = 'en',
  onSelectPage,
}: PageDotsIndicatorProps) {
  const isId = language === 'id';

  return (
    <nav
      aria-label={isId ? 'Navigasi Halaman' : 'Page Navigation'}
      aria-hidden={!visible}
      className={`fixed top-3 left-1/2 z-30 flex -translate-x-1/2 flex-row items-center transition-opacity duration-200 md:top-4 ${
        visible
          ? 'pointer-events-auto opacity-100'
          : 'pointer-events-none opacity-0'
      } max-md:top-1/2 max-md:right-2 max-md:left-auto max-md:translate-x-0 max-md:-translate-y-1/2 max-md:flex-col`}
    >
      {pages.map((page, idx) => {
        const isActive = idx === pageIndex;
        return (
          <button
            key={page.id}
            type="button"
            tabIndex={visible ? 0 : -1}
            aria-label={
              isId
                ? `Halaman ${idx + 1}: ${page.label}`
                : `Page ${idx + 1}: ${page.label}`
            }
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onSelectPage(idx)}
            className="group flex min-h-[32px] min-w-[20px] cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 max-md:min-h-[20px] max-md:min-w-[36px] dark:focus-visible:ring-white"
          >
            <motion.span
              layout
              transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
              className={`block rounded-full transition-colors duration-200 ${
                isActive
                  ? 'h-[6px] w-[22px] bg-zinc-950 max-md:h-[22px] max-md:w-[6px] dark:bg-white'
                  : 'h-[6px] w-[6px] bg-zinc-950/25 group-hover:bg-zinc-950/55 dark:bg-white/30 dark:group-hover:bg-white/65'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
