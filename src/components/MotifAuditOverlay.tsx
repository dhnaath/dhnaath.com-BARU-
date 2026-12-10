import { useState } from 'react';
import { AppLanguage, getBinderPages } from '../data/studioData';
import {
  CategoryMotifSvg,
  MOTIF_SURFACE_TOKENS,
  getMotifColorTokens,
} from './CategoryMotifSvg';

interface MotifAuditOverlayProps {
  language: AppLanguage;
  onClose: () => void;
}

const CONTRAST_PAIRS: Array<{
  title: string;
  ids: [string, string];
  note: string;
}> = [
  {
    title: 'Profile / People',
    ids: ['profile', 'people'],
    note: 'Front-facing oval inside open frame vs. left-facing side profile inside archival card.',
  },
  {
    title: 'Biography / Career',
    ids: ['biography', 'career'],
    note: 'Horizontal flowing S-curve vs. angular 3-tier progress steps.',
  },
  {
    title: 'Education / Publications',
    ids: ['education', 'publications'],
    note: 'Open book spread with top V-ribbon vs. closed upright bound edition with vertical spine.',
  },
  {
    title: 'Approach / Concepts',
    ids: ['approach', 'concepts'],
    note: 'Single fork with longer upper branch vs. 3 distinct shapes linked in non-directional relation.',
  },
  {
    title: 'Portfolio / Works',
    ids: ['portfolio', 'works'],
    note: 'Folder container holding tilted project sheet vs. square artwork frame paired with vinyl disc.',
  },
];

export function MotifAuditOverlay({
  language,
  onClose,
}: MotifAuditOverlayProps) {
  const [auditDark, setAuditDark] = useState(false);
  const [monochrome, setMonochrome] = useState(false);

  const pages = getBinderPages(language);
  const allTabs = pages.flatMap((p) =>
    p.tabs.map((t) => ({ ...t, pageLabel: p.label }))
  );
  const surface = auditDark
    ? MOTIF_SURFACE_TOKENS.dark.surface
    : MOTIF_SURFACE_TOKENS.light.surface;
  const ink = auditDark
    ? MOTIF_SURFACE_TOKENS.dark.stroke
    : MOTIF_SURFACE_TOKENS.light.stroke;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="18-Category Motif Visual Audit"
      style={{ backgroundColor: surface, color: ink }}
      className="fixed inset-0 z-50 overflow-y-auto px-6 py-8 md:px-12"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-current/15 pb-5">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Monoline Editorial SVG Audit (18 Categories)
            </h1>
            <p className="mt-1 text-sm opacity-75">
              Optical comparison at actual 32px (compact) &amp; 96px (header), light/dark surfaces, and monochrome silhouettes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setAuditDark((v) => !v)}
              className="cursor-pointer rounded-[8px] border border-current/25 px-3.5 py-1.5 text-sm font-semibold"
            >
              {auditDark ? 'Dark #171A1D' : 'Light #FAF8F4'}
            </button>
            <button
              type="button"
              onClick={() => setMonochrome((v) => !v)}
              className="cursor-pointer rounded-[8px] border border-current/25 px-3.5 py-1.5 text-sm font-semibold"
            >
              {monochrome ? 'Monochrome: ON' : 'Monochrome: OFF'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-[8px] border border-current/25 px-3.5 py-1.5 text-sm font-semibold"
            >
              Close
            </button>
          </div>
        </div>

        {/* All 18 Motifs Side-by-Side at Actual 32px & 96px */}
        <section className="mb-12">
          <h2 className="mb-4 text-lg font-semibold">
            1. Side-by-Side Optical Balance (32px Card vs. 96px Header)
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {allTabs.map((tab, idx) => {
              const tokens = getMotifColorTokens(tab.id, auditDark, monochrome);
              return (
                <div
                  key={tab.id}
                  className="flex flex-col justify-between rounded-[8px] border border-current/15 p-3.5"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold tabular-nums opacity-70">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      style={{ backgroundColor: tokens.accent }}
                      className="h-2.5 w-2.5 rounded-full"
                    />
                  </div>
                  <div className="my-2 flex flex-col items-center gap-2.5">
                    <div className="flex items-center justify-center gap-3">
                      <CategoryMotifSvg
                        categoryId={tab.id}
                        variant="compact"
                        motifSlot="primary"
                        isDark={auditDark}
                        monochrome={monochrome}
                        className="h-8 w-8 shrink-0"
                      />
                      <CategoryMotifSvg
                        categoryId={tab.id}
                        variant="full"
                        motifSlot="primary"
                        isDark={auditDark}
                        monochrome={monochrome}
                        className="h-14 w-14 shrink-0"
                      />
                    </div>
                    <div className="flex items-center justify-center gap-3">
                      <CategoryMotifSvg
                        categoryId={tab.id}
                        variant="compact"
                        motifSlot="secondary"
                        isDark={auditDark}
                        monochrome={monochrome}
                        className="h-8 w-8 shrink-0"
                      />
                      <CategoryMotifSvg
                        categoryId={tab.id}
                        variant="full"
                        motifSlot="secondary"
                        isDark={auditDark}
                        monochrome={monochrome}
                        className="h-14 w-14 shrink-0"
                      />
                    </div>
                  </div>
                  <div className="mt-2">
                    <div className="text-sm font-semibold">{tab.label}</div>
                    <div className="text-xs opacity-65 tabular-nums">
                      {tokens.accent}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Critical Pair Comparison */}
        <section>
          <h2 className="mb-4 text-lg font-semibold">
            2. Silhouette Differentiation Check (5 Key Pairs at 32px &amp; 96px)
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {CONTRAST_PAIRS.map((pair) => (
              <div
                key={pair.title}
                className="rounded-[8px] border border-current/15 p-4"
              >
                <div className="text-base font-semibold">{pair.title}</div>
                <p className="mt-1 text-sm opacity-75">{pair.note}</p>
                <div className="mt-4 flex items-center gap-6">
                  {pair.ids.map((id) => (
                    <div key={id} className="flex items-center gap-3">
                      <CategoryMotifSvg
                        categoryId={id}
                        variant="compact"
                        isDark={auditDark}
                        monochrome={monochrome}
                        className="h-8 w-8"
                      />
                      <CategoryMotifSvg
                        categoryId={id}
                        variant="full"
                        isDark={auditDark}
                        monochrome={monochrome}
                        className="h-20 w-20"
                      />
                      <span className="text-xs font-semibold uppercase opacity-75">
                        {id}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
