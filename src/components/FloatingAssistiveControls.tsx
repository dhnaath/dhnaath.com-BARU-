import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
} from 'motion/react';
import type { AppLanguage } from '../data/studioData';

type ThemeMode = 'light' | 'dark';
type DockSide = 'left' | 'right';

interface FloatingAssistiveControlsProps {
  language: AppLanguage;
  theme: ThemeMode;
  isLightPage: boolean;
  isPerchedTop: boolean;
  onChangeLanguage: (lang: AppLanguage) => void;
  onChangeTheme: (theme: ThemeMode) => void;
}

const ORB_SIZE = 48;
const SNAP_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 32,
  mass: 0.85,
};

function getViewportSize() {
  if (typeof window === 'undefined') {
    return { width: 1280, height: 800, isDesktop: true };
  }
  return {
    width: window.innerWidth,
    height: window.innerHeight,
    isDesktop: window.matchMedia('(min-width: 768px)').matches,
  };
}

function getEdgeBounds(
  side: DockSide,
  viewportW: number,
  viewportH: number,
  isDesktop: boolean,
  isPerchedTop: boolean
) {
  const leftMargin = isDesktop ? 20 : isPerchedTop ? 12 : 46;
  const rightMargin = isDesktop ? 20 : isPerchedTop ? 46 : 24;
  const topMargin = isDesktop ? 64 : 16;
  const bottomMargin = isDesktop ? 74 : 24;

  const targetX =
    side === 'left'
      ? leftMargin
      : Math.max(leftMargin, viewportW - ORB_SIZE - rightMargin);

  const minY = topMargin;
  const maxY = Math.max(minY, viewportH - ORB_SIZE - bottomMargin);

  return { targetX, minX: 10, maxX: Math.max(10, viewportW - ORB_SIZE - 10), minY, maxY };
}

function SunIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

