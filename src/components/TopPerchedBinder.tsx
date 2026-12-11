import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  AnimationPlaybackControls,
  MotionValue,
  animate,
  cubicBezier,
  motion,
  useMotionValue,
  useTransform,
} from 'motion/react';
import { AppLanguage, BINDER_TABS, BinderTab, BinderTabId } from '../data/studioData';

export function BinderLeftArrow({
  direction = 'left',
  className = '',
  strokeWidth = 1.6,
  onClick,
  onKeyDown,
  role,
  tabIndex,
  ariaLabel,
}: {
  direction?: 'left' | 'down';
  className?: string;
  strokeWidth?: number;
  onClick?: React.MouseEventHandler<SVGSVGElement>;
  onKeyDown?: React.KeyboardEventHandler<SVGSVGElement>;
  role?: React.AriaRole;
  tabIndex?: number;
  ariaLabel?: string;
}) {
  const isDown = direction === 'down';
  // Wave flows in the pointing direction: top -> middle -> bottom for down; right -> middle -> left for left.
  const chevrons = isDown
    ? [
        { d: 'M2.8 2.4L6 5.6L9.2 2.4', stepClass: 'chevron-shimmer-step-1' },
        { d: 'M2.8 8.4L6 11.6L9.2 8.4', stepClass: 'chevron-shimmer-step-2' },
        { d: 'M2.8 14.4L6 17.6L9.2 14.4', stepClass: 'chevron-shimmer-step-3' },
      ]
    : [
        { d: 'M17.6 2.8L14.4 6L17.6 9.2', stepClass: 'chevron-shimmer-step-1' },
        { d: 'M11.6 2.8L8.4 6L11.6 9.2', stepClass: 'chevron-shimmer-step-2' },
        { d: 'M5.6 2.8L2.4 6L5.6 9.2', stepClass: 'chevron-shimmer-step-3' },
      ];

  return (
    <svg
      viewBox={isDown ? '0 0 12 20' : '0 0 20 12'}
      fill="none"
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
      role={role}
      tabIndex={tabIndex}
      onClick={onClick}
      onKeyDown={onKeyDown}
      className={`${isDown ? 'h-[20px] w-[12px]' : 'h-[12px] w-[20px]'} shrink-0 ${className}`}
    >
      {chevrons.map((c, i) => (
        <path
          key={i}
          d={c.d}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={c.stepClass}
        />
      ))}
    </svg>
  );
}

