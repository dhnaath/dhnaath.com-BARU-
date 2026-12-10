import { useCallback, useRef } from 'react';
import type React from 'react';
import type { BinderTabId } from '../data/studioData';

const WHEEL_PAGE_COOLDOWN_MS = 260;
const WHEEL_ACCUM_THRESHOLD = 30;
const WHEEL_IDLE_RESET_MS = 160;
const TOUCH_SWIPE_THRESHOLD_PX = 36;
const TOUCH_DRAG_STEP_PX = 52;

type MutableRef<T> = { current: T };
type Direction = 1 | -1;

interface UseBinderInputOptions {
  isAnimatingRef: MutableRef<boolean>;
  isPerchedTopRef: MutableRef<boolean>;
  activeTabRef: MutableRef<BinderTabId | null>;
  folioScrollRef: MutableRef<HTMLDivElement | null>;
  stepPage: (direction: Direction) => void;
  stepPerchedSlot: (direction: Direction) => void;
  executeSelectTab: (tabId: BinderTabId) => void;
  executeCollapseToBottom: () => void;
}

export function useBinderInput({
  isAnimatingRef,
  isPerchedTopRef,
  activeTabRef,
  folioScrollRef,
  stepPage,
  stepPerchedSlot,
  executeSelectTab,
  executeCollapseToBottom,
}: UseBinderInputOptions) {
  const wheelLockUntilRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const wheelLastTimeRef = useRef(0);
  const wheelAxisRef = useRef<'x' | 'y' | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const didSwipeDuringTouchRef = useRef(false);

  const resetWheelCooldown = useCallback(() => {
    wheelAccumRef.current = 0;
    wheelLockUntilRef.current = Date.now() + WHEEL_PAGE_COOLDOWN_MS;
  }, []);

  const handleWheel = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      if (isAnimatingRef.current) {
        wheelAccumRef.current = 0;
        return;
      }

      const now = Date.now();
      if (now < wheelLockUntilRef.current) {
        wheelAccumRef.current = 0;
        return;
      }

      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      if (absX === 0 && absY === 0) return;

      const axis: 'x' | 'y' = absX > absY ? 'x' : 'y';
      const primaryDelta = axis === 'x' ? e.deltaX : e.deltaY;

      if (
        now - wheelLastTimeRef.current > WHEEL_IDLE_RESET_MS ||
        wheelAxisRef.current !== axis ||
        (wheelAccumRef.current !== 0 &&
          Math.sign(primaryDelta) !== Math.sign(wheelAccumRef.current))
      ) {
        wheelAccumRef.current = 0;
      }

      wheelAxisRef.current = axis;
      wheelLastTimeRef.current = now;
      wheelAccumRef.current += primaryDelta;

      if (Math.abs(wheelAccumRef.current) < WHEEL_ACCUM_THRESHOLD) return;

      const direction: Direction = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      wheelLockUntilRef.current = now + WHEEL_PAGE_COOLDOWN_MS;

      const isDesktop =
        typeof window !== 'undefined' &&
        window.matchMedia('(min-width: 768px)').matches;

      if (isDesktop) {
        if (axis === 'y') {
          const folioEl = folioScrollRef.current;
          if (isPerchedTopRef.current && folioEl) {
            const canScrollDown =
              folioEl.scrollTop + folioEl.clientHeight <
              folioEl.scrollHeight - 2;
            const canScrollUp = folioEl.scrollTop > 2;
            if (
              (direction > 0 && canScrollDown) ||
              (direction < 0 && canScrollUp)
            ) {
              return;
            }
          }
          if (direction > 0 && !isPerchedTopRef.current) {
            if (activeTabRef.current) {
              executeSelectTab(activeTabRef.current);
            }
          } else if (direction < 0 && isPerchedTopRef.current) {
            executeCollapseToBottom();
          }
          return;
        }

        if (isPerchedTopRef.current) {
          stepPerchedSlot(direction);
        } else {
          stepPage(direction);
        }
        return;
      }

      if (isPerchedTopRef.current) {
        stepPerchedSlot(direction);
      } else {
        stepPage(direction);
      }
    },
    [
      executeCollapseToBottom,
      executeSelectTab,
      folioScrollRef,
      activeTabRef,
      isAnimatingRef,
      isPerchedTopRef,
      stepPage,
      stepPerchedSlot,
    ]
  );

  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    didSwipeDuringTouchRef.current = false;
    if (isAnimatingRef.current) return;
    if (e.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const target = e.target as HTMLElement | null;
    const scrollableParent = target?.closest<HTMLElement>(
      '[data-scrollable-home="true"], [data-scrollable-folio="true"]'
    );
    if (
      scrollableParent &&
      scrollableParent.scrollHeight > scrollableParent.clientHeight + 4
    ) {
      touchStartRef.current = null;
      return;
    }
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }, [isAnimatingRef]);

  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    if (!start || isAnimatingRef.current || e.touches.length !== 1) return;

    const touch = e.touches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (
      Math.abs(dy) >= TOUCH_DRAG_STEP_PX &&
      Math.abs(dy) > Math.abs(dx) * 1.15
    ) {
      didSwipeDuringTouchRef.current = true;
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
      const direction: Direction = dy < 0 ? 1 : -1;
      if (isPerchedTopRef.current) stepPerchedSlot(direction);
      else stepPage(direction);
    }
  }, [isAnimatingRef, isPerchedTopRef, stepPage, stepPerchedSlot]);

  const handleTouchEnd = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const alreadySwiped = didSwipeDuringTouchRef.current;
    touchStartRef.current = null;
    didSwipeDuringTouchRef.current = false;
    if (alreadySwiped || !start || isAnimatingRef.current) return;

    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (
      Math.abs(dy) >= TOUCH_SWIPE_THRESHOLD_PX &&
      Math.abs(dy) > Math.abs(dx) * 1.15
    ) {
      const direction: Direction = dy < 0 ? 1 : -1;
      if (isPerchedTopRef.current) stepPerchedSlot(direction);
      else stepPage(direction);
    }
  }, [isAnimatingRef, isPerchedTopRef, stepPage, stepPerchedSlot]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    if (isAnimatingRef.current) return;
    if (e.key === 'PageDown') {
      e.preventDefault();
      if (isPerchedTopRef.current) stepPerchedSlot(1);
      else stepPage(1);
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      if (isPerchedTopRef.current) stepPerchedSlot(-1);
      else stepPage(-1);
    }
  }, [isAnimatingRef, isPerchedTopRef, stepPage, stepPerchedSlot]);

  return {
    handleWheel,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    handleKeyDown,
    resetWheelCooldown,
  };
}
