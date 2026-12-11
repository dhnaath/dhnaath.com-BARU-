import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AppLanguage, BinderPage, BinderTabId } from '../data/studioData';
import {
  GLOBAL_BODY_TYPOGRAPHY,
  getAccessibleAccentColor,
  getCategoryTypography,
  getPageIdentityTypography,
} from '../data/typographySystem';
import { CategoryMotifSvg } from './CategoryMotifSvg';

interface HomeTaglineIndexProps {
  page: BinderPage;
  pageIndex: number;
  totalPages: number;
  pageDirection: 1 | -1;
  activeTab: BinderTabId | null;
  language: AppLanguage;
  interactive: boolean;
  isDark?: boolean;
  onHoverTab?: (tabId: BinderTabId) => void;
  onLeaveTabs?: () => void;
  onOpenTab?: (tabId: BinderTabId) => void;
}

const TRANSITION_EASE = [0.32, 0.72, 0, 1] as const;
const HEADING_CHAR_MS = 26;
const SUBTITLE_DELAY_MS = 50;

const PAGE_SUBTITLES: Record<string, Record<AppLanguage, string>> = {
  'about-me': {
    en: 'Personal background, values, and independent practice across design and architecture.',
    id: 'Latar pribadi, nilai hidup, serta praktik independen di bidang desain dan arsitektur sistem.',
  },
  library: {
    en: 'Essays, commonplaces, thinkers, and curated works that continue to shape my judgment.',
    id: 'Esai, kutipan, tokoh, dan karya pilihan yang terus membentuk cara pandang serta ketajaman pikir saya.',
  },
  collaboration: {
    en: 'Open conversations, shared research inquiries, mentorship, and roles open for contribution.',
    id: 'Dialog terbuka, riset bersama, pendampingan, serta peran yang terbuka bagi kolaborator.',
  },
};

