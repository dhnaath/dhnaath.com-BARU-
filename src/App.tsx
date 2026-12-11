/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';
import {
  AnimationPlaybackControls,
  MotionConfig,
  MotionValue,
  animate,
  cubicBezier,
  motion,
  useMotionValue,
  useTransform,
} from 'motion/react';
import {
  AppLanguage,
  BinderPage,
  BinderTab,
  BinderTabId,
  buildBinderSearchParams,
  getBinderPages,
  resolveBinderRouteFromUrl,
} from './data/studioData';
import {
  GLOBAL_BODY_TYPOGRAPHY,
  PAGE_BASE_SURFACES,
  ensureActivePageFontsLoaded,
} from './data/typographySystem';
import { BinderDividerDock } from './components/BinderDividerDock';
import { CategoryDetailCanvas } from './components/CategoryDetailCanvas';
import { FloatingAssistiveControls } from './components/FloatingAssistiveControls';
import { HomeTaglineIndex } from './components/HomeTaglineIndex';
import { MotifAuditOverlay } from './components/MotifAuditOverlay';
import { PageDotsIndicator } from './components/PageDotsIndicator';
import { useBinderInput } from './hooks/useBinderInput';
import {
  BinderAxis,
  FlightRect,
  FlightState,
  FlyingBinderTab,
  TopPerchedBar,
  computeSheetOffset,
} from './components/TopPerchedBinder';

interface ColorPageLayer {
  instanceKey: number;
  color: string;
  isAnimated: boolean;
}

type ThemeMode = 'light' | 'dark';

type QueuedAction =
  | { type: 'dock'; tabId: BinderTabId }
  | { type: 'launch'; tabId: BinderTabId }
  | { type: 'collapse' };

const WIPE_DURATION_S = 0.88;
const WIPE_EASE = [0.42, 0, 0.58, 1] as const;
const RISE_DURATION_S = 0.86;
const RISE_EASE_FN = cubicBezier(0.36, 0.06, 0.28, 1);
const COLLAPSE_DROP_DURATION_S = RISE_DURATION_S;
const COLLAPSE_DOCK_FLIP_DURATION_S = 0.58;

function SyncedColorSheet({
  color,
  zIndex,
  isAnimated,
  axis,
  progress,
  stageSize,
  tabSize,
}: {
  color: string;
  zIndex: number;
  isAnimated: boolean;
  axis: BinderAxis;
  progress: MotionValue<number>;
  stageSize: number;
  tabSize: number;
}) {
  const x = useTransform(progress, (p) =>
    isAnimated && axis === 'horizontal'
      ? -computeSheetOffset(p, stageSize, tabSize)
      : 0
  );
  const y = useTransform(progress, (p) =>
    isAnimated && axis === 'vertical'
      ? computeSheetOffset(p, stageSize, tabSize)
      : 0
  );

  return (
    <motion.div
      style={{
        backgroundColor: color,
        zIndex,
        x,
        y,
        willChange: isAnimated ? 'transform' : undefined,
      }}
      className="absolute inset-0 h-full w-full transition-[background-color] duration-300 ease-out"
    />
  );
}

