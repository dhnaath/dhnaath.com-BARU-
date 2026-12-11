import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AnimationPlaybackControls,
  animate,
  motion,
  useMotionValue,
} from 'motion/react';
import { AppLanguage, BinderTab, BinderTabId } from '../data/studioData';
import {
  BinderSharpArrow,
  BottomConcaveLeft,
  BottomConcaveRight,
  LeftConcaveBottom,
  LeftConcaveTop,
} from './TopPerchedBinder';

interface BinderDividerDockProps {
  tabs: BinderTab[];
  pageIndex: number;
  pageDirection: 1 | -1;
  activeTab: BinderTabId | null;
  showBottomActive: boolean;
  isLightPage: boolean;
  language?: AppLanguage;
  tabRefs: React.MutableRefObject<Array<HTMLButtonElement | null>>;
  onSelectTab: (tabId: BinderTabId) => void;
  onHoverTab?: (tabId: BinderTabId) => void;
  onLeaveTabs?: () => void;
  onDockGlideComplete?: () => void;
}

const DOCK_GLIDE_DURATION_S = 0.32;
const DOCK_GLIDE_EASE = [0.32, 0.72, 0, 1] as const;

export function BinderDividerDock({
  tabs,
  pageIndex,
  pageDirection,
  activeTab,
  showBottomActive,
  isLightPage,
  language = 'en',
  tabRefs,
  onSelectTab,
  onHoverTab,
  onLeaveTabs,
  onDockGlideComplete,
}: BinderDividerDockProps) {
  const tablistRef = useRef<HTMLDivElement | null>(null);
  const contentRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [hasRibbonRect, setHasRibbonRect] = useState(false);

  const dockX = useMotionValue(0);
  const dockY = useMotionValue(0);
  const dockW = useMotionValue(0);
  const dockH = useMotionValue(0);
  const dockOpacity = useMotionValue(1);
  const dockColor = useMotionValue(tabs[0]?.color ?? '#DC2626');

  const prevTabRef = useRef<BinderTabId | null>(activeTab);
  const prevShownRef = useRef<boolean>(false);
  const prevPageIndexRef = useRef<number>(pageIndex);
  const tabsRef = useRef<BinderTab[]>(tabs);
  tabsRef.current = tabs;

  const glideControlsRef = useRef<AnimationPlaybackControls[]>([]);
  const onDockGlideCompleteRef = useRef(onDockGlideComplete);
  onDockGlideCompleteRef.current = onDockGlideComplete;

  const stopDockGlide = useCallback(() => {
    glideControlsRef.current.forEach((ctrl) => ctrl.stop());
    glideControlsRef.current = [];
  }, []);

  const measureSlot = useCallback(
    (tabId: BinderTabId) => {
      const idx = tabsRef.current.findIndex((t) => t.id === tabId);
      if (idx === -1) return null;
      const btn = tabRefs.current[idx];
      if (!btn) return null;

      const isDesktop =
        typeof window !== 'undefined' &&
        window.matchMedia('(min-width: 768px)').matches;

      if (isDesktop) {
        return {
          x: btn.offsetLeft - 33,
          y: btn.offsetTop,
          w: btn.offsetWidth + 66,
          h: btn.offsetHeight + 1,
        };
      }

      return {
        x: btn.offsetLeft - 1,
        y: btn.offsetTop - 16,
        w: btn.offsetWidth + 1,
        h: btn.offsetHeight + 32,
      };
    },
    [tabRefs]
  );

  useLayoutEffect(() => {
    if (!showBottomActive || activeTab === null) {
      stopDockGlide();
      prevShownRef.current = showBottomActive;
      prevTabRef.current = activeTab;
      prevPageIndexRef.current = pageIndex;
      if (activeTab === null) {
        dockOpacity.set(0);
        setHasRibbonRect(false);
      }
      return;
    }

    const activeItem = tabs.find((t) => t.id === activeTab);
    if (!activeItem) return;

    const rect = measureSlot(activeTab);
    if (!rect || rect.w <= 0 || rect.h <= 0) return;

    const wasEmptyTab = prevShownRef.current && prevTabRef.current === null;
    const shouldGlideFromPrev =
      prevShownRef.current &&
      prevTabRef.current !== null &&
      prevTabRef.current !== activeTab;

    prevShownRef.current = true;
    prevTabRef.current = activeTab;
    prevPageIndexRef.current = pageIndex;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if ((!shouldGlideFromPrev && !wasEmptyTab) || prefersReduced) {
      stopDockGlide();
      dockX.set(rect.x);
      dockY.set(rect.y);
      dockW.set(rect.w);
      dockH.set(rect.h);
      dockColor.set(activeItem.color);
      dockOpacity.set(1);
      setHasRibbonRect(true);
      if ((shouldGlideFromPrev || wasEmptyTab) && prefersReduced) {
        onDockGlideCompleteRef.current?.();
      }
      return;
    }

    setHasRibbonRect(true);
    stopDockGlide();

    if (wasEmptyTab) {
      dockX.set(rect.x);
      dockY.set(rect.y);
      dockW.set(rect.w);
      dockH.set(rect.h);
      dockColor.set(activeItem.color);
      dockOpacity.set(0);
      glideControlsRef.current = [
        animate(dockOpacity, 1, {
          duration: 0.2,
          ease: DOCK_GLIDE_EASE,
          onComplete: () => {
            glideControlsRef.current = [];
            onDockGlideCompleteRef.current?.();
          },
        }),
      ];
      return;
    }

    dockOpacity.set(1);
    const opts = {
      duration: DOCK_GLIDE_DURATION_S,
      ease: DOCK_GLIDE_EASE,
    };

    glideControlsRef.current = [
      animate(dockX, rect.x, opts),
      animate(dockY, rect.y, opts),
      animate(dockW, rect.w, opts),
      animate(dockH, rect.h, opts),
      animate(dockColor, activeItem.color, {
        ...opts,
        onComplete: () => {
          glideControlsRef.current = [];
          onDockGlideCompleteRef.current?.();
        },
      }),
    ];
  }, [
    activeTab,
    dockColor,
    dockH,
    dockOpacity,
    dockW,
    dockX,
    dockY,
    measureSlot,
    pageIndex,
    showBottomActive,
    stopDockGlide,
    tabs,
  ]);

  useEffect(() => {
    const el = tablistRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      if (!prevShownRef.current || prevTabRef.current === null) return;
      const rect = measureSlot(prevTabRef.current);
      if (!rect || rect.w <= 0 || rect.h <= 0) return;
      const wasGliding = glideControlsRef.current.length > 0;
      stopDockGlide();
      dockX.set(rect.x);
      dockY.set(rect.y);
      dockW.set(rect.w);
      dockH.set(rect.h);
      dockOpacity.set(1);
      setHasRibbonRect(true);
      if (wasGliding) {
        onDockGlideCompleteRef.current?.();
      }
    });

    observer.observe(el);

    let cancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (cancelled || !prevShownRef.current || prevTabRef.current === null) return;
        const rect = measureSlot(prevTabRef.current);
        if (!rect || rect.w <= 0 || rect.h <= 0) return;
        stopDockGlide();
        dockX.set(rect.x);
        dockY.set(rect.y);
        dockW.set(rect.w);
        dockH.set(rect.h);
        dockOpacity.set(1);
        setHasRibbonRect(true);
      });
    }

    return () => {
      cancelled = true;
      observer.disconnect();
      stopDockGlide();
    };
  }, [dockH, dockOpacity, dockW, dockX, dockY, measureSlot, stopDockGlide]);

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = (index + 1) % tabs.length;
      onSelectTab(tabs[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIndex = (index - 1 + tabs.length) % tabs.length;
      onSelectTab(tabs[prevIndex].id);
      tabRefs.current[prevIndex]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      onSelectTab(tabs[0].id);
      tabRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      const last = tabs.length - 1;
      onSelectTab(tabs[last].id);
      tabRefs.current[last]?.focus();
    }
  };

  const activeIdx = activeTab ? tabs.findIndex((t) => t.id === activeTab) : -1;
  const isFirstActive = activeIdx === 0;
  const isLastActive = activeIdx === tabs.length - 1;
  const isPageChanging = prevPageIndexRef.current !== pageIndex;
  const isDesktopViewport =
    typeof window !== 'undefined' &&
    window.matchMedia('(min-width: 768px)').matches;

  const isId = language === 'id';

  return (
    <footer
      aria-label={isId ? 'Navigasi Binder Warna' : 'Binder Tab Navigation'}
      aria-hidden={!showBottomActive}
      className="pointer-events-none absolute inset-y-0 left-0 z-30 h-full bg-transparent select-none md:inset-x-0 md:top-auto md:bottom-0 md:h-auto md:w-full"
    >
      <div className="relative h-full md:mx-auto md:h-auto md:w-full md:px-4">
        <div
          ref={tablistRef}
          role="tablist"
          aria-label={isId ? 'Pembatas Binder Warna' : 'Binder Dividers'}
          style={{ '--tab-count': tabs.length } as React.CSSProperties}
          className="no-scrollbar relative flex h-full flex-col items-start overflow-y-auto py-8 pr-6 pl-0 max-md:[justify-content:safe_center] md:h-auto md:flex-row md:items-end md:justify-center md:overflow-visible md:px-6 md:py-0 md:pt-6"
        >
          <div
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse' && showBottomActive) {
                onLeaveTabs?.();
              }
            }}
            className={`relative flex flex-col items-start gap-[clamp(34px,calc((100dvh_-_420px)/6),46px)] md:w-fit md:flex-row md:items-end md:gap-[clamp(14px,calc((100vw_-_740px)/max(6,var(--tab-count))),88px)] md:px-4 ${
              showBottomActive ? 'md:pointer-events-auto' : 'pointer-events-none'
            }`}
          >
          {/* Single continuous sliding docked ribbon gliding smoothly across tabs */}
          {showBottomActive && hasRibbonRect && activeTab !== null && (
            <motion.div
              aria-hidden="true"
              style={{
                x: dockX,
                y: dockY,
                width: dockW,
                height: dockH,
                opacity: dockOpacity,
                backgroundColor: dockColor,
                color: dockColor,
                willChange: 'transform, opacity',
              }}
              className="pointer-events-none absolute top-0 left-0 z-10 drop-shadow-[2px_0_6px_rgba(9,9,11,0.08)] max-md:rounded-r-[8px] md:rounded-t-[8px] md:drop-shadow-[0_-2px_6px_rgba(9,9,11,0.08)]"
            >
              {/* Mobile left-dock concave fillets */}
              <LeftConcaveTop
                style={{ opacity: isFirstActive ? 0 : 1 }}
                className="pointer-events-none absolute -top-[16px] left-0 h-[18px] w-[17px] transition-opacity duration-200 md:hidden"
              />
              <LeftConcaveBottom
                style={{ opacity: isLastActive ? 0 : 1 }}
                className="pointer-events-none absolute -bottom-[16px] left-0 h-[18px] w-[17px] transition-opacity duration-200 md:hidden"
              />

              {/* Desktop bottom-dock concave fillets */}
              <BottomConcaveLeft
                style={{ opacity: isFirstActive ? 0 : 1 }}
                className="pointer-events-none absolute bottom-0 -left-[16px] hidden h-[17px] w-[18px] transition-opacity duration-200 md:block"
              />
              <BottomConcaveRight
                style={{ opacity: isLastActive ? 0 : 1 }}
                className="pointer-events-none absolute -right-[16px] bottom-0 hidden h-[17px] w-[18px] transition-opacity duration-200 md:block"
              />
            </motion.div>
          )}

          {tabs.map((tab, idx) => {
            const isActive = tab.id === activeTab;
            const renderDockedTab = isActive && showBottomActive;
            const isTabLight = Boolean(tab.isLight);

            return (
              <button
                key={`${pageIndex}-${idx}`}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`binder-tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`binder-panel-${tab.id}`}
                tabIndex={
                  showBottomActive && (isActive || (activeTab === null && idx === 0))
                    ? 0
                    : -1
                }
                onClick={() => onSelectTab(tab.id)}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse' && showBottomActive) {
                    onHoverTab?.(tab.id);
                  }
                }}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`group relative z-20 flex h-fit w-[36px] shrink-0 items-center justify-center bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-inset md:h-[52px] md:w-fit md:px-0 ${
                  showBottomActive
                    ? 'pointer-events-auto cursor-pointer'
                    : 'pointer-events-none cursor-default'
                } ${
                  isLightPage
                    ? 'focus-visible:ring-zinc-950'
                    : 'focus-visible:ring-white'
                }`}
              >
                <span
                  ref={(el) => {
                    contentRefs.current[idx] = el;
                  }}
                  className={`relative z-10 inline-flex items-center justify-center text-[14px] leading-none tracking-[-0.01em] whitespace-nowrap transition-[color,opacity] duration-200 md:text-[16px] ${
                    renderDockedTab
                      ? isTabLight
                        ? 'font-semibold text-zinc-950 opacity-100'
                        : 'font-semibold text-white opacity-100'
                      : !showBottomActive
                        ? 'font-normal text-zinc-950 opacity-0 dark:text-white'
                        : 'font-normal text-zinc-950 opacity-60 group-hover:opacity-100 dark:text-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="invisible font-semibold whitespace-nowrap max-md:[writing-mode:vertical-rl]"
                  >
                    {tab.label}
                  </span>
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span
                      className={`relative inline-flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] max-md:-rotate-90 ${
                        isActive
                          ? 'max-md:translate-y-[10px] md:translate-x-[15px]'
                          : 'translate-x-0 translate-y-0'
                      }`}
                    >
                      <motion.span
                        key={`${pageIndex}-${tab.id}`}
                        initial={
                          isPageChanging
                            ? isDesktopViewport
                              ? { opacity: 0, x: pageDirection * 10 }
                              : { opacity: 0, x: -pageDirection * 10 }
                            : false
                        }
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.22, ease: DOCK_GLIDE_EASE }}
                        className="inline-block"
                      >
                        {tab.label}
                      </motion.span>
                      {isActive && (
                        <BinderSharpArrow
                          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 max-md:left-full max-md:ml-[8px] max-md:rotate-180 md:right-full md:mt-[0.5px] md:mr-[18px] ${
                            isTabLight ? 'text-zinc-950/90' : 'text-white/95'
                          }`}
                        />
                      )}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
          </div>
        </div>
      </div>
    </footer>
  );
}