function MoonIcon({ size = 13.5 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

export function FloatingAssistiveControls({
  language,
  theme,
  isLightPage,
  isPerchedTop,
  onChangeLanguage,
  onChangeTheme,
}: FloatingAssistiveControlsProps) {
  const initialVp = getViewportSize();
  const initialBounds = getEdgeBounds(
    'right',
    initialVp.width,
    initialVp.height,
    initialVp.isDesktop,
    isPerchedTop
  );

  const [isOpen, setIsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dockSide, setDockSide] = useState<DockSide>('right');
  const [openAbove, setOpenAbove] = useState(true);

  const orbX = useMotionValue(initialBounds.targetX);
  const orbY = useMotionValue(initialBounds.maxY);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const dockSideRef = useRef<DockSide>('right');
  const dragStateRef = useRef<{
    pointerId: number | null;
    startClientX: number;
    startClientY: number;
    startOrbX: number;
    startOrbY: number;
    didDrag: boolean;
  }>({
    pointerId: null,
    startClientX: 0,
    startClientY: 0,
    startOrbX: 0,
    startOrbY: 0,
    didDrag: false,
  });

  const snapToCurrentEdge = useCallback(
    (side: DockSide, instant = false) => {
      const vp = getViewportSize();
      const bounds = getEdgeBounds(
        side,
        vp.width,
        vp.height,
        vp.isDesktop,
        isPerchedTop
      );
      const clampedY = Math.max(bounds.minY, Math.min(bounds.maxY, orbY.get()));
      setOpenAbove(clampedY > vp.height * 0.45);
      if (instant) {
        orbX.set(bounds.targetX);
        orbY.set(clampedY);
      } else {
        animate(orbX, bounds.targetX, SNAP_SPRING);
        animate(orbY, clampedY, SNAP_SPRING);
      }
    },
    [isPerchedTop, orbX, orbY]
  );

  useEffect(() => {
    snapToCurrentEdge(dockSideRef.current, false);
  }, [isPerchedTop, snapToCurrentEdge]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleResize = () => {
      snapToCurrentEdge(dockSideRef.current, true);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [snapToCurrentEdge]);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (target && containerRef.current && !containerRef.current.contains(target)) {
        setIsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('pointerdown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('pointerdown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startOrbX: orbX.get(),
      startOrbY: orbY.get(),
      didDrag: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragStateRef.current;
    if (drag.pointerId !== e.pointerId) return;
    e.stopPropagation();

    const dx = e.clientX - drag.startClientX;
    const dy = e.clientY - drag.startClientY;

    if (!drag.didDrag && Math.hypot(dx, dy) > 5) {
      drag.didDrag = true;
      setIsDragging(true);
      setIsOpen(false);
    }

    if (drag.didDrag) {
      const vp = getViewportSize();
      const nextX = Math.max(
        10,
        Math.min(vp.width - ORB_SIZE - 10, drag.startOrbX + dx)
      );
      const nextY = Math.max(
        12,
        Math.min(vp.height - ORB_SIZE - 12, drag.startOrbY + dy)
      );
      orbX.set(nextX);
      orbY.set(nextY);
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragStateRef.current;
    if (drag.pointerId !== e.pointerId) return;
    e.stopPropagation();
    drag.pointerId = null;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (!drag.didDrag) {
      const vp = getViewportSize();
      setOpenAbove(orbY.get() > vp.height * 0.45);
      setIsOpen((prev) => !prev);
      return;
    }

    setIsDragging(false);
    const vp = getViewportSize();
    const centerX = orbX.get() + ORB_SIZE / 2;
    const nextSide: DockSide = centerX < vp.width / 2 ? 'left' : 'right';
    dockSideRef.current = nextSide;
    setDockSide(nextSide);
    snapToCurrentEdge(nextSide, false);
  };

  const isId = language === 'id';

  const orbSurfaceClass = isLightPage
    ? 'border-zinc-950/15 bg-zinc-950/75 text-white shadow-[0_8px_24px_rgba(9,9,11,0.20)]'
    : 'border-white/25 bg-zinc-950/55 text-white shadow-[0_8px_28px_rgba(0,0,0,0.38)]';

  const panelSurfaceClass = isLightPage
    ? 'border-zinc-950/12 bg-[#FAF8F4]/92 text-zinc-950 shadow-[0_14px_38px_rgba(9,9,11,0.18)]'
    : 'border-white/20 bg-zinc-900/88 text-white shadow-[0_14px_40px_rgba(0,0,0,0.45)]';

  return (
    <motion.div
      ref={containerRef}
      style={{ x: orbX, y: orbY, width: ORB_SIZE, height: ORB_SIZE }}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
      onWheel={(e) => e.stopPropagation()}
      className="fixed top-0 left-0 z-40 select-none"
    >
      {/* Floating AssistiveTouch-style Orb */}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={
          isId
            ? 'Menu mengambang bahasa dan tema'
            : 'Floating language and theme menu'
        }
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        className={`group relative flex h-12 w-12 touch-none items-center justify-center rounded-[15px] border backdrop-blur-md transition-[opacity,transform,box-shadow] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${orbSurfaceClass} ${
          isDragging
            ? 'scale-105 cursor-grabbing opacity-100'
            : isOpen
              ? 'cursor-pointer opacity-100'
              : 'cursor-grab opacity-78 hover:opacity-100 active:scale-95'
        }`}
      >
        {/* Outer translucent ring */}
        <span
          aria-hidden="true"
          className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-white/14 ring-1 ring-white/25 transition-transform duration-200 group-hover:scale-[1.03]"
        >
          {/* Inner core circle */}
          <span className="flex h-[26px] w-[26px] flex-col items-center justify-center rounded-full bg-white/90 text-zinc-950 shadow-sm">
            <span className="text-[9px] leading-none font-bold tracking-tight uppercase">
              {language}
            </span>
            <span className="mt-[1px] flex items-center justify-center text-zinc-700">
              {theme === 'light' ? (
                <SunIcon size={9} />
              ) : (
                <MoonIcon size={8.5} />
              )}
            </span>
          </span>
        </span>
      </button>

      {/* Unified Floating Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label={
              isId ? 'Pengaturan Bahasa & Tema' : 'Language & Theme Settings'
            }
            initial={{
              opacity: 0,
              scale: 0.86,
              y: openAbove ? 8 : -8,
            }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{
              opacity: 0,
              scale: 0.88,
              y: openAbove ? 6 : -6,
              transition: { duration: 0.14, ease: [0.4, 0, 1, 1] },
            }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: `${openAbove ? 'bottom' : 'top'} ${
                dockSide === 'right' ? 'right' : 'left'
              }`,
            }}
            className={`absolute flex w-[184px] flex-col gap-2 rounded-[18px] border p-2.5 backdrop-blur-xl ${panelSurfaceClass} ${
              dockSide === 'right' ? 'right-0' : 'left-0'
            } ${
              openAbove
                ? 'bottom-[calc(100%+10px)]'
                : 'top-[calc(100%+10px)]'
            }`}
          >
            {/* Language Toggle */}
            <div className="flex flex-col gap-1">
              <span
                className={`px-1 text-[10.5px] font-semibold tracking-wider uppercase ${
                  isLightPage ? 'text-zinc-500' : 'text-white/55'
                }`}
              >
                {isId ? 'Bahasa' : 'Language'}
              </span>
              <div
                role="group"
                aria-label={isId ? 'Pilih Bahasa' : 'Language Switcher'}
                className={`grid grid-cols-2 gap-1 rounded-[10px] p-1 ${
                  isLightPage ? 'bg-zinc-950/[0.06]' : 'bg-white/10'
                }`}
              >
                {(['en', 'id'] as const).map((code) => {
                  const selected = language === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      aria-pressed={selected}
                      aria-label={
                        code === 'en'
                          ? 'Switch language to English'
                          : 'Ubah bahasa ke Indonesia'
                      }
                      onClick={() => onChangeLanguage(code)}
                      className={`h-7 cursor-pointer rounded-[7px] text-[11.5px] font-semibold tracking-wide uppercase transition-colors duration-150 focus:outline-none focus-visible:ring-2 ${
                        isLightPage
                          ? 'focus-visible:ring-zinc-950'
                          : 'focus-visible:ring-white'
                      } ${
                        selected
                          ? isLightPage
                            ? 'bg-zinc-950 text-white shadow-xs'
                            : 'bg-white text-zinc-950 shadow-xs'
                          : isLightPage
                            ? 'text-zinc-950/60 hover:text-zinc-950'
                            : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {code.toUpperCase()}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className={`h-px w-full ${
                isLightPage ? 'bg-zinc-950/10' : 'bg-white/12'
              }`}
            />

            {/* Theme Toggle */}
            <div className="flex flex-col gap-1">
              <span
                className={`px-1 text-[10.5px] font-semibold tracking-wider uppercase ${
                  isLightPage ? 'text-zinc-500' : 'text-white/55'
                }`}
              >
                {isId ? 'Tema' : 'Theme'}
              </span>
              <div
                role="group"
                aria-label={isId ? 'Tema Tampilan' : 'Theme Switcher'}
                className={`grid grid-cols-2 gap-1 rounded-[10px] p-1 ${
                  isLightPage ? 'bg-zinc-950/[0.06]' : 'bg-white/10'
                }`}
              >
                {(['light', 'dark'] as const).map((mode) => {
                  const selected = theme === mode;
                  const title =
                    mode === 'light'
                      ? isId
                        ? 'Terang'
                        : 'Light'
                      : isId
                        ? 'Gelap'
                        : 'Dark';
                  const ariaLabel =
                    mode === 'light'
                      ? isId
                        ? 'Aktifkan mode terang'
                        : 'Switch to light mode'
                      : isId
                        ? 'Aktifkan mode gelap'
                        : 'Switch to dark mode';

                  return (
                    <button
                      key={mode}
                      type="button"
                      aria-pressed={selected}
                      aria-label={ariaLabel}
                      onClick={() => onChangeTheme(mode)}
                      className={`inline-flex h-7 cursor-pointer items-center justify-center gap-1.5 rounded-[7px] px-2 text-[11.5px] font-semibold transition-colors duration-150 focus:outline-none focus-visible:ring-2 ${
                        isLightPage
                          ? 'focus-visible:ring-zinc-950'
                          : 'focus-visible:ring-white'
                      } ${
                        selected
                          ? isLightPage
                            ? 'bg-zinc-950 text-white shadow-xs'
                            : 'bg-white text-zinc-950 shadow-xs'
                          : isLightPage
                            ? 'text-zinc-950/60 hover:text-zinc-950'
                            : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {mode === 'light' ? (
                        <SunIcon size={12} />
                      ) : (
                        <MoonIcon size={11.5} />
                      )}
                      <span>{title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