export default function App() {
  const initialRoute = useMemo(() => resolveBinderRouteFromUrl(), []);

  const [language, setLanguage] = useState<AppLanguage>(
    initialRoute.language ?? 'en'
  );
  const [showMotifAudit, setShowMotifAudit] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('audit') === 'motifs';
  });
  const [theme, setTheme] = useState<ThemeMode>('light');
  const isDark = theme === 'dark';
  const baseSheetColor = isDark
    ? PAGE_BASE_SURFACES.dark
    : PAGE_BASE_SURFACES.light;

  const [pageIndex, setPageIndex] = useState(initialRoute.pageIndex);
  const [pageDirection, setPageDirection] = useState<1 | -1>(1);
  const [activeSlotIndex, setActiveSlotIndex] = useState<number | null>(
    initialRoute.isOpen ? initialRoute.slotIndex : null
  );
  const [activeLevel2Id, setActiveLevel2Id] = useState<string | null>(
    initialRoute.isOpen ? initialRoute.level2Id : null
  );

  const pages = useMemo(() => getBinderPages(language), [language]);
  const currentPage = pages[pageIndex] ?? pages[0];
  const currentTabs = currentPage.tabs;
  const activeTabObj =
    activeSlotIndex !== null ? currentTabs[activeSlotIndex] ?? null : null;
  const activeTab: BinderTabId | null = activeTabObj?.id ?? null;
  const activeSubTabObj =
    activeTabObj && activeLevel2Id
      ? activeTabObj.subTabs.find((s) => s.id === activeLevel2Id) ?? null
      : null;

  // Kick off active page font loading before first paint without repeating on every render
  useState(() => {
    ensureActivePageFontsLoaded(currentPage.id);
    return true;
  });

  const [layers, setLayers] = useState<ColorPageLayer[]>(() => {
    const baseLayer: ColorPageLayer = {
      instanceKey: 1,
      color: PAGE_BASE_SURFACES.light,
      isAnimated: false,
    };
    if (initialRoute.isOpen && initialRoute.slotIndex !== null) {
      const initTab = pages[initialRoute.pageIndex]?.tabs[initialRoute.slotIndex];
      const initSub =
        initTab && initialRoute.level2Id
          ? initTab.subTabs.find((s) => s.id === initialRoute.level2Id)
          : null;
      if (initTab) {
        return [
          baseLayer,
          {
            instanceKey: 2,
            color: initSub?.color ?? initTab.color,
            isAnimated: true,
          },
        ];
      }
    }
    return [baseLayer];
  });
  const [flight, setFlight] = useState<FlightState | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [revealSlotsDuringFlight, setRevealSlotsDuringFlight] = useState(false);
  const [isPerchedTop, setIsPerchedTop] = useState(initialRoute.isOpen);
  const [isLevel2Open, setIsLevel2Open] = useState(initialRoute.isOpen);
  const [sheetAxis, setSheetAxis] = useState<BinderAxis>('vertical');
  const [stageSize, setStageSize] = useState(
    typeof window !== 'undefined' ? window.innerHeight : 900
  );
  const [tabSize, setTabSize] = useState(36);

  const progress = useMotionValue(1);
  const flightSlideMetaRef = useRef<{
    active: boolean;
    riseEnd: number;
    dropStart?: number;
    isCollapse: boolean;
  }>({
    active: false,
    riseEnd: 1,
    isCollapse: false,
  });
  const sheetProgress = useTransform(progress, (t) => {
    const meta = flightSlideMetaRef.current;
    if (!meta.active) return t;
    if (meta.isCollapse) {
      const elapsed = 1 - t;
      const dropStart = meta.dropStart ?? Math.max(0, 1 - meta.riseEnd);
      const u = Math.max(
        0,
        Math.min(1, (elapsed - dropStart) / Math.max(0.001, meta.riseEnd))
      );
      return RISE_EASE_FN(1 - u);
    }
    const u = Math.max(0, Math.min(1, t / Math.max(0.001, meta.riseEnd)));
    return RISE_EASE_FN(u);
  });
  const animControlsRef = useRef<AnimationPlaybackControls | null>(null);
  const isAnimatingRef = useRef(false);
  const isDockGlidingRef = useRef(false);
  const queuedActionRef = useRef<QueuedAction | null>(null);
  const pageIndexRef = useRef(initialRoute.pageIndex);
  const pagesRef = useRef<BinderPage[]>(pages);
  const currentTabsRef = useRef<BinderTab[]>(pages[initialRoute.pageIndex]?.tabs ?? pages[0].tabs);
  const activeSlotRef = useRef<number | null>(
    initialRoute.isOpen ? initialRoute.slotIndex : null
  );
  const activeTabRef = useRef<BinderTabId | null>(
    initialRoute.isOpen ? initialRoute.tabId : null
  );
  const activeLevel2IdRef = useRef<string | null>(
    initialRoute.isOpen ? initialRoute.level2Id : null
  );
  const isLevel2OpenRef = useRef(initialRoute.isOpen);
  const isPerchedTopRef = useRef(initialRoute.isOpen);
  const baseSheetColorRef = useRef(baseSheetColor);
  const folioScrollRef = useRef<HTMLDivElement | null>(null);
  const isInitialUrlSyncRef = useRef(true);
  const autoLevel2RafRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const runActionRef = useRef<(action: QueuedAction) => void>(() => {});

  pageIndexRef.current = pageIndex;
  pagesRef.current = pages;
  currentTabsRef.current = currentTabs;
  activeLevel2IdRef.current = activeLevel2Id;
  isLevel2OpenRef.current = isLevel2Open;
  baseSheetColorRef.current = baseSheetColor;

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  useLayoutEffect(() => {
    ensureActivePageFontsLoaded(currentPage.id);
  }, [currentPage.id]);

  useEffect(() => {
    if (typeof window === 'undefined' || isAnimating) return;
    if (isInitialUrlSyncRef.current) {
      isInitialUrlSyncRef.current = false;
      return;
    }
    const nextSearch = buildBinderSearchParams({
      pageId: currentPage.id,
      categoryId: isPerchedTop ? activeTab : null,
      detailId: isPerchedTop ? activeLevel2Id : null,
      language,
    });
    const nextUrl = nextSearch.startsWith('?') ? `/${nextSearch}` : '/';
    if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [currentPage.id, isPerchedTop, activeTab, activeLevel2Id, language, isAnimating]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      const next = resolveBinderRouteFromUrl();
      if (next.language) setLanguage(next.language);
      animControlsRef.current?.stop();
      setFlight(null);
      setIsAnimating(false);
      isAnimatingRef.current = false;
      pageIndexRef.current = next.pageIndex;
      activeSlotRef.current = next.isOpen ? next.slotIndex : null;
      activeTabRef.current = next.isOpen ? next.tabId : null;
      activeLevel2IdRef.current = next.isOpen ? next.level2Id : null;
      isPerchedTopRef.current = next.isOpen;
      isLevel2OpenRef.current = next.isOpen;
      setPageIndex(next.pageIndex);
      setActiveSlotIndex(next.isOpen ? next.slotIndex : null);
      setActiveLevel2Id(next.isOpen ? next.level2Id : null);
      setIsPerchedTop(next.isOpen);
      setIsLevel2Open(next.isOpen);
      progress.set(1);

      const baseLayer: ColorPageLayer = {
        instanceKey: layerSeqRef.current++,
        color: baseSheetColorRef.current,
        isAnimated: false,
      };
      if (next.isOpen && next.slotIndex !== null) {
        const nextPage = pagesRef.current[next.pageIndex];
        const nextTab = nextPage?.tabs[next.slotIndex];
        const nextSub =
          nextTab && next.level2Id
            ? nextTab.subTabs.find((s) => s.id === next.level2Id)
            : null;
        if (nextTab) {
          const animKey = layerSeqRef.current++;
          activeAnimatedKeyRef.current = animKey;
          setLayers([
            baseLayer,
            {
              instanceKey: animKey,
              color: nextSub?.color ?? nextTab.color,
              isAnimated: true,
            },
          ]);
          return;
        }
      }
      setLayers([baseLayer]);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [progress]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', isDark);
    }
    setLayers((prev) =>
      prev.map((layer) =>
        layer.isAnimated ? layer : { ...layer, color: baseSheetColor }
      )
    );
  }, [isDark, baseSheetColor]);

  const stageRef = useRef<HTMLElement | null>(null);
  const bottomTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const topSlotRefs = useRef<Array<HTMLElement | null>>([]);
  const mobileRightSlotRefs = useRef<Array<HTMLElement | null>>([]);
  const layerSeqRef = useRef(3);
  const activeAnimatedKeyRef = useRef(2);

  const measureGeometry = useCallback(
    (
      tabId: BinderTabId,
      perchedIdxOverride?: number
    ): {
      axis: BinderAxis;
      from: FlightRect;
      to: FlightRect;
      stageSize: number;
      tabSize: number;
    } | null => {
      const tabs = currentTabsRef.current;
      const idx = tabs.findIndex((t) => t.id === tabId);
      if (idx === -1) return null;

      const perchedIdx = perchedIdxOverride ?? idx;

      const dockEl = bottomTabRefs.current[idx];
      if (!dockEl) return null;

      const stageRect = stageRef.current?.getBoundingClientRect();
      const measuredWidth =
        stageRect && stageRect.width > 0 ? stageRect.width : window.innerWidth;
      const measuredHeight =
        stageRect && stageRect.height > 0
          ? stageRect.height
          : window.innerHeight;

      const dRect = dockEl.getBoundingClientRect();
      const isDesktop = window.matchMedia('(min-width: 768px)').matches;

      const from: FlightRect = isDesktop
        ? {
            left: dRect.left - 33,
            top: dRect.top,
            width: dRect.width + 66,
            height: dRect.height,
          }
        : {
            left: dRect.left,
            top: dRect.top - 16,
            width: dRect.width,
            height: dRect.height + 32,
          };

      if (isDesktop) {
        const desktopTopEl = topSlotRefs.current[perchedIdx];
        if (desktopTopEl) {
          const tRect = desktopTopEl.getBoundingClientRect();
          if (tRect.width > 0 && tRect.height > 0) {
            if (perchedIdxOverride === undefined && idx > 0) {
              return {
                axis: 'vertical',
                from,
                to: {
                  left: from.left,
                  top: tRect.top,
                  width: from.width,
                  height: tRect.height,
                },
                stageSize: measuredHeight,
                tabSize: tRect.height,
              };
            }
            const isTopParentSlot =
              perchedIdxOverride === undefined ||
              (isLevel2OpenRef.current
                ? perchedIdxOverride === 0
                : perchedIdxOverride === idx);
            const toLeftOverhang = isTopParentSlot ? 33 : 18;
            const toRightOverhang = isTopParentSlot ? 33 : 18;
            return {
              axis: 'vertical',
              from,
              to: {
                left: tRect.left - toLeftOverhang,
                top: tRect.top,
                width: tRect.width + toLeftOverhang + toRightOverhang,
                height: tRect.height,
              },
              stageSize: measuredHeight,
              tabSize: tRect.height,
            };
          }
        }
        return {
          axis: 'vertical',
          from,
          to: {
            left: from.left,
            top: 0,
            width: from.width,
            height: dRect.height,
          },
          stageSize: measuredHeight,
          tabSize: dRect.height,
        };
      }

      const mobileRightEl = mobileRightSlotRefs.current[perchedIdx];
      if (mobileRightEl) {
        const rRect = mobileRightEl.getBoundingClientRect();
        if (rRect.width > 0 && rRect.height > 0) {
          if (perchedIdxOverride === undefined && idx > 0) {
            return {
              axis: 'horizontal',
              from,
              to: {
                left: rRect.left,
                top: from.top,
                width: rRect.width,
                height: from.height,
              },
              stageSize: measuredWidth,
              tabSize: rRect.width,
            };
          }
          const mobileScrollTop =
            perchedIdxOverride === undefined
              ? mobileRightEl.parentElement?.scrollTop ?? 0
              : 0;
          const isTopParentSlot =
            perchedIdxOverride === undefined ||
            (isLevel2OpenRef.current
              ? perchedIdxOverride === 0
              : perchedIdxOverride === idx);
          const toSideOverhang = isTopParentSlot ? 18 : 12;
          return {
            axis: 'horizontal',
            from,
            to: {
              left: rRect.left,
              top: rRect.top + mobileScrollTop - toSideOverhang,
              width: rRect.width,
              height: rRect.height + toSideOverhang * 2,
            },
            stageSize: measuredWidth,
            tabSize: rRect.width,
          };
        }
      }

      return {
        axis: 'horizontal',
        from,
        to: {
          left: measuredWidth - dRect.width,
          top: from.top,
          width: dRect.width,
          height: from.height,
        },
        stageSize: measuredWidth,
        tabSize: dRect.width,
      };
    },
    []
  );

  const flushQueue = useCallback(() => {
    const nextAction = queuedActionRef.current;
    queuedActionRef.current = null;
    if (nextAction) {
      runActionRef.current(nextAction);
    }
  }, []);

  const cancelPendingAutoLevel2 = useCallback(() => {
    if (autoLevel2RafRef.current !== null) {
      cancelAnimationFrame(autoLevel2RafRef.current);
      autoLevel2RafRef.current = null;
    }
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  }, []);

  const scheduleAutoLevel2 = useCallback(() => {
    cancelPendingAutoLevel2();

    autoLevel2RafRef.current = requestAnimationFrame(() => {
      autoLevel2RafRef.current = null;
      if (!isPerchedTopRef.current || isAnimatingRef.current) return;
      isLevel2OpenRef.current = true;
      setIsLevel2Open(true);
    });
  }, [cancelPendingAutoLevel2]);

  const executeSelectTab = useCallback(
    (nextTabId: BinderTabId) => {
      cancelPendingAutoLevel2();
      setRevealSlotsDuringFlight(false);
      const tabs = currentTabsRef.current;
      const idx = tabs.findIndex((t) => t.id === nextTabId);
      if (idx === -1) return;
      const targetTab = tabs[idx];

      const prevTab = tabs.find((t) => t.id === activeTabRef.current);
      const baseColor =
        isPerchedTopRef.current && prevTab
          ? prevTab.color
          : baseSheetColorRef.current;

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      activeSlotRef.current = idx;
      activeTabRef.current = nextTabId;
      activeLevel2IdRef.current = null;
      isLevel2OpenRef.current = prefersReduced;
      isPerchedTopRef.current = true;

      if (prefersReduced) {
        setActiveSlotIndex(idx);
        setActiveLevel2Id(null);
        setIsLevel2Open(true);
        setIsPerchedTop(true);
        flightSlideMetaRef.current = {
          active: false,
          riseEnd: 1,
          isCollapse: false,
        };
        const reducedAnimatedKey = layerSeqRef.current++;
        activeAnimatedKeyRef.current = reducedAnimatedKey;
        progress.set(1);
        setFlight(null);
        setIsAnimating(false);
        isAnimatingRef.current = false;
        setLayers([
          {
            instanceKey: layerSeqRef.current++,
            color: baseSheetColorRef.current,
            isAnimated: false,
          },
          {
            instanceKey: reducedAnimatedKey,
            color: targetTab.color,
            isAnimated: true,
          },
        ]);
        flushQueue();
        return;
      }

      isAnimatingRef.current = true;
      flushSync(() => {
        setActiveSlotIndex(idx);
        setActiveLevel2Id(null);
        setIsLevel2Open(false);
        setIsPerchedTop(true);
        setIsAnimating(true);
      });

      const geometry = measureGeometry(nextTabId);
      if (!geometry) {
        flightSlideMetaRef.current = {
          active: false,
          riseEnd: 1,
          isCollapse: false,
        };
        const fallbackAnimatedKey = layerSeqRef.current++;
        activeAnimatedKeyRef.current = fallbackAnimatedKey;
        progress.set(1);
        setIsAnimating(false);
        isAnimatingRef.current = false;
        setLayers([
          {
            instanceKey: layerSeqRef.current++,
            color: baseSheetColorRef.current,
            isAnimated: false,
          },
          {
            instanceKey: fallbackAnimatedKey,
            color: targetTab.color,
            isAnimated: true,
          },
        ]);
        scheduleAutoLevel2();
        flushQueue();
        return;
      }

      const slideGeometry = idx > 0 ? measureGeometry(nextTabId, 0) : null;
      const shouldSlideLaunch = Boolean(slideGeometry);
      const slideOverlapStartS = RISE_DURATION_S * 0.82;
      const totalDuration = shouldSlideLaunch
        ? slideOverlapStartS + 0.38 + idx * 0.045
        : WIPE_DURATION_S;
      const riseEndFraction = shouldSlideLaunch
        ? RISE_DURATION_S / totalDuration
        : 1;
      const slideStartFraction = shouldSlideLaunch
        ? slideOverlapStartS / totalDuration
        : undefined;

      flightSlideMetaRef.current = {
        active: shouldSlideLaunch,
        riseEnd: riseEndFraction,
        isCollapse: false,
      };

      const animatedKey = layerSeqRef.current++;
      activeAnimatedKeyRef.current = animatedKey;

      setSheetAxis(geometry.axis);
      setStageSize(geometry.stageSize);
      setTabSize(geometry.tabSize);
      setLayers([
        {
          instanceKey: layerSeqRef.current++,
          color: baseColor,
          isAnimated: false,
        },
        {
          instanceKey: animatedKey,
          color: targetTab.color,
          isAnimated: true,
        },
      ]);

      isAnimatingRef.current = true;
      setIsAnimating(true);
      setFlight({
        key: Date.now() + Math.random(),
        axis: geometry.axis,
        direction: 'launch',
        tabId: nextTabId,
        label: targetTab.label,
        color: targetTab.color,
        isLightColor: Boolean(targetTab.isLight),
        isFirst: idx === 0,
        isLast: idx === tabs.length - 1,
        from: geometry.from,
        to: geometry.to,
        stageSize: geometry.stageSize,
        tabSize: geometry.tabSize,
        slideTo: slideGeometry?.to,
        slideStartFraction,
      });

      if (shouldSlideLaunch && slideStartFraction !== undefined) {
        const revealMs = Math.round(slideStartFraction * totalDuration * 1000);
        revealTimerRef.current = window.setTimeout(() => {
          revealTimerRef.current = null;
          if (!isPerchedTopRef.current || !isAnimatingRef.current) return;
          isLevel2OpenRef.current = true;
          setIsLevel2Open(true);
          setRevealSlotsDuringFlight(true);
        }, revealMs);
      }

      progress.set(0);
      animControlsRef.current?.stop();
      animControlsRef.current = animate(progress, 1, {
        duration: totalDuration,
        ease: shouldSlideLaunch ? 'linear' : WIPE_EASE,
        onComplete: () => {
          flightSlideMetaRef.current = {
            active: false,
            riseEnd: 1,
            isCollapse: false,
          };
          setFlight(null);
          setRevealSlotsDuringFlight(false);
          setIsAnimating(false);
          isAnimatingRef.current = false;
          resetWheelCooldown();
          // Tuck base sheet underneath the settled colored sheet so reverse collapse always reveals the active theme background
          setLayers([
            {
              instanceKey: layerSeqRef.current++,
              color: baseSheetColorRef.current,
              isAnimated: false,
            },
            {
              instanceKey: animatedKey,
              color: targetTab.color,
              isAnimated: true,
            },
          ]);
          if (!queuedActionRef.current && !isLevel2OpenRef.current) {
            isLevel2OpenRef.current = true;
            setIsLevel2Open(true);
          }
          flushQueue();
        },
      });
    },
    [
      cancelPendingAutoLevel2,
      flushQueue,
      measureGeometry,
      progress,
      scheduleAutoLevel2,
    ]
  );

  const executeCollapseToBottom = useCallback(() => {
    cancelPendingAutoLevel2();
    setRevealSlotsDuringFlight(false);
    flightSlideMetaRef.current = {
      active: false,
      riseEnd: 1,
      isCollapse: false,
    };
    const tabs = currentTabsRef.current;
    const currentId = activeTabRef.current;
    if (!currentId || !isPerchedTopRef.current) return;
    const idx = tabs.findIndex((t) => t.id === currentId);
    const currentTab = idx !== -1 ? tabs[idx] : undefined;
    if (!currentTab) return;

    const wasLevel2Open = isLevel2OpenRef.current;
    const currentLevel2Id = activeLevel2IdRef.current;
    const subIdx = currentLevel2Id
      ? currentTab.subTabs.findIndex((s) => s.id === currentLevel2Id)
      : -1;
    const activeSubTab = subIdx !== -1 ? currentTab.subTabs[subIdx] : undefined;
    const perchedIdx = wasLevel2Open
      ? subIdx !== -1
        ? subIdx + 1
        : 0
      : subIdx !== -1
        ? subIdx < idx
          ? subIdx
          : subIdx + 1
        : idx;
    const backLabel = activeSubTab?.label ?? currentTab.label;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const shouldSlideCollapse =
      wasLevel2Open && (perchedIdx !== idx || activeSubTab !== undefined);
    const cornerGeometry = shouldSlideCollapse
      ? measureGeometry(currentId)
      : measureGeometry(currentId, perchedIdx);
    const perchedSlotGeometry = shouldSlideCollapse
      ? measureGeometry(currentId, perchedIdx)
      : null;

    isLevel2OpenRef.current = false;
    activeLevel2IdRef.current = null;
    setIsLevel2Open(false);
    setActiveLevel2Id(null);

    if (prefersReduced) {
      activeLevel2IdRef.current = null;
      setActiveLevel2Id(null);
      progress.set(0);
      setFlight(null);
      setIsAnimating(false);
      isAnimatingRef.current = false;
      isPerchedTopRef.current = false;
      setIsPerchedTop(false);
      setLayers([
        {
          instanceKey: layerSeqRef.current++,
          color: baseSheetColorRef.current,
          isAnimated: false,
        },
      ]);
      flushQueue();
      return;
    }

    if (!cornerGeometry) {
      activeLevel2IdRef.current = null;
      setActiveLevel2Id(null);
      progress.set(0);
      setIsAnimating(false);
      isAnimatingRef.current = false;
      isPerchedTopRef.current = false;
      setIsPerchedTop(false);
      setLayers([
        {
          instanceKey: layerSeqRef.current++,
          color: baseSheetColorRef.current,
          isAnimated: false,
        },
      ]);
      flushQueue();
      return;
    }

    const slotDistance = Math.abs(idx - perchedIdx);
    const useUnifiedCollapse = Boolean(shouldSlideCollapse && perchedSlotGeometry);
    const slideDur = useUnifiedCollapse
      ? Math.min(0.48, 0.36 + slotDistance * 0.04)
      : 0;
    const dropDelayS = useUnifiedCollapse ? slideDur * 0.75 : 0;
    const dropTotalS = dropDelayS + COLLAPSE_DROP_DURATION_S;
    const totalDuration = dropTotalS + COLLAPSE_DOCK_FLIP_DURATION_S;
    const riseEndFraction = COLLAPSE_DROP_DURATION_S / totalDuration;
    const dropStartFraction = dropDelayS / totalDuration;
    const dockFlipFraction = COLLAPSE_DOCK_FLIP_DURATION_S / totalDuration;
    const slideStartFraction = useUnifiedCollapse
      ? 1 - slideDur / totalDuration
      : undefined;

    flightSlideMetaRef.current = {
      active: true,
      riseEnd: riseEndFraction,
      dropStart: dropStartFraction,
      isCollapse: true,
    };

    const activeCollapseColor = activeSubTab?.color ?? currentTab.color;

    setSheetAxis(cornerGeometry.axis);
    setStageSize(cornerGeometry.stageSize);
    setTabSize(cornerGeometry.tabSize);
    setLayers([
      {
        instanceKey: layerSeqRef.current++,
        color: baseSheetColorRef.current,
        isAnimated: false,
      },
      {
        instanceKey: activeAnimatedKeyRef.current,
        color: activeCollapseColor,
        isAnimated: true,
      },
    ]);

    isAnimatingRef.current = true;
    setIsAnimating(true);
    setFlight({
      key: Date.now() + Math.random(),
      axis: cornerGeometry.axis,
      direction: 'collapse',
      tabId: currentId,
      label: currentTab.label,
      backLabel,
      isBackLevel2: Boolean(activeSubTab),
      color: currentTab.color,
      isLightColor: Boolean(currentTab.isLight),
      isFirst: idx === 0,
      isLast: idx === tabs.length - 1,
      from: cornerGeometry.from,
      to: cornerGeometry.to,
      stageSize: cornerGeometry.stageSize,
      tabSize: cornerGeometry.tabSize,
      slideTo: useUnifiedCollapse ? perchedSlotGeometry?.to : undefined,
      slideStartFraction,
      dockFlipFraction,
    });

    animControlsRef.current?.stop();
    progress.set(1);
    animControlsRef.current = animate(progress, 0, {
      duration: totalDuration,
      ease: 'linear',
      onComplete: () => {
        flightSlideMetaRef.current = {
          active: false,
          riseEnd: 1,
          isCollapse: false,
        };
        setFlight(null);
        setIsAnimating(false);
        isAnimatingRef.current = false;
        resetWheelCooldown();
        isPerchedTopRef.current = false;
        activeSlotRef.current = null;
        activeTabRef.current = null;
        activeLevel2IdRef.current = null;
        setActiveLevel2Id(null);
        setActiveSlotIndex(null);
        setIsPerchedTop(false);
        setLayers([
          {
            instanceKey: layerSeqRef.current++,
            color: baseSheetColorRef.current,
            isAnimated: false,
          },
        ]);
        flushQueue();
      },
    });
  }, [cancelPendingAutoLevel2, flushQueue, measureGeometry, progress]);

  const executeDockSelect = useCallback((nextTabId: BinderTabId) => {
    if (nextTabId === activeTabRef.current || isPerchedTopRef.current) return;
    const tabs = currentTabsRef.current;
    const idx = tabs.findIndex((t) => t.id === nextTabId);
    if (idx === -1) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    activeSlotRef.current = idx;
    activeTabRef.current = nextTabId;
    isDockGlidingRef.current = !prefersReduced;
    setActiveSlotIndex(idx);
  }, []);

  const handleDockGlideComplete = useCallback(() => {
    isDockGlidingRef.current = false;
    flushQueue();
  }, [flushQueue]);

  useEffect(() => {
    runActionRef.current = (action: QueuedAction) => {
      if (action.type === 'launch') {
        if (
          action.tabId === activeTabRef.current &&
          isPerchedTopRef.current
        ) {
          return;
        }
        executeSelectTab(action.tabId);
      } else if (action.type === 'dock') {
        if (isPerchedTopRef.current) {
          executeSelectTab(action.tabId);
          return;
        }
        executeDockSelect(action.tabId);
      } else {
        if (!isPerchedTopRef.current) return;
        executeCollapseToBottom();
      }
    };
  }, [executeCollapseToBottom, executeDockSelect, executeSelectTab]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mq = window.matchMedia('(min-width: 768px)');
      const handleViewportChange = () => {
        if (
          isPerchedTopRef.current &&
          !isAnimatingRef.current &&
          !isLevel2OpenRef.current
        ) {
          isLevel2OpenRef.current = true;
          setIsLevel2Open(true);
        }
      };
      mq.addEventListener('change', handleViewportChange);
      return () => {
        mq.removeEventListener('change', handleViewportChange);
        cancelPendingAutoLevel2();
        animControlsRef.current?.stop();
      };
    }
    return () => {
      cancelPendingAutoLevel2();
      animControlsRef.current?.stop();
    };
  }, [cancelPendingAutoLevel2]);

  const changePage = useCallback(
    (targetIndex: number, explicitDirection?: 1 | -1) => {
      if (isPerchedTopRef.current || isAnimatingRef.current) return;

      const allPages = pagesRef.current;
      const total = allPages.length;
      const wrapped = ((targetIndex % total) + total) % total;
      const prev = pageIndexRef.current;
      if (wrapped === prev) return;

      const nextPage = allPages[wrapped];
      ensureActivePageFontsLoaded(nextPage.id);
      const slotIdx =
        activeSlotRef.current !== null
          ? Math.min(activeSlotRef.current, nextPage.tabs.length - 1)
          : null;
      const nextTab = slotIdx !== null ? nextPage.tabs[slotIdx] : null;

      queuedActionRef.current = null;
      isDockGlidingRef.current = false;
      pageIndexRef.current = wrapped;
      currentTabsRef.current = nextPage.tabs;
      activeSlotRef.current = slotIdx;
      activeTabRef.current = nextTab?.id ?? null;

      setPageDirection(explicitDirection ?? (wrapped > prev ? 1 : -1));
      setPageIndex(wrapped);
      setActiveSlotIndex(slotIdx);
    },
    []
  );

  const stepPage = useCallback(
    (delta: 1 | -1) => {
      changePage(pageIndexRef.current + delta, delta);
    },
    [changePage]
  );

  const stepPerchedSlot = useCallback((delta: 1 | -1) => {
    if (
      !isPerchedTopRef.current ||
      !isLevel2OpenRef.current ||
      isAnimatingRef.current
    ) {
      return;
    }

    const tabs = currentTabsRef.current;
    if (tabs.length === 0) return;

    const parentIdx = activeSlotRef.current;
    if (parentIdx === null) return;
    const parentTab = tabs[parentIdx];
    if (!parentTab) return;

    const subTabs = parentTab.subTabs;
    const total = subTabs.length > 0 ? 1 + subTabs.length : tabs.length;
    const effectiveParentSlot = isLevel2OpenRef.current ? 0 : parentIdx;
    const currentLevel2Id = activeLevel2IdRef.current;
    const currentSubIdx = currentLevel2Id
      ? subTabs.findIndex((s) => s.id === currentLevel2Id)
      : -1;
    const currentPerchedSlot =
      currentSubIdx !== -1
        ? currentSubIdx < effectiveParentSlot
          ? currentSubIdx
          : currentSubIdx + 1
        : effectiveParentSlot;

    const nextSlot = (currentPerchedSlot + delta + total) % total;
    const nextSubId =
      nextSlot === effectiveParentSlot
        ? null
        : subTabs[
            nextSlot < effectiveParentSlot ? nextSlot : nextSlot - 1
          ]?.id ?? null;

    activeLevel2IdRef.current = nextSubId;
    setActiveLevel2Id(nextSubId);
  }, []);

  const {
    handleWheel,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    handleKeyDown,
    resetWheelCooldown,
  } = useBinderInput({
    isAnimatingRef,
    isPerchedTopRef,
    activeTabRef,
    folioScrollRef,
    stepPage,
    stepPerchedSlot,
    executeSelectTab,
    executeCollapseToBottom,
  });

  const handleSelectTab = (nextTabId: BinderTabId) => {
    if (isAnimatingRef.current) {
      queuedActionRef.current = { type: 'launch', tabId: nextTabId };
      return;
    }

    if (isPerchedTopRef.current) {
      if (nextTabId === activeTabRef.current) {
        return;
      }
      executeSelectTab(nextTabId);
      return;
    }

    // At dock (!isPerchedTopRef.current):
    // 1st click on another tab glides the ribbon to that tab; 2nd click (or double-click) lifts it.
    if (nextTabId === activeTabRef.current) {
      if (isDockGlidingRef.current) {
        queuedActionRef.current = { type: 'launch', tabId: nextTabId };
        return;
      }
      executeSelectTab(nextTabId);
      return;
    }

    queuedActionRef.current = null;
    executeDockSelect(nextTabId);
  };

  const handleHoverTab = (nextTabId: BinderTabId) => {
    if (
      isAnimatingRef.current ||
      isPerchedTopRef.current ||
      queuedActionRef.current?.type === 'launch'
    ) {
      return;
    }
    executeDockSelect(nextTabId);
  };

  const handleLeaveTabs = () => {
    if (
      isAnimatingRef.current ||
      isPerchedTopRef.current ||
      queuedActionRef.current?.type === 'launch'
    ) {
      return;
    }
    isDockGlidingRef.current = false;
    queuedActionRef.current = null;
    activeSlotRef.current = null;
    activeTabRef.current = null;
    setActiveSlotIndex(null);
  };

  const handleLowerTab = () => {
    if (isAnimatingRef.current) {
      queuedActionRef.current = { type: 'collapse' };
      return;
    }
    if (!isPerchedTopRef.current) return;
    executeCollapseToBottom();
  };

  const handleSelectLevel2 = (subId: string | null) => {
    if (
      isAnimatingRef.current ||
      !isPerchedTopRef.current ||
      !isLevel2OpenRef.current
    ) {
      return;
    }
    activeLevel2IdRef.current = subId;
    setActiveLevel2Id(subId);
  };

  const isEducationStlActive =
    isPerchedTop &&
    activeTab === 'education' &&
    Boolean(
      activeLevel2Id &&
        [
          'education-university',
          'education-major',
          'education-courses',
          'education-thesis',
          'education-campus',
        ].includes(activeLevel2Id)
    );

  const isLightPage =
    !isPerchedTop || !activeTabObj
      ? !isDark
      : isEducationStlActive
        ? true
        : activeSubTabObj
          ? Boolean(activeSubTabObj.isLight)
          : Boolean(activeTabObj.isLight);

  return (
    <MotionConfig reducedMotion="user">
      <div
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onKeyDown={handleKeyDown}
        style={{ fontFamily: GLOBAL_BODY_TYPOGRAPHY.fontStack }}
        className="relative flex h-dvh w-full flex-col overflow-hidden overscroll-none bg-[#FAF8F4] dark:bg-zinc-950"
      >
        {/* Unified Floating AssistiveTouch-style Controls: Language + Dark Mode */}
        <FloatingAssistiveControls
          language={language}
          theme={theme}
          isLightPage={isLightPage}
          isPerchedTop={isPerchedTop}
          onChangeLanguage={setLanguage}
          onChangeTheme={setTheme}
        />

        {/* Perched White Inverted Tab + Level 2 Categories (Top on desktop, Right on mobile) */}
        <TopPerchedBar
          tabs={currentTabs}
          activeTab={activeTab}
          activeLevel2Id={activeLevel2Id}
          isLevel2Open={isLevel2Open}
          showPerched={isPerchedTop && !isAnimating}
          showLevel2Slots={isPerchedTop && (!isAnimating || revealSlotsDuringFlight)}
          isLightPage={isLightPage}
          isPhotoBackdrop={isEducationStlActive}
          language={language}
          topSlotRefs={topSlotRefs}
          mobileRightSlotRefs={mobileRightSlotRefs}
          onLowerTab={handleLowerTab}
          onSelectLevel2={handleSelectLevel2}
        />

        {/* Responsive 5-Page Dots Indicator (Right on mobile, Top on desktop) */}
        <PageDotsIndicator
          pages={pages}
          pageIndex={pageIndex}
          visible={!isPerchedTop && !isAnimating}
          language={language}
          onSelectPage={changePage}
        />

        {/* Full-Page Empty Color Canvas synchronized 1:1 with the flying ribbon */}
        <main
          ref={stageRef}
          id={activeTab ? `binder-panel-${activeTab}` : 'binder-panel-home'}
          role="tabpanel"
          aria-labelledby={activeTab ? `binder-tab-${activeTab}` : undefined}
          className="relative z-10 flex-1 overflow-hidden"
        >
          {layers.map((layer, idx) => (
            <SyncedColorSheet
              key={layer.instanceKey}
              color={
                layer.isAnimated
                  ? isEducationStlActive
                    ? '#EADBC8'
                    : activeSubTabObj?.color ?? layer.color
                  : layer.color
              }
              zIndex={idx === 0 ? 1 : 10 + idx}
              isAnimated={layer.isAnimated}
              axis={sheetAxis}
              progress={sheetProgress}
              stageSize={stageSize}
              tabSize={tabSize}
            />
          ))}

          <HomeTaglineIndex
            page={currentPage}
            pageIndex={pageIndex}
            totalPages={pages.length}
            pageDirection={pageDirection}
            activeTab={activeTab}
            language={language}
            interactive={!isPerchedTop && !isAnimating}
            isDark={isDark}
            onHoverTab={handleHoverTab}
            onLeaveTabs={handleLeaveTabs}
            onOpenTab={(tabId) => {
              if (!isAnimatingRef.current) {
                executeSelectTab(tabId);
              }
            }}
          />

          {activeTabObj && (
            <CategoryDetailCanvas
              page={currentPage}
              tab={activeTabObj}
              activeLevel2Id={activeLevel2Id}
              language={language}
              visible={isPerchedTop && !isAnimating}
              isDark={isDark}
              scrollContainerRef={folioScrollRef}
              onSelectLevel2={handleSelectLevel2}
              onCollapseToHome={handleLowerTab}
            />
          )}
        </main>

        {/* Transparent Binder Dock (Bottom on desktop, Left on mobile) */}
        <BinderDividerDock
          tabs={currentTabs}
          pageIndex={pageIndex}
          pageDirection={pageDirection}
          activeTab={activeTab}
          showBottomActive={!isPerchedTop && !isAnimating}
          isLightPage={isLightPage}
          language={language}
          tabRefs={bottomTabRefs}
          onSelectTab={handleSelectTab}
          onHoverTab={handleHoverTab}
          onLeaveTabs={handleLeaveTabs}
          onDockGlideComplete={handleDockGlideComplete}
        />

        {/* Flying Glued Ribbon Tab (rendered strictly above sheets, mutually exclusive with docked tabs) */}
        {flight && (
          <FlyingBinderTab
            key={flight.key}
            flight={flight}
            progress={progress}
            sheetProgress={sheetProgress}
          />
        )}

        {showMotifAudit && (
          <MotifAuditOverlay
            language={language}
            onClose={() => {
              setShowMotifAudit(false);
              if (typeof window !== 'undefined') {
                const url = new URL(window.location.href);
                url.searchParams.delete('audit');
                window.history.replaceState(null, '', url.pathname + url.search);
              }
            }}
          />
        )}
      </div>
    </MotionConfig>
  );
}
