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

  const hintText = activeTabObj
    ? isId
      ? isDesktop
        ? 'Klik kategori atau swipe ke atas untuk membuka.'
        : 'Ketuk kategori atau klik tab aktif untuk membuka.'
      : isDesktop
        ? 'Click the category or swipe up to open.'
        : 'Tap a card or click the active tab to open.'
    : isId
      ? 'Arahkan kursor atau pilih tab binder untuk melihat dan membuka kategori.'
      : 'Hover or select a binder tab to preview and open a category.';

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
            <div className="mx-auto w-full max-w-[1040px] py-2 md:my-auto">
              <div className="flex items-start justify-between gap-2.5 sm:gap-8">
                {/* Left Column: Page Identity Heading, Subtitle, Active Category & Guide */}
                <div className="min-w-0 flex-1">
                  <header className="mb-5 md:mb-7">
                    {/* Group Main Heading: always uses the active Page Identity Font & Color */}
                    <h1
                      style={{
                        fontFamily: pageIdentityTypo.fontStack,
                        fontWeight: pageIdentityTypo.headingWeight,
                        color: pageIdentityColor,
                        fontSize: 'clamp(1.3125rem, 2.8vw + 0.65rem, 3.375rem)',
                        lineHeight: 1.14,
                      }}
                      className="max-w-[20ch] tracking-[-0.02em] text-balance transition-colors duration-200"
                    >
                      {page.label}
                    </h1>

                    <p
                      style={{
                        fontFamily: GLOBAL_BODY_TYPOGRAPHY.fontStack,
                        fontSize: 'clamp(0.9375rem, 0.22vw + 0.84rem, 1.125rem)',
                        lineHeight: 1.55,
                      }}
                      className="mt-3.5 font-normal text-zinc-700 lg:whitespace-nowrap dark:text-zinc-300"
                    >
                      {defaultSubtitle}
                    </p>
                  </header>

                  {/* Unboxed Active Category Label + Tagline: only shown when a binder tab is selected/active */}
                  <AnimatePresence mode="wait" initial={false}>
                    {activeTabObj && (
                      <motion.div
                        key={activeTabObj.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.18, ease: TRANSITION_EASE }}
                        className="max-w-[560px]"
                      >
                        <button
                          type="button"
                          onClick={() => onOpenTab?.(activeTabObj.id)}
                          className="cursor-pointer bg-transparent p-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-white"
                        >
                          <h2
                            style={{
                              fontFamily: GLOBAL_BODY_TYPOGRAPHY.fontStack,
                              fontWeight: GLOBAL_BODY_TYPOGRAPHY.semiboldWeight,
                              color: activeColor,
                            }}
                            className="text-[18px] leading-[1.25] md:text-[20px]"
                          >
                            {activeTabObj.label}
                          </h2>
                          {activeTabObj.tagline && (
                            <p
                              style={{
                                fontFamily: GLOBAL_BODY_TYPOGRAPHY.fontStack,
                                fontWeight: GLOBAL_BODY_TYPOGRAPHY.regularWeight,
                              }}
                              className="mt-1 text-[15px] leading-[1.5] text-zinc-700 md:text-[16.5px] dark:text-zinc-300"
                            >
                              {activeTabObj.tagline}
                            </p>
                          )}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Subtle Guide */}
                  <p className="mt-6 text-[13.5px] leading-[1.45] font-normal text-zinc-500 md:text-[14px] dark:text-zinc-400">
                    {hintText}
                  </p>
                </div>

                {/* Right Column: Two Vertically Stacked 5x Editorial Motifs near Language & Dark Mode controls */}
                <div className="flex w-[clamp(144px,41vw,180px)] shrink-0 flex-col items-center md:w-[200px]">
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