export function HomeTaglineIndex({
  page,
  pageIndex,
  totalPages,
  pageDirection,
  activeTab,
  language,
  interactive,
  isDark = false,
  onHoverTab,
  onLeaveTabs,
  onOpenTab,
}: HomeTaglineIndexProps) {
  const activeIdx = activeTab
    ? page.tabs.findIndex((tab) => tab.id === activeTab)
    : -1;
  const activeTabObj = activeIdx !== -1 ? page.tabs[activeIdx] : null;
  const showHomeStage = page.tabs.some((tab) => Boolean(tab.tagline));

  const isDesktop =
    typeof window !== 'undefined' &&
    window.matchMedia('(min-width: 768px)').matches;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isId = language === 'id';

  const pageIdentityTypo = getPageIdentityTypography(page.id);
  const pageIdentityColor = getAccessibleAccentColor(
    pageIdentityTypo.accentColor,
    isDark
  );

  const activeCatTypo = activeTabObj
    ? getCategoryTypography(activeTabObj.id)
    : null;
  const activeColor = activeCatTypo
    ? getAccessibleAccentColor(activeCatTypo.accentColor, isDark)
    : pageIdentityColor;

  const defaultSubtitle =
    PAGE_SUBTITLES[page.id]?.[language] ??
    (isId
      ? 'Pilih salah satu kategori untuk membuka catatan.'
      : 'Select a category to open its archive.');

  const headingText = activeTabObj ? activeTabObj.label : page.label;
  const subtitleText = activeTabObj?.tagline || defaultSubtitle;
  const headingColor = activeTabObj ? activeColor : pageIdentityColor;

  const isCategoryActive = Boolean(activeTabObj);
  const typingKey = activeTabObj
    ? `${page.id}:${activeTabObj.id}:${language}`
    : `${page.id}:page:${language}`;

  const [typedProgress, setTypedProgress] = useState<{
    key: string;
    headingCount: number;
    subtitleCount: number;
  }>({
    key: '',
    headingCount: 0,
    subtitleCount: 0,
  });

  useEffect(() => {
    if (!isCategoryActive || prefersReducedMotion) {
      return;
    }

    const headingLen = headingText.length;
    const subtitleLen = subtitleText.length;
    const headingDuration = headingLen * HEADING_CHAR_MS;
    const subtitleDuration =
      subtitleLen > 0 ? Math.min(460, Math.max(200, subtitleLen * 14)) : 0;

    setTypedProgress({
      key: typingKey,
      headingCount: 0,
      subtitleCount: 0,
    });

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const nextHeadingCount = Math.min(
        headingLen,
        Math.floor(elapsed / HEADING_CHAR_MS)
      );
      const subElapsed = elapsed - headingDuration - SUBTITLE_DELAY_MS;
      const nextSubtitleCount =
        subElapsed <= 0 || subtitleDuration === 0
          ? 0
          : Math.min(
              subtitleLen,
              Math.floor((subElapsed / subtitleDuration) * subtitleLen)
            );

      setTypedProgress((prev) =>
        prev.key === typingKey &&
        prev.headingCount === nextHeadingCount &&
        prev.subtitleCount === nextSubtitleCount
          ? prev
          : {
              key: typingKey,
              headingCount: nextHeadingCount,
              subtitleCount: nextSubtitleCount,
            }
      );

      if (nextHeadingCount < headingLen || nextSubtitleCount < subtitleLen) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [
    isCategoryActive,
    prefersReducedMotion,
    typingKey,
    headingText,
    subtitleText,
  ]);

  const effectiveHeadingCount =
    !isCategoryActive || prefersReducedMotion
      ? headingText.length
      : typedProgress.key === typingKey
        ? typedProgress.headingCount
        : 0;

  const effectiveSubtitleCount =
    !isCategoryActive || prefersReducedMotion
      ? subtitleText.length
      : typedProgress.key === typingKey
        ? typedProgress.subtitleCount
        : 0;

  const displayedHeading = headingText.slice(0, effectiveHeadingCount);
  const displayedSubtitle = subtitleText.slice(0, effectiveSubtitleCount);
  const showHeadingCaret =
    isCategoryActive &&
    !prefersReducedMotion &&
    effectiveHeadingCount < headingText.length;
  const showSubtitleCaret =
    isCategoryActive &&
    !prefersReducedMotion &&
    effectiveHeadingCount >= headingText.length &&
    effectiveSubtitleCount < subtitleText.length;

  const headerContent = (
    <motion.div
      key={activeTabObj ? 'category-stage' : `page-${page.id}`}
      initial={activeTabObj ? false : { opacity: 0.35, y: 3 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.16, ease: TRANSITION_EASE }}
    >
      <h1
        aria-label={headingText}
        style={{
          fontFamily: pageIdentityTypo.fontStack,
          fontWeight: pageIdentityTypo.headingWeight,
          color: headingColor,
          fontSize: 'clamp(1.3125rem, 2.8vw + 0.65rem, 3.375rem)',
          lineHeight: 1.14,
        }}
        className="min-h-[1.14em] max-w-[20ch] tracking-[-0.02em] text-balance transition-colors duration-200"
      >
        {displayedHeading}
        {showHeadingCaret && (
          <span
            aria-hidden="true"
            style={{ backgroundColor: headingColor }}
            className="ml-[2px] inline-block h-[0.82em] w-[2px] align-[-0.06em] opacity-85"
          />
        )}
      </h1>

      <p
        aria-label={subtitleText}
        style={{
          fontFamily: GLOBAL_BODY_TYPOGRAPHY.fontStack,
          fontSize: 'clamp(0.9375rem, 0.22vw + 0.84rem, 1.125rem)',
          lineHeight: 1.55,
        }}
        className="mt-3.5 min-h-[1.55em] font-normal text-zinc-700 lg:whitespace-nowrap dark:text-zinc-300"
      >
        {displayedSubtitle || (!showSubtitleCaret ? '\u00A0' : '')}
        {showSubtitleCaret && (
          <span
            aria-hidden="true"
            className="ml-[2px] inline-block h-[0.95em] w-[1.5px] bg-zinc-500 align-[-0.12em] opacity-80 dark:bg-zinc-400"
          />
        )}
      </p>
    </motion.div>
  );

  return (
    <div
      aria-hidden={!interactive || !showHomeStage}
      className={`${
        interactive ? 'pointer-events-auto' : 'pointer-events-none'
      } absolute inset-0 z-[5] flex flex-col overflow-hidden`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {showHomeStage && (
          <motion.section
            key={page.id}
            data-scrollable-home="true"
            aria-label={page.label}
            initial={
              isDesktop
                ? { opacity: 0, x: pageDirection * 18 }
                : { opacity: 0, y: pageDirection * 14 }
            }
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={
              isDesktop
                ? { opacity: 0, x: -pageDirection * 18 }
                : { opacity: 0, y: -pageDirection * 14 }
            }
            transition={{ duration: 0.24, ease: TRANSITION_EASE }}
            style={{ fontFamily: GLOBAL_BODY_TYPOGRAPHY.fontStack }}
            className="flex h-full w-full flex-col overflow-y-auto overscroll-contain pt-12 pr-11 pb-12 pl-[54px] md:px-14 md:pt-12 md:pb-20 lg:px-20"
          >
            <div className="mx-auto my-auto w-full max-w-[1040px] py-2">
              <div className="flex items-center justify-between gap-2.5 sm:gap-8">
                {/* Left Column: Page Identity Heading & Subtitle, replaced in-place by active/hovered Category */}
                <div className="min-w-0 flex-1">
                  <header>
                    {activeTabObj ? (
                      <button
                        type="button"
                        onClick={() => onOpenTab?.(activeTabObj.id)}
                        aria-label={`${headingText}. ${subtitleText}`}
                        className="block w-full cursor-pointer bg-transparent p-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-white"
                      >
                        {headerContent}
                      </button>
                    ) : (
                      headerContent
                    )}
                  </header>
                </div>

                {/* Right Column: Two Vertically Stacked 5x Editorial Motifs near Language & Dark Mode controls */}
                <div className="flex min-h-[calc(2*clamp(144px,41vw,180px)+0.75rem)] w-[clamp(144px,41vw,180px)] shrink-0 flex-col items-center md:min-h-[420px] md:w-[200px]">
                  <AnimatePresence mode="wait" initial={false}>
                    {activeTabObj && (
                      <motion.div
                        key={activeTabObj.id}
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.18, ease: TRANSITION_EASE }}
                        onPointerEnter={(e) => {
                          if (e.pointerType === 'mouse' && interactive) {
                            onHoverTab?.(activeTabObj.id);
                          }
                        }}
                        onPointerLeave={(e) => {
                          if (e.pointerType === 'mouse' && interactive) {
                            onLeaveTabs?.();
                          }
                        }}
                        className="flex flex-col items-center gap-3 md:gap-5"
                      >
                        <button
                          type="button"
                          onClick={() => onOpenTab?.(activeTabObj.id)}
                          aria-label={
                            isId
                              ? `Buka kategori ${activeTabObj.label}`
                              : `Open ${activeTabObj.label} category`
                          }
                          className="cursor-pointer bg-transparent p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-white"
                        >
                          <CategoryMotifSvg
                            categoryId={activeTabObj.id}
                            variant="full"
                            motifSlot="primary"
                            isDark={isDark}
                            className="h-[clamp(144px,41vw,180px)] w-[clamp(144px,41vw,180px)] md:h-[200px] md:w-[200px]"
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenTab?.(activeTabObj.id)}
                          aria-label={
                            isId
                              ? `Buka kategori ${activeTabObj.label} (ilustrasi pendamping)`
                              : `Open ${activeTabObj.label} category (companion illustration)`
                          }
                          className="cursor-pointer bg-transparent p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-white"
                        >
                          <CategoryMotifSvg
                            categoryId={activeTabObj.id}
                            variant="full"
                            motifSlot="secondary"
                            isDark={isDark}
                            className="h-[clamp(144px,41vw,180px)] w-[clamp(144px,41vw,180px)] md:h-[200px] md:w-[200px]"
                          />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