export function BinderSharpArrow({
  className = '',
  strokeWidth = 1.6,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  // Wave flows upward: bottom -> middle -> top.
  const chevrons = [
    { d: 'M2.8 17.6L6 14.4L9.2 17.6', stepClass: 'chevron-shimmer-step-1' },
    { d: 'M2.8 11.6L6 8.4L9.2 11.6', stepClass: 'chevron-shimmer-step-2' },
    { d: 'M2.8 5.6L6 2.4L9.2 5.6', stepClass: 'chevron-shimmer-step-3' },
  ];

  return (
    <svg
      viewBox="0 0 12 20"
      fill="none"
      aria-hidden="true"
      className={`h-[20px] w-[12px] shrink-0 ${className}`}
    >
      {chevrons.map((c, i) => (
        <path
          key={i}
          d={c.d}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={c.stepClass}
        />
      ))}
    </svg>
  );
}

export type BinderAxis = 'vertical' | 'horizontal';

export interface FlightRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export const FLIP_START_PROGRESS = 0.28;
export const FLIP_END_PROGRESS = 0.7;

const PERCHED_GLIDE_DURATION_S = 0.32;
const PERCHED_GLIDE_EASE = [0.32, 0.72, 0, 1] as const;

export function computeSheetOffset(
  p: number,
  stageSize: number,
  _tabSize?: number
): number {
  const clamped = Math.max(0, Math.min(1, p));
  return (1 - clamped) * stageSize;
}

export interface FlightState {
  key: number;
  axis: BinderAxis;
  direction?: 'launch' | 'collapse';
  tabId: BinderTabId;
  label: string;
  backLabel?: string;
  isBackLevel2?: boolean;
  color: string;
  isLightColor: boolean;
  isFirst: boolean;
  isLast: boolean;
  from: FlightRect;
  to: FlightRect;
  stageSize: number;
  tabSize: number;
  slideTo?: FlightRect;
  slideStartFraction?: number;
  dockFlipFraction?: number;
}

/* Bottom concave corners (exact 16px quarter-circle cubic Bezier curves) */
export function BottomConcaveLeft({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 18 17"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path
        d="M16 0H18V17H0V16C8.8366 16 16 8.8366 16 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BottomConcaveRight({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 18 17"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path
        d="M0 0H2C2 8.8366 9.1634 16 18 16V17H0V0Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* Left-dock concave corners for mobile (16px curve protruding rightward from left edge) */
export function LeftConcaveTop({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 17 18"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path
        d="M0 0H1C1 8.8366 8.1634 16 17 16V18H0V0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LeftConcaveBottom({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 17 18"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path
        d="M0 0H17V2C8.1634 2 1 9.1634 1 18H0V0Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* Top concave corners for desktop (16px curve flaring directly against top edge) */
function TopConcaveLeft({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 18 17"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path
        d="M0 0H18V17H16C16 8.1634 8.8366 1 0 1V0Z"
        fill="currentColor"
      />
    </svg>
  );
}

function TopConcaveRight({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 18 17"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path
        d="M0 0H18V1C9.1634 1 2 8.1634 2 17H0V0Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* Right-perched concave corners for mobile (16px curve flaring directly against right edge) */
function RightConcaveTop({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 17 18"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path
        d="M16 0H17V18H0V16C8.8366 16 16 8.8366 16 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

function RightConcaveBottom({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 17 18"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path
        d="M0 0H17V18H16C16 9.1634 8.8366 2 0 2V0Z"
        fill="currentColor"
      />
    </svg>
  );
}

interface TopPerchedBarProps {
  tabs?: BinderTab[];
  activeTab: BinderTabId | null;
  activeLevel2Id: string | null;
  isLevel2Open: boolean;
  showPerched: boolean;
  showLevel2Slots?: boolean;
  isLightPage: boolean;
  isPhotoBackdrop?: boolean;
  language?: AppLanguage;
  topSlotRefs: React.MutableRefObject<Array<HTMLElement | null>>;
  mobileRightSlotRefs: React.MutableRefObject<Array<HTMLElement | null>>;
  onLowerTab: () => void;
  onSelectLevel2: (subId: string | null) => void;
}

export function TopPerchedBar({
  tabs = BINDER_TABS,
  activeTab,
  activeLevel2Id,
  isLevel2Open,
  showPerched,
  showLevel2Slots,
  isLightPage,
  isPhotoBackdrop = false,
  language = 'en',
  topSlotRefs,
  mobileRightSlotRefs,
  onLowerTab,
  onSelectLevel2,
}: TopPerchedBarProps) {
  const isId = language === 'id';
  const activeIdx = activeTab ? tabs.findIndex((t) => t.id === activeTab) : -1;
  const subTabs = activeIdx !== -1 ? tabs[activeIdx].subTabs : [];

  // Perched slots (both desktop & mobile): parent sits at slot 0 (far left / top) and Level 2 fills slots 1..N.
  const perchedItems = useMemo(
    () =>
      activeIdx !== -1 && subTabs.length > 0
        ? [
            {
              slotIdx: 0,
              id: tabs[activeIdx].id,
              label: tabs[activeIdx].label,
              isLevel1Parent: true,
              subId: null as string | null,
            },
            ...subTabs.map((subTab, subIdx) => ({
              slotIdx: subIdx + 1,
              id: subTab.id,
              label: subTab.label,
              isLevel1Parent: false,
              subId: subTab.id as string | null,
            })),
          ]
        : tabs.map((tab, idx) => {
            if (idx === 0) {
              const parentTab = activeIdx !== -1 ? tabs[activeIdx] : tab;
              return {
                slotIdx: 0,
                id: parentTab.id,
                label: parentTab.label,
                isLevel1Parent: true,
                subId: null as string | null,
              };
            }
            const subTab = subTabs[idx - 1];
            return {
              slotIdx: idx,
              id: subTab?.id ?? tab.id,
              label: subTab?.label ?? tab.label,
              isLevel1Parent: false,
              subId: subTab?.id ?? null,
            };
          }),
    [activeIdx, subTabs, tabs]
  );

  const [isDesktopViewport, setIsDesktopViewport] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 768px)').matches
      : true
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktopViewport(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const activeLevel2SlotIdx = activeLevel2Id
    ? perchedItems.findIndex((item) => item.subId === activeLevel2Id)
    : -1;
  const activeSlot =
    activeLevel2SlotIdx !== -1 ? activeLevel2SlotIdx : 0;

  const desktopListRef = useRef<HTMLDivElement | null>(null);
  const desktopContentRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const desktopInactiveContentRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const mobileListRef = useRef<HTMLDivElement | null>(null);
  const mobileContentRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [hasRibbonRect, setHasRibbonRect] = useState(false);
  const [hasMobileOverflow, setHasMobileOverflow] = useState(false);
  const [mobileOverflowDotsSlotIdx, setMobileOverflowDotsSlotIdx] = useState<
    number | null
  >(null);

  const ribbonX = useMotionValue(0);
  const ribbonY = useMotionValue(0);
  const ribbonW = useMotionValue(0);
  const ribbonH = useMotionValue(0);
  const desktopParentOffsetX = useMotionValue(0);
  const desktopFirstX = useMotionValue(0);
  const desktopLastRight = useMotionValue(0);
  const mobileFirstY = useMotionValue(0);
  const mobileLastBottom = useMotionValue(0);

  const desktopLeftConcaveOpacity = useTransform(
    [ribbonX, desktopFirstX],
    ([rx, fx]: number[]) => Math.max(0, Math.min(1, (rx - fx) / 28))
  );
  const desktopRightConcaveOpacity = useTransform(
    [ribbonX, ribbonW, desktopLastRight],
    ([rx, rw, lr]: number[]) => Math.max(0, Math.min(1, (lr - (rx + rw)) / 28))
  );
  const mobileTopConcaveOpacity = useTransform(
    [ribbonY, mobileFirstY],
    ([ry, fy]: number[]) => Math.max(0, Math.min(1, (ry - fy) / 28))
  );
  const mobileBottomConcaveOpacity = useTransform(
    [ribbonY, ribbonH, mobileLastBottom],
    ([ry, rh, lb]: number[]) => Math.max(0, Math.min(1, (lb - (ry + rh)) / 28))
  );

  const prevShownRef = useRef(false);
  const prevSlotRef = useRef(activeSlot);
  const prevIsLevel2OpenRef = useRef(isLevel2Open);
  const prevLevel2VisibleRef = useRef(false);
  const activeSlotRef = useRef(activeSlot);
  activeSlotRef.current = activeSlot;

  const isLevel2Visible =
    (showLevel2Slots ?? showPerched) && isLevel2Open;
  const isOpeningLevel2 =
    isLevel2Visible && !prevLevel2VisibleRef.current;

  const glideControlsRef = useRef<AnimationPlaybackControls[]>([]);

  const stopGlide = useCallback(() => {
    glideControlsRef.current.forEach((ctrl) => ctrl.stop());
    glideControlsRef.current = [];
  }, []);

  const measureSlot = useCallback(
    (slotIdx: number) => {
      const isDesktop =
        typeof window !== 'undefined' &&
        window.matchMedia('(min-width: 768px)').matches;

      const btn = isDesktop
        ? topSlotRefs.current[slotIdx]
        : mobileRightSlotRefs.current[slotIdx];
      if (!btn) return null;

      if (isDesktop) {
        const item = perchedItems[slotIdx];
        const sideOverhang = item?.isLevel1Parent ? 33 : 18;
        return {
          x: btn.offsetLeft - sideOverhang,
          y: btn.offsetTop - 1,
          w: btn.offsetWidth + sideOverhang * 2,
          h: btn.offsetHeight + 1,
        };
      }

      const item = perchedItems[slotIdx];
      const sideOverhang = item?.isLevel1Parent ? 18 : 12;
      return {
        x: btn.offsetLeft,
        y: btn.offsetTop - sideOverhang,
        w: btn.offsetWidth + 1,
        h: btn.offsetHeight + sideOverhang * 2,
      };
    },
    [mobileRightSlotRefs, perchedItems, topSlotRefs]
  );

  useLayoutEffect(() => {
    prevLevel2VisibleRef.current = isLevel2Visible;

    if (!showPerched) {
      stopGlide();
      desktopParentOffsetX.set(0);
      prevShownRef.current = false;
      prevSlotRef.current = activeSlot;
      prevIsLevel2OpenRef.current = isLevel2Open;
      return;
    }

    const rect = measureSlot(activeSlot);
    if (!rect || rect.w <= 0 || rect.h <= 0) return;

    const firstRect = measureSlot(0);
    const lastRect = measureSlot(perchedItems.length - 1);
    if (isDesktopViewport) {
      if (firstRect) desktopFirstX.set(firstRect.x);
      if (lastRect) desktopLastRight.set(lastRect.x + lastRect.w);
    } else {
      if (firstRect) mobileFirstY.set(firstRect.y);
      if (lastRect) mobileLastBottom.set(lastRect.y + lastRect.h);
    }

    const prevSlot = prevSlotRef.current;
    const prevLevel2Open = prevIsLevel2OpenRef.current;
    const shouldAnimate = prevShownRef.current && prevSlot !== activeSlot;
    const shouldGlideDesktopParentText =
      shouldAnimate && isDesktopViewport && prevLevel2Open !== isLevel2Open;

    prevShownRef.current = true;
    prevSlotRef.current = activeSlot;
    prevIsLevel2OpenRef.current = isLevel2Open;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!shouldAnimate || prefersReduced) {
      stopGlide();
      desktopParentOffsetX.set(0);
      ribbonX.set(rect.x);
      ribbonY.set(rect.y);
      ribbonW.set(rect.w);
      ribbonH.set(rect.h);
      setHasRibbonRect(true);
      return;
    }

    setHasRibbonRect(true);
    stopGlide();

    const isSlide = shouldGlideDesktopParentText;
    const glideDuration = isSlide
      ? Math.min(0.58, 0.36 + Math.abs(prevSlot - activeSlot) * 0.035)
      : PERCHED_GLIDE_DURATION_S;
    const glideEase = isSlide
      ? ([0.4, 0, 0.2, 1] as const)
      : PERCHED_GLIDE_EASE;

    const opts = {
      duration: glideDuration,
      ease: glideEase,
    };

    if (shouldGlideDesktopParentText) {
      const toBtn = topSlotRefs.current[activeSlot];
      if (toBtn) {
        const currentCenterX = ribbonX.get() + ribbonW.get() / 2;
        const targetCenterX = rect.x + rect.w / 2;
        const deltaX = currentCenterX - targetCenterX;
        desktopParentOffsetX.set(deltaX);
      } else {
        desktopParentOffsetX.set(0);
      }
    } else {
      desktopParentOffsetX.set(0);
    }

    const controls: AnimationPlaybackControls[] = [
      animate(ribbonX, rect.x, opts),
      animate(ribbonY, rect.y, opts),
      animate(ribbonW, rect.w, opts),
      animate(ribbonH, rect.h, {
        ...opts,
        onComplete: () => {
          glideControlsRef.current = [];
        },
      }),
    ];

    if (shouldGlideDesktopParentText) {
      controls.push(animate(desktopParentOffsetX, 0, opts));
    }

    glideControlsRef.current = controls;
  }, [
    activeSlot,
    desktopFirstX,
    desktopLastRight,
    desktopParentOffsetX,
    isDesktopViewport,
    isLevel2Open,
    isLevel2Visible,
    measureSlot,
    mobileFirstY,
    mobileLastBottom,
    perchedItems.length,
    ribbonH,
    ribbonW,
    ribbonX,
    ribbonY,
    showPerched,
    stopGlide,
    tabs,
    topSlotRefs,
  ]);

  const updateMobileOverflow = useCallback(() => {
    const el = mobileListRef.current;
    const isDesktop =
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 768px)').matches;
    if (!el || !showPerched || !isLevel2Open || isDesktop) {
      setHasMobileOverflow(false);
      setMobileOverflowDotsSlotIdx(null);
      return;
    }

    const lastBtn = mobileRightSlotRefs.current[perchedItems.length - 1];
    const contentBottom = lastBtn
      ? lastBtn.offsetTop + lastBtn.offsetHeight + 16
      : el.scrollHeight;
    const overflowing = contentBottom > el.clientHeight + 4;
    const viewBottom = el.scrollTop + el.clientHeight;
    const moreBelow = overflowing && viewBottom < contentBottom - 4;

    setHasMobileOverflow(overflowing);

    if (!moreBelow) {
      setMobileOverflowDotsSlotIdx(null);
      return;
    }

    let candidateIdx: number | null = null;
    for (let i = 0; i < perchedItems.length; i++) {
      const btn = mobileRightSlotRefs.current[i];
      if (!btn) continue;
      const midpoint = btn.offsetTop + btn.offsetHeight / 2;
      if (midpoint < viewBottom - 8) {
        candidateIdx = i;
      }
    }

    if (candidateIdx === activeSlotRef.current) {
      candidateIdx = candidateIdx > 0 ? candidateIdx - 1 : null;
    }

    setMobileOverflowDotsSlotIdx(candidateIdx);
  }, [isLevel2Open, mobileRightSlotRefs, perchedItems.length, showPerched]);

  useEffect(() => {
    if (!showPerched || !isLevel2Open) {
      if (desktopListRef.current && desktopListRef.current.scrollLeft !== 0) {
        desktopListRef.current.scrollLeft = 0;
      }
      if (mobileListRef.current && mobileListRef.current.scrollTop !== 0) {
        mobileListRef.current.scrollTop = 0;
      }
      updateMobileOverflow();
      return;
    }

    const desktopEl = desktopListRef.current;
    const desktopActiveBtn = topSlotRefs.current[activeSlot];
    if (
      desktopEl &&
      desktopActiveBtn &&
      desktopEl.scrollWidth > desktopEl.clientWidth + 2
    ) {
      const pad = 44;
      const itemLeft = desktopActiveBtn.offsetLeft - pad;
      const itemRight =
        desktopActiveBtn.offsetLeft + desktopActiveBtn.offsetWidth + pad;
      const viewLeft = desktopEl.scrollLeft;
      const viewRight = viewLeft + desktopEl.clientWidth;
      if (itemLeft < viewLeft) {
        desktopEl.scrollTo({ left: Math.max(0, itemLeft), behavior: 'smooth' });
      } else if (itemRight > viewRight) {
        desktopEl.scrollTo({
          left: Math.min(
            desktopEl.scrollWidth - desktopEl.clientWidth,
            itemRight - desktopEl.clientWidth
          ),
          behavior: 'smooth',
        });
      }
    }

    const el = mobileListRef.current;
    const activeBtn = mobileRightSlotRefs.current[activeSlot];
    if (el && activeBtn && el.scrollHeight > el.clientHeight + 2) {
      const pad = 28;
      const itemTop = activeBtn.offsetTop - pad;
      const itemBottom = activeBtn.offsetTop + activeBtn.offsetHeight + pad;
      const viewTop = el.scrollTop;
      const viewBottom = viewTop + el.clientHeight;
      if (itemTop < viewTop) {
        el.scrollTo({ top: Math.max(0, itemTop), behavior: 'smooth' });
      } else if (itemBottom > viewBottom) {
        el.scrollTo({
          top: Math.min(
            el.scrollHeight - el.clientHeight,
            itemBottom - el.clientHeight
          ),
          behavior: 'smooth',
        });
      }
    }
    updateMobileOverflow();
  }, [
    activeSlot,
    isLevel2Open,
    mobileRightSlotRefs,
    showPerched,
    topSlotRefs,
    updateMobileOverflow,
  ]);

  useEffect(() => {
    if (typeof ResizeObserver === 'undefined') return;
    const desktopEl = desktopListRef.current;
    const mobileEl = mobileListRef.current;
    if (!desktopEl && !mobileEl) return;

    const observer = new ResizeObserver(() => {
      updateMobileOverflow();
      if (!prevShownRef.current) return;
      const rect = measureSlot(activeSlotRef.current);
      if (!rect || rect.w <= 0 || rect.h <= 0) return;
      const firstRect = measureSlot(0);
      const lastRect = measureSlot(perchedItems.length - 1);
      if (
        typeof window !== 'undefined' &&
        window.matchMedia('(min-width: 768px)').matches
      ) {
        if (firstRect) desktopFirstX.set(firstRect.x);
        if (lastRect) desktopLastRight.set(lastRect.x + lastRect.w);
      } else {
        if (firstRect) mobileFirstY.set(firstRect.y);
        if (lastRect) mobileLastBottom.set(lastRect.y + lastRect.h);
      }
      stopGlide();
      desktopParentOffsetX.set(0);
      ribbonX.set(rect.x);
      ribbonY.set(rect.y);
      ribbonW.set(rect.w);
      ribbonH.set(rect.h);
      setHasRibbonRect(true);
    });

    if (desktopEl) observer.observe(desktopEl);
    if (mobileEl) observer.observe(mobileEl);

    let cancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (cancelled || !prevShownRef.current) return;
        const rect = measureSlot(activeSlotRef.current);
        if (!rect || rect.w <= 0 || rect.h <= 0) return;
        stopGlide();
        desktopParentOffsetX.set(0);
        ribbonX.set(rect.x);
        ribbonY.set(rect.y);
        ribbonW.set(rect.w);
        ribbonH.set(rect.h);
        setHasRibbonRect(true);
      });
    }

    return () => {
      cancelled = true;
      observer.disconnect();
      stopGlide();
    };
  }, [
    desktopFirstX,
    desktopLastRight,
    desktopParentOffsetX,
    measureSlot,
    mobileFirstY,
    mobileLastBottom,
    perchedItems.length,
    ribbonH,
    ribbonW,
    ribbonX,
    ribbonY,
    stopGlide,
    updateMobileOverflow,
  ]);

  const handleSlotClick = (slotIdx: number) => {
    if (!showPerched) return;
    const item = perchedItems[slotIdx];
    if (!item) return;
    if (slotIdx === activeSlot) {
      if (item.isLevel1Parent) {
        onLowerTab();
      }
      return;
    }
    if (!isLevel2Open) return;

    const isDesktop =
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 768px)').matches;
    if (
      !isDesktop &&
      mobileOverflowDotsSlotIdx !== null &&
      slotIdx === mobileOverflowDotsSlotIdx
    ) {
      const el = mobileListRef.current;
      if (el) {
        const lastBtn = mobileRightSlotRefs.current[perchedItems.length - 1];
        const contentBottom = lastBtn
          ? lastBtn.offsetTop + lastBtn.offsetHeight
          : el.scrollHeight;
        const remaining = contentBottom - (el.scrollTop + el.clientHeight);
        if (slotIdx === perchedItems.length - 1 || remaining <= 112) {
          el.scrollTo({
            top: el.scrollHeight - el.clientHeight,
            behavior: 'smooth',
          });
        } else {
          el.scrollBy({ top: 96, behavior: 'smooth' });
        }
      }
      return;
    }

    onSelectLevel2(item.isLevel1Parent ? null : item.subId);
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (!showPerched || !isLevel2Open) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = (index + 1) % perchedItems.length;
      const nextItem = perchedItems[nextIndex];
      onSelectLevel2(nextItem.isLevel1Parent ? null : nextItem.subId);
      const isDesktop = window.matchMedia('(min-width: 768px)').matches;
      (isDesktop
        ? topSlotRefs.current[nextIndex]
        : mobileRightSlotRefs.current[nextIndex]
      )?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIndex =
        (index - 1 + perchedItems.length) % perchedItems.length;
      const prevItem = perchedItems[prevIndex];
      onSelectLevel2(prevItem.isLevel1Parent ? null : prevItem.subId);
      const isDesktop = window.matchMedia('(min-width: 768px)').matches;
      (isDesktop
        ? topSlotRefs.current[prevIndex]
        : mobileRightSlotRefs.current[prevIndex]
      )?.focus();
    }
  };

  const needsParentSlide = activeIdx > 0;
  const slideSpan = Math.max(1, activeIdx);
  const getSlotTiming = (idx: number) => ({
    revealDelayS: !isOpeningLevel2
      ? 0
      : needsParentSlide
        ? idx > activeIdx
          ? 0.05 + (idx - activeIdx) * 0.028
          : 0.06 + ((activeIdx - idx) / slideSpan) * (0.14 + activeIdx * 0.03)
        : idx * 0.025,
    exitDelayS: needsParentSlide
      ? Math.max(0, (idx - 1) * 0.03)
      : Math.max(0, (perchedItems.length - 1 - idx) * 0.015),
  });

  return (
    <>
      {/* Desktop Top Perched Bar (>= 768px) */}
      <div
        aria-label={
          isId
            ? 'Tab Binder Aktif dan Kategori Level 2 di Atas'
            : 'Active Binder Tab and Subcategories'
        }
        aria-hidden={!showPerched && !isLevel2Visible}
        className="pointer-events-none absolute inset-x-0 top-0 z-30 hidden w-full select-none md:block"
      >
        <div className="relative z-10 mx-auto w-full px-4">
          <div
            ref={desktopListRef}
            onWheel={(e) => {
              const el = desktopListRef.current;
              if (!el || el.scrollWidth <= el.clientWidth + 2) return;
              const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
              if (delta !== 0) {
                e.stopPropagation();
                el.scrollLeft += delta;
              }
            }}
            className="no-scrollbar relative flex items-start [justify-content:safe_center] gap-[clamp(18px,calc((100vw_-_660px)/6),100px)] overflow-x-auto px-9 pb-4"
          >
            {/* Single continuous gliding white inverted tab */}
            {showPerched && hasRibbonRect && (
              <motion.div
                aria-hidden="true"
                style={{
                  x: ribbonX,
                  y: ribbonY,
                  width: ribbonW,
                  height: ribbonH,
                  willChange: 'transform',
                }}
                className="pointer-events-none absolute top-0 left-0 z-20 rounded-b-[8px] bg-[#FAF8F4] drop-shadow-[0_4px_12px_rgba(9,9,11,0.10)] dark:bg-zinc-950 dark:drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
              >
                <motion.div
                  style={{ opacity: desktopLeftConcaveOpacity }}
                  className="pointer-events-none absolute top-0 -left-[16px] h-[17px] w-[18px]"
                >
                  <TopConcaveLeft className="h-full w-full text-[#FAF8F4] dark:text-zinc-950" />
                </motion.div>
                <motion.div
                  style={{ opacity: desktopRightConcaveOpacity }}
                  className="pointer-events-none absolute top-0 -right-[16px] h-[17px] w-[18px]"
                >
                  <TopConcaveRight className="h-full w-full text-[#FAF8F4] dark:text-zinc-950" />
                </motion.div>
              </motion.div>
            )}

            {perchedItems.map((item, idx) => {
              const isSelectedSlot = idx === activeSlot;
              const isSlotInteractive =
                showPerched && (isSelectedSlot || isLevel2Open);
              const { revealDelayS, exitDelayS } = getSlotTiming(idx);

              return (
                <button
                  key={`${activeTab ?? 'none'}-${idx}`}
                  ref={(el) => {
                    topSlotRefs.current[idx] = el;
                  }}
                  type="button"
                  tabIndex={showPerched && isSelectedSlot ? 0 : -1}
                  aria-hidden={!isSelectedSlot && !isLevel2Visible}
                  onClick={() => handleSlotClick(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  aria-label={
                    isSelectedSlot
                      ? item.isLevel1Parent
                        ? isId
                          ? `Turunkan tab ${item.label} kembali ke bawah`
                          : `Return ${item.label} tab to dock`
                        : isId
                          ? `Kategori level 2 aktif ${item.label}`
                          : `Active subcategory ${item.label}`
                      : item.isLevel1Parent
                        ? isId
                          ? `Kembali ke warna utama ${item.label}`
                          : `Back to ${item.label}`
                        : isId
                          ? `Kategori level 2 ${item.label}`
                          : `Subcategory ${item.label}`
                  }
                  aria-pressed={isSelectedSlot}
                  className={`group relative flex h-[52px] w-fit shrink-0 items-center justify-center bg-transparent px-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset ${
                    isSelectedSlot ? 'z-30' : 'z-10'
                  } ${
                    isSlotInteractive
                      ? isSelectedSlot && !item.isLevel1Parent
                        ? 'pointer-events-auto cursor-default'
                        : 'pointer-events-auto cursor-pointer'
                      : 'pointer-events-none cursor-default'
                  } ${
                    isSelectedSlot
                      ? 'focus-visible:ring-zinc-950 dark:focus-visible:ring-white'
                      : isLightPage
                        ? 'focus-visible:ring-zinc-950'
                        : 'focus-visible:ring-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="invisible text-[14px] leading-none font-semibold tracking-[-0.01em] whitespace-nowrap md:text-[16px]"
                  >
                    {item.label}
                  </span>
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <AnimatePresence initial={false}>
                      {(isSelectedSlot || isLevel2Visible) && (
                        <motion.span
                          key={`slot-${item.id}`}
                          ref={(el) => {
                            if (isSelectedSlot) {
                              desktopContentRefs.current[idx] = el;
                            } else {
                              desktopInactiveContentRefs.current[idx] = el;
                            }
                          }}
                          initial={
                            !isSelectedSlot && isOpeningLevel2
                              ? needsParentSlide
                                ? { opacity: 0, x: 10 }
                                : { opacity: 0, y: -5 }
                              : false
                          }
                          animate={{ opacity: 1, x: 0, y: 0 }}
                          exit={{
                            opacity: 0,
                            x: needsParentSlide ? 10 : 0,
                            y: needsParentSlide ? 0 : -5,
                            transition: {
                              duration: 0.14,
                              delay: exitDelayS,
                              ease: [0.4, 0, 1, 1],
                            },
                          }}
                          transition={{
                            duration: 0.24,
                            delay: !isSelectedSlot ? revealDelayS : 0,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          onClick={
                            showPerched && isSelectedSlot && item.isLevel1Parent
                              ? (e) => {
                                  e.stopPropagation();
                                  onLowerTab();
                                }
                              : undefined
                          }
                          className={`relative inline-flex items-center justify-center text-[14px] leading-none tracking-[-0.01em] whitespace-nowrap md:text-[16px] ${
                            showPerched && isSelectedSlot && item.isLevel1Parent
                              ? 'pointer-events-auto cursor-pointer'
                              : ''
                          }`}
                        >
                          <motion.span
                            style={{
                              x:
                                isSelectedSlot && item.isLevel1Parent
                                  ? desktopParentOffsetX
                                  : 0,
                              willChange:
                                isSelectedSlot && item.isLevel1Parent
                                  ? 'transform'
                                  : undefined,
                            }}
                            className={`relative inline-flex items-center justify-center ${
                              isSelectedSlot
                                ? `font-semibold text-zinc-950 dark:text-white ${
                                    showPerched
                                      ? 'opacity-100 transition-[color,opacity] duration-200'
                                      : 'opacity-0 transition-none'
                                  }`
                                : `font-normal transition-[color,opacity] duration-200 ${
                                    isPhotoBackdrop
                                      ? 'text-zinc-950/75 [text-shadow:0_1px_2px_rgba(255,255,255,0.65)] group-hover:text-zinc-950'
                                      : isLightPage
                                        ? 'text-zinc-950 opacity-50 group-hover:opacity-100'
                                        : 'text-white opacity-50 group-hover:opacity-100'
                                  }`
                            }`}
                          >
                            <span
                              className={`relative inline-flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                                isSelectedSlot && item.isLevel1Parent
                                  ? 'translate-x-[15px] after:absolute after:-inset-y-4 after:-right-[2px] after:-left-[48px] after:content-[""]'
                                  : 'translate-x-0'
                              }`}
                            >
                              {item.isLevel1Parent && (
                                <BinderLeftArrow
                                  direction="down"
                                  className={`pointer-events-none absolute top-1/2 right-full mt-[0.5px] mr-[18px] -translate-y-1/2 text-zinc-950/90 transition-opacity duration-200 dark:text-white/90 ${
                                    isSelectedSlot ? 'opacity-100' : 'opacity-0'
                                  }`}
                                  strokeWidth={1.6}
                                />
                              )}
                              <span>{item.label}</span>
                            </span>
                          </motion.span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Right Perched Bar (< 768px) */}
      <div
        aria-label="Tab Binder Aktif dan Kategori Level 2 di Kanan"
        aria-hidden={!showPerched && !isLevel2Visible}
        className="pointer-events-none absolute inset-y-0 right-0 z-30 h-full select-none md:hidden"
      >
        <div
          ref={mobileListRef}
          onScroll={updateMobileOverflow}
          onTouchStart={(e) => {
            if (hasMobileOverflow) e.stopPropagation();
          }}
          onTouchMove={(e) => {
            if (hasMobileOverflow) e.stopPropagation();
          }}
          onTouchEnd={(e) => {
            if (hasMobileOverflow) e.stopPropagation();
          }}
          onWheel={(e) => {
            if (hasMobileOverflow) e.stopPropagation();
          }}
          style={{ '--tab-count': perchedItems.length } as React.CSSProperties}
          className="no-scrollbar relative z-10 flex h-full flex-col items-end [justify-content:safe_center] gap-[clamp(34px,calc((100dvh_-_420px)/6),46px)] overflow-y-auto overscroll-contain py-7 pl-4"
        >
          {/* Single continuous gliding white inverted tab */}
          {showPerched && hasRibbonRect && (
            <motion.div
              aria-hidden="true"
              style={{
                x: ribbonX,
                y: ribbonY,
                width: ribbonW,
                height: ribbonH,
                willChange: 'transform',
              }}
              className="pointer-events-none absolute top-0 left-0 z-20 rounded-l-[8px] bg-[#FAF8F4] drop-shadow-[-4px_0_12px_rgba(9,9,11,0.10)] dark:bg-zinc-950 dark:drop-shadow-[-4px_0_14px_rgba(0,0,0,0.45)]"
            >
              <motion.div
                style={{ opacity: mobileTopConcaveOpacity }}
                className="pointer-events-none absolute -top-[16px] right-0 h-[18px] w-[17px]"
              >
                <RightConcaveTop className="h-full w-full text-[#FAF8F4] dark:text-zinc-950" />
              </motion.div>
              <motion.div
                style={{ opacity: mobileBottomConcaveOpacity }}
                className="pointer-events-none absolute right-0 -bottom-[16px] h-[18px] w-[17px]"
              >
                <RightConcaveBottom className="h-full w-full text-[#FAF8F4] dark:text-zinc-950" />
              </motion.div>
            </motion.div>
          )}

          {perchedItems.map((item, idx) => {
            const isSelectedSlot = idx === activeSlot;
            const isOverflowDotsSlot =
              showPerched &&
              isLevel2Open &&
              !isSelectedSlot &&
              mobileOverflowDotsSlotIdx === idx;
            const isSlotInteractive =
              showPerched && (isSelectedSlot || isLevel2Open);
            const { revealDelayS, exitDelayS } = getSlotTiming(idx);

            return (
              <button
                key={`${activeTab ?? 'none'}-${idx}`}
                ref={(el) => {
                  mobileRightSlotRefs.current[idx] = el;
                }}
                type="button"
                tabIndex={showPerched && isSelectedSlot ? 0 : -1}
                aria-hidden={!isSelectedSlot && !isLevel2Visible}
                onClick={() => handleSlotClick(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                aria-label={
                  isSelectedSlot
                    ? item.isLevel1Parent
                      ? isId
                        ? `Kembalikan tab ${item.label} ke kiri`
                        : `Return ${item.label} tab to dock`
                      : isId
                        ? `Kategori level 2 aktif ${item.label}`
                        : `Active subcategory ${item.label}`
                    : isOverflowDotsSlot
                      ? isId
                        ? 'Gulir kategori level 2 ke bawah'
                        : 'Scroll subcategories down'
                      : item.isLevel1Parent
                        ? isId
                          ? `Kembali ke warna utama ${item.label}`
                          : `Back to ${item.label}`
                        : isId
                          ? `Kategori level 2 ${item.label}`
                          : `Subcategory ${item.label}`
                }
                aria-pressed={isSelectedSlot}
                className={`group relative flex h-fit w-[36px] shrink-0 items-center justify-center bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-inset ${
                  isSelectedSlot ? 'z-30' : 'z-10'
                } ${
                  isSlotInteractive
                    ? isSelectedSlot && !item.isLevel1Parent
                      ? 'pointer-events-auto cursor-default touch-pan-y'
                      : 'pointer-events-auto cursor-pointer touch-pan-y'
                    : 'pointer-events-none cursor-default'
                } ${
                  isSelectedSlot
                    ? 'focus-visible:ring-zinc-950 dark:focus-visible:ring-white'
                    : isLightPage
                      ? 'focus-visible:ring-zinc-950'
                      : 'focus-visible:ring-white'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="invisible [writing-mode:vertical-rl] text-[14px] leading-none font-semibold tracking-[-0.01em] whitespace-nowrap"
                >
                  {item.label}
                </span>
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <AnimatePresence initial={false}>
                    {(isSelectedSlot || isLevel2Visible) && (
                      <motion.span
                        key={`mobile-slot-${item.id}`}
                        ref={(el) => {
                          if (isSelectedSlot) {
                            mobileContentRefs.current[idx] = el;
                          }
                        }}
                        initial={
                          !isSelectedSlot && isOpeningLevel2
                            ? needsParentSlide
                              ? { opacity: 0, y: 10 }
                              : { opacity: 0, x: 5 }
                            : false
                        }
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        exit={{
                          opacity: 0,
                          x: needsParentSlide ? 0 : 5,
                          y: needsParentSlide ? 10 : 0,
                          transition: {
                            duration: 0.14,
                            delay: exitDelayS,
                            ease: [0.4, 0, 1, 1],
                          },
                        }}
                        transition={{
                          duration: 0.24,
                          delay: !isSelectedSlot ? revealDelayS : 0,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        onClick={
                          showPerched && isSelectedSlot && item.isLevel1Parent
                            ? (e) => {
                                e.stopPropagation();
                                onLowerTab();
                              }
                            : undefined
                        }
                        className={`inline-flex items-center justify-center ${
                          showPerched && isSelectedSlot && item.isLevel1Parent
                            ? 'pointer-events-auto cursor-pointer'
                            : ''
                        }`}
                      >
                        <span
                          className={`relative inline-flex items-center justify-center -rotate-90 text-[14px] leading-none tracking-[-0.01em] whitespace-nowrap ${
                            isSelectedSlot
                              ? `font-semibold text-zinc-950 dark:text-white ${
                                  item.isLevel1Parent
                                    ? 'translate-y-[10px] after:absolute after:-inset-x-3 after:-inset-y-3 after:content-[""]'
                                    : ''
                                } ${
                                  showPerched
                                    ? 'opacity-100 transition-[color,opacity,transform] duration-200'
                                    : 'opacity-0 transition-none'
                                }`
                              : `font-normal transition-[color,opacity,transform] duration-200 ${
                                  isOverflowDotsSlot
                                    ? isPhotoBackdrop
                                      ? 'text-zinc-950/90 [text-shadow:0_1px_2px_rgba(255,255,255,0.65)] group-hover:text-zinc-950'
                                      : isLightPage
                                        ? 'text-zinc-950 opacity-85 group-hover:opacity-100'
                                        : 'text-white opacity-85 group-hover:opacity-100'
                                    : isPhotoBackdrop
                                      ? 'text-zinc-950/75 [text-shadow:0_1px_2px_rgba(255,255,255,0.65)] group-hover:text-zinc-950'
                                      : isLightPage
                                        ? 'text-zinc-950 opacity-50 group-hover:opacity-100'
                                        : 'text-white opacity-50 group-hover:opacity-100'
                                }`
                          }`}
                        >
                          {isOverflowDotsSlot ? (
                            <span
                              aria-hidden="true"
                              className="inline-flex items-center justify-center gap-[4px]"
                            >
                              <span className="h-[3.5px] w-[3.5px] rounded-full bg-current" />
                              <span className="h-[3.5px] w-[3.5px] rounded-full bg-current" />
                              <span className="h-[3.5px] w-[3.5px] rounded-full bg-current" />
                            </span>
                          ) : (
                            <>
                              <span>{item.label}</span>
                              {item.isLevel1Parent && (
                                <BinderLeftArrow
                                  className={`pointer-events-none absolute top-1/2 left-full ml-[8px] -translate-y-1/2 rotate-90 text-zinc-950/90 transition-opacity duration-200 dark:text-white/90 ${
                                    showPerched && isSelectedSlot
                                      ? 'opacity-100'
                                      : 'opacity-0'
                                  }`}
                                  strokeWidth={1.6}
                                />
                              )}
                            </>
                          )}
                        </span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}

interface FlyingBinderTabProps {
  flight: FlightState;
  progress: MotionValue<number>;
  sheetProgress?: MotionValue<number>;
}

const SLIDE_EASE_FN = cubicBezier(0.38, 0.02, 0.2, 1);
const DOCK_FLIP_EASE_FN = cubicBezier(0, 0, 0.58, 1);

function smoothstep(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped * clamped * (3 - 2 * clamped);
}

export function FlyingBinderTab({
  flight,
  progress,
  sheetProgress,
}: FlyingBinderTabProps) {
  const {
    axis,
    direction,
    from,
    to,
    slideTo,
    slideStartFraction,
    dockFlipFraction = 0,
    label,
    backLabel,
    color,
    isLightColor,
    isFirst,
    isLast,
    stageSize,
    tabSize,
  } = flight;

  const isHorizontal = axis === 'horizontal';
  const isCollapse = direction === 'collapse';
  const resolvedBackLabel = backLabel ?? label;
  const effectiveVerticalProgress = sheetProgress ?? progress;

  const fromCenterX = from.left + from.width / 2;
  const toCenterX = to.left + to.width / 2;
  const slideCenterX = slideTo ? slideTo.left + slideTo.width / 2 : toCenterX;

  const fromCenterY = from.top + from.height / 2;
  const toCenterY = to.top + to.height / 2;
  const slideCenterY = slideTo ? slideTo.top + slideTo.height / 2 : toCenterY;

  const initialScaleX = to.width > 0 ? from.width / to.width : 1;
  const initialInvScaleX = from.width > 0 ? to.width / from.width : 1;
  const initialScaleY = to.height > 0 ? from.height / to.height : 1;
  const initialInvScaleY = from.height > 0 ? to.height / from.height : 1;

  const slideFraction = useTransform(progress, (t) => {
    if (!slideTo) return 0;
    const start = slideStartFraction ?? 0.5;
    const span = Math.max(0.001, 1 - start);
    if (isCollapse) {
      const elapsed = 1 - t;
      const s = Math.max(0, Math.min(1, elapsed / span));
      return 1 - SLIDE_EASE_FN(s);
    }
    const s = Math.max(0, Math.min(1, (t - start) / span));
    return SLIDE_EASE_FN(s);
  });

  // Vertical flight (desktop: bottom <-> top, hinged at bottom edge y = sheetTop)
  const verticalX = useTransform(
    [effectiveVerticalProgress, slideFraction],
    ([p, s]: number[]) => {
      const baseCenterX = fromCenterX + (toCenterX - fromCenterX) * p;
      const targetCenterX = slideTo
        ? baseCenterX + (slideCenterX - toCenterX) * s
        : baseCenterX;
      return targetCenterX - to.width / 2;
    }
  );
  const verticalY = useTransform(effectiveVerticalProgress, (p) => {
    const remaining = computeSheetOffset(p, stageSize, tabSize);
    return to.top + remaining - to.height;
  });
  const verticalRotateX = useTransform(effectiveVerticalProgress, (p) => {
    const flipFraction = smoothstep(
      (p - FLIP_START_PROGRESS) / (FLIP_END_PROGRESS - FLIP_START_PROGRESS)
    );
    return -flipFraction * 180;
  });

  const backLeftConcaveOpacity = useTransform(slideFraction, (s) => {
    if (!slideTo) return isFirst ? 0 : 1;
    return Math.max(0, Math.min(1, (1 - s) / 0.16));
  });
  const backRightConcaveOpacity = useTransform(slideFraction, (s) => {
    if (!slideTo) return isLast ? 0 : 1;
    if (!isLast) return 1;
    return Math.max(0, Math.min(1, s / 0.16));
  });

  // Horizontal flight (mobile: left <-> right, hinged at left edge x = sheetRight)
  const horizontalX = useTransform(effectiveVerticalProgress, (p) => {
    const remaining = computeSheetOffset(p, stageSize, tabSize);
    return to.left + to.width - remaining;
  });
  const horizontalY = useTransform(
    [effectiveVerticalProgress, slideFraction],
    ([p, s]: number[]) => {
      const baseCenterY = fromCenterY + (toCenterY - fromCenterY) * p;
      const targetCenterY = slideTo
        ? baseCenterY + (slideCenterY - toCenterY) * s
        : baseCenterY;
      return targetCenterY - to.height / 2;
    }
  );
  const horizontalRotateY = useTransform(effectiveVerticalProgress, (p) => {
    const flipFraction = smoothstep(
      (p - FLIP_START_PROGRESS) / (FLIP_END_PROGRESS - FLIP_START_PROGRESS)
    );
    return -flipFraction * 180;
  });

  const hasDockFlip = isCollapse && dockFlipFraction > 0;
  const stage1Visibility = useTransform(progress, (t) =>
    !hasDockFlip || t >= dockFlipFraction ? 'visible' : 'hidden'
  );
  const stage2Visibility = useTransform(progress, (t) =>
    hasDockFlip && t < dockFlipFraction ? 'visible' : 'hidden'
  );
  const dockFlipAngle = useTransform(progress, (t) => {
    if (!hasDockFlip || t >= dockFlipFraction) return 0;
    const dockU = Math.max(
      0,
      Math.min(1, (dockFlipFraction - t) / dockFlipFraction)
    );
    return DOCK_FLIP_EASE_FN(dockU) * 90;
  });

  const scaleX = useTransform(
    effectiveVerticalProgress,
    [0, 1],
    [isHorizontal ? 1 : initialScaleX, 1]
  );
  const invScaleX = useTransform(
    effectiveVerticalProgress,
    [0, 1],
    [isHorizontal ? 1 : initialInvScaleX, 1]
  );
  const scaleY = useTransform(
    effectiveVerticalProgress,
    [0, 1],
    [isHorizontal ? initialScaleY : 1, 1]
  );
  const invScaleY = useTransform(
    effectiveVerticalProgress,
    [0, 1],
    [isHorizontal ? initialInvScaleY : 1, 1]
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    >
      <motion.div
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: to.width,
          height: to.height,
          x: isHorizontal ? horizontalX : verticalX,
          y: isHorizontal ? horizontalY : verticalY,
          scaleX,
          scaleY,
          visibility: hasDockFlip ? stage1Visibility : 'visible',
          transformPerspective: 1000,
          rotateX: isHorizontal ? 0 : verticalRotateX,
          rotateY: isHorizontal ? horizontalRotateY : 0,
          transformStyle: 'preserve-3d',
          transformOrigin: isHorizontal ? '0% 50%' : '50% 100%',
          willChange: 'transform',
        }}
      >
        {isHorizontal ? (
          <>
            {/* Mobile Front Face: Colored ribbon physically fused to the right leading edge of the sweeping sheet */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                backgroundColor: color,
              }}
              className="absolute inset-y-0 right-0 -left-[2px] flex items-center justify-center rounded-r-[8px]"
            >
              {!isFirst && (
                <LeftConcaveTop
                  style={{ color }}
                  className="pointer-events-none absolute -top-[16px] left-[1px] h-[18px] w-[17px]"
                />
              )}
              {!isLast && (
                <LeftConcaveBottom
                  style={{ color }}
                  className="pointer-events-none absolute -bottom-[16px] left-[1px] h-[18px] w-[17px]"
                />
              )}
              <motion.span
                style={{ scaleY: invScaleY }}
                className={`inline-flex items-center justify-center gap-3 -rotate-90 text-[14px] leading-none font-semibold tracking-[-0.01em] whitespace-nowrap ${
                  isLightColor ? 'text-zinc-950' : 'text-white'
                }`}
              >
                <span>{label}</span>
                <BinderSharpArrow
                  className={`rotate-180 ${
                    isLightColor ? 'text-zinc-950/90' : 'text-white/95'
                  }`}
                />
              </motion.span>
            </div>

            {/* Mobile Back Face: Flips 180deg on Y into an inverted white tab perched directly on the right edge */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
              className="absolute inset-y-0 -right-[1px] left-0 flex items-center justify-center rounded-l-[8px] bg-[#FAF8F4] drop-shadow-[-4px_0_12px_rgba(9,9,11,0.10)] dark:bg-zinc-950 dark:drop-shadow-[-4px_0_14px_rgba(0,0,0,0.45)]"
            >
              {(!isFirst || Boolean(slideTo)) && (
                <motion.div
                  style={{ opacity: backLeftConcaveOpacity }}
                  className="pointer-events-none absolute -top-[16px] right-0 h-[18px] w-[17px]"
                >
                  <RightConcaveTop className="h-full w-full text-[#FAF8F4] dark:text-zinc-950" />
                </motion.div>
              )}
              {(!isLast || Boolean(slideTo)) && (
                <motion.div
                  style={{ opacity: backRightConcaveOpacity }}
                  className="pointer-events-none absolute right-0 -bottom-[16px] h-[18px] w-[17px]"
                >
                  <RightConcaveBottom className="h-full w-full text-[#FAF8F4] dark:text-zinc-950" />
                </motion.div>
              )}
              <motion.span
                style={{ scaleY: invScaleY }}
                className="inline-flex items-center justify-center gap-3 -rotate-90 text-[14px] leading-none font-semibold tracking-[-0.01em] whitespace-nowrap text-zinc-950 dark:text-white"
              >
                <span>{resolvedBackLabel}</span>
                {!flight.isBackLevel2 && (
                  <BinderLeftArrow
                    className="rotate-90 text-zinc-950/90 dark:text-white/90"
                    strokeWidth={1.6}
                  />
                )}
              </motion.span>
            </div>
          </>
        ) : (
          <>
            {/* Desktop Front Face: Colored binder tab physically fused to the rising/descending sheet edge */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                backgroundColor: color,
              }}
              className="absolute inset-x-0 top-0 -bottom-[2px] flex items-center justify-center rounded-t-[8px]"
            >
              {!isFirst && (
                <BottomConcaveLeft
                  style={{ color }}
                  className="pointer-events-none absolute bottom-[1px] -left-[16px] h-[17px] w-[18px]"
                />
              )}
              {!isLast && (
                <BottomConcaveRight
                  style={{ color }}
                  className="pointer-events-none absolute -right-[16px] bottom-[1px] h-[17px] w-[18px]"
                />
              )}
              <motion.span
                style={{ scaleX: invScaleX }}
                className={`inline-flex items-center justify-center gap-[18px] text-[16px] leading-none font-semibold tracking-[-0.01em] whitespace-nowrap ${
                  isLightColor ? 'text-zinc-950' : 'text-white'
                }`}
              >
                <BinderSharpArrow
                  className={`translate-y-[0.5px] ${
                    isLightColor ? 'text-zinc-950/90' : 'text-white/95'
                  }`}
                />
                <span>{label}</span>
              </motion.span>
            </div>

            {/* Desktop Back Face: Flips 180deg at the top edge into an inverted white perched tab */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateX(180deg)',
              }}
              className="absolute inset-x-0 -top-[1px] bottom-0 flex items-center justify-center rounded-b-[8px] bg-[#FAF8F4] drop-shadow-[0_4px_12px_rgba(9,9,11,0.10)] dark:bg-zinc-950 dark:drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
            >
              {(!isFirst || Boolean(slideTo)) && (
                <motion.div
                  style={{ opacity: backLeftConcaveOpacity }}
                  className="pointer-events-none absolute top-0 -left-[16px] h-[17px] w-[18px]"
                >
                  <TopConcaveLeft className="h-full w-full text-[#FAF8F4] dark:text-zinc-950" />
                </motion.div>
              )}
              {(!isLast || Boolean(slideTo)) && (
                <motion.div
                  style={{ opacity: backRightConcaveOpacity }}
                  className="pointer-events-none absolute top-0 -right-[16px] h-[17px] w-[18px]"
                >
                  <TopConcaveRight className="h-full w-full text-[#FAF8F4] dark:text-zinc-950" />
                </motion.div>
              )}
              <motion.span
                style={{ scaleX: invScaleX }}
                className="inline-flex items-center justify-center gap-[18px] px-[18px] text-[16px] leading-none font-semibold tracking-[-0.01em] whitespace-nowrap text-zinc-950 dark:text-white"
              >
                {!flight.isBackLevel2 && (
                  <BinderLeftArrow
                    direction="down"
                    className="translate-y-[0.5px] text-zinc-950/90 dark:text-white/90"
                    strokeWidth={1.6}
                  />
                )}
                <span>{resolvedBackLabel}</span>
              </motion.span>
            </div>
          </>
        )}
      </motion.div>

      {hasDockFlip && (
        <div
          style={{
            position: 'fixed',
            left: from.left,
            top: from.top,
            width: from.width,
            height: from.height,
            perspective: '1000px',
          }}
        >
          <motion.div
            style={{
              visibility: stage2Visibility,
              rotateX: isHorizontal ? 0 : dockFlipAngle,
              rotateY: isHorizontal ? dockFlipAngle : 0,
              transformOrigin: isHorizontal ? '0% 50%' : '50% 100%',
              backfaceVisibility: 'hidden',
              backgroundColor: color,
              willChange: 'transform',
            }}
            className={`relative flex h-full w-full items-center justify-center ${
              isHorizontal ? 'rounded-r-[8px]' : 'rounded-t-[8px]'
            }`}
          >
            {isHorizontal ? (
              <>
                {!isFirst && (
                  <LeftConcaveTop
                    style={{ color }}
                    className="pointer-events-none absolute -top-[16px] left-0 h-[18px] w-[17px]"
                  />
                )}
                {!isLast && (
                  <LeftConcaveBottom
                    style={{ color }}
                    className="pointer-events-none absolute -bottom-[16px] left-0 h-[18px] w-[17px]"
                  />
                )}
                <span
                  className={`inline-flex items-center justify-center gap-3 -rotate-90 text-[14px] leading-none font-semibold tracking-[-0.01em] whitespace-nowrap ${
                    isLightColor ? 'text-zinc-950' : 'text-white'
                  }`}
                >
                  <span>{label}</span>
                  <BinderSharpArrow
                    className={`rotate-180 ${
                      isLightColor ? 'text-zinc-950/90' : 'text-white/95'
                    }`}
                  />
                </span>
              </>
            ) : (
              <>
                {!isFirst && (
                  <BottomConcaveLeft
                    style={{ color }}
                    className="pointer-events-none absolute bottom-0 -left-[16px] h-[17px] w-[18px]"
                  />
                )}
                {!isLast && (
                  <BottomConcaveRight
                    style={{ color }}
                    className="pointer-events-none absolute -right-[16px] bottom-0 h-[17px] w-[18px]"
                  />
                )}
                <span
                  className={`inline-flex items-center justify-center gap-[18px] text-[16px] leading-none font-semibold tracking-[-0.01em] whitespace-nowrap ${
                    isLightColor ? 'text-zinc-950' : 'text-white'
                  }`}
                >
                  <BinderSharpArrow
                    className={`translate-y-[0.5px] ${
                      isLightColor ? 'text-zinc-950/90' : 'text-white/95'
                    }`}
                  />
                  <span>{label}</span>
                </span>
              </>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}
