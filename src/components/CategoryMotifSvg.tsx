import React from 'react';
import { CURATED_DARK_ACCENTS_BY_LIGHT, getCategoryTypography } from '../data/typographySystem';

export type CategoryMotifVariant = 'compact' | 'full';
export type CategoryMotifSlot = 'primary' | 'secondary';

export interface CategoryMotifSvgProps {
  categoryId: string;
  variant?: CategoryMotifVariant;
  motifSlot?: CategoryMotifSlot;
  isDark?: boolean;
  monochrome?: boolean;
  className?: string;
}

export const MOTIF_SURFACE_TOKENS = {
  light: {
    surface: '#FAF8F4',
    stroke: '#30363B',
  },
  dark: {
    surface: '#171A1D',
    stroke: '#E8E4DC',
  },
} as const;

export function getMotifColorTokens(
  categoryId: string,
  isDark: boolean,
  monochrome = false
): { primary: string; accent: string } {
  const primary = isDark
    ? MOTIF_SURFACE_TOKENS.dark.stroke
    : MOTIF_SURFACE_TOKENS.light.stroke;
  if (monochrome) {
    return { primary, accent: primary };
  }
  const lightAccent = getCategoryTypography(categoryId).accentColor.toUpperCase();
  const accent = isDark
    ? CURATED_DARK_ACCENTS_BY_LIGHT[lightAccent] ?? lightAccent
    : lightAccent;
  return { primary, accent };
}

function renderFullMotif(
  categoryId: string,
  primary: string,
  accent: string
): React.ReactNode {
  switch (categoryId) {
    case 'profile':
      return (
        <>
          {/* Open portrait frame: top-left & bottom-right neutral, top-right corner in ink blue */}
          <path d="M 18 42 V 18 H 50" stroke={primary} />
          <path d="M 62 18 H 78 V 34" stroke={accent} />
          <path d="M 78 54 V 78 H 44" stroke={primary} />
          {/* Centered front-facing oval head (no eyes or mouth) & flowing shoulders */}
          <ellipse cx="48" cy="40" rx="11" ry="13.5" stroke={primary} />
          <path
            d="M 28 70 C 31 58.5 39.5 56 48 56 C 56.5 56 65 58.5 68 70"
            stroke={primary}
          />
        </>
      );

    case 'biography':
      return (
        <>
          {/* Flowing S-curve stopped neatly at each marker radius */}
          <path
            d="M 21.5 67.8 C 30.5 62.5 33.5 47.5 43.2 45.4"
            stroke={primary}
          />
          <path
            d="M 52.8 43.9 C 62.5 41.8 66 30.5 74.6 25.8"
            stroke={primary}
          />
          {/* Hollow start and end markers */}
          <circle cx="18" cy="70" r="4" stroke={primary} />
          <circle cx="78" cy="24" r="4" stroke={primary} />
          {/* Turning point marker in sepia */}
          <circle
            cx="48"
            cy="44.5"
            r="5"
            stroke={accent}
            fill={accent}
            fillOpacity={0.18}
          />
        </>
      );

    case 'education':
      return (
        <>
          {/* Open book spreads (right top edge leaves gap for bookmark ribbon x=61..70) */}
          <path
            d="M 16 26 C 28 22 40 24 48 31 V 71 C 40 65.5 28 64.5 16 67.5 Z"
            stroke={primary}
          />
          <path
            d="M 48 31 C 52.5 26.8 57 24.8 61 24.4"
            stroke={primary}
          />
          <path
            d="M 70 24.5 C 73.5 24.8 76.8 25.3 80 26 V 67.5 C 68 64.5 56 65.5 48 71"
            stroke={primary}
          />
          {/* Subtle page thickness line at bottom edge */}
          <path
            d="M 14.5 73 C 27 70.2 39 71.2 48 76.5 C 57 71.2 69 70.2 81.5 73"
            stroke={primary}
          />
          {/* Forest green ribbon descending from top edge with V-cut notch */}
          <path
            d="M 61 24.4 V 59 L 65.5 54 L 70 59 V 24.5"
            stroke={accent}
            fill={accent}
            fillOpacity={0.14}
          />
        </>
      );

    case 'character':
      return (
        <>
          {/* Organic asymmetric tree cross-section wider on the right */}
          <path
            d="M 46 16 C 61 15 76 23 80 39 C 83.5 54 74 72 57.5 77.5 C 40.5 81.5 22 73.5 17 57.5 C 12.5 41 21 24 34.5 18.5 C 38.5 16.8 42 16.2 46 16 Z"
            stroke={primary}
          />
          {/* Offset middle growth ring */}
          <path
            d="M 45.5 27 C 56.5 26.5 67 33.5 68 44.5 C 69 56.5 59.5 66 48.5 67 C 36.5 68 27 59.5 27 47.5 C 27 36 35 27.5 45.5 27 Z"
            stroke={primary}
          />
          {/* Innermost plum growth ring */}
          <path
            d="M 43.5 38 C 50.5 37 56 41.5 56 47.5 C 56 53.5 50.5 58 44 58 C 37.5 58 34.5 52 35.5 46 C 36.5 41 39.5 38.5 43.5 38 Z"
            stroke={accent}
            fill={accent}
            fillOpacity={0.14}
          />
        </>
      );

    case 'approach':
      return (
        <>
          {/* Single question entering from left & neutral lower branch ending aligned with start */}
          <path d="M 16 56 H 70" stroke={primary} />
          <path d="M 70 52.5 V 59.5" stroke={primary} />
          {/* Chosen upper teal decision path: higher and visibly longer */}
          <path
            d="M 40 56 C 51 56 53 33 66 33 H 82"
            stroke={accent}
          />
        </>
      );

    case 'career':
      return (
        <>
          {/* Three angular progress steps with clean gap on middle step for current position */}
          <path d="M 16 72 H 34 V 54 H 41.5" stroke={primary} />
          <path d="M 52.5 54 H 60 V 34 H 80" stroke={primary} />
          {/* Current position dot on middle step in cobalt */}
          <circle
            cx="47"
            cy="54"
            r="4.5"
            stroke={accent}
            fill={accent}
            fillOpacity={0.22}
          />
        </>
      );

    case 'portfolio':
      return (
        <>
          {/* Folder back edge with short top-left tab, cleanly stopping at tilted sheet */}
          <path d="M 16 74 V 24 H 34 L 39 30 H 41" stroke={primary} />
          {/* Tilted project sheet peeking from behind */}
          <path d="M 38.5 43 L 41.5 21 L 62 25.5" stroke={primary} />
          <path d="M 71 39.5 L 70 43" stroke={primary} />
          {/* Highlighted terracotta sheet corner */}
          <path
            d="M 62 25.5 L 73.5 28 L 71 39.5"
            stroke={accent}
          />
          {/* Front folder panel obscuring lower sheet */}
          <path d="M 16 43 H 78 V 74 H 16 Z" stroke={primary} />
        </>
      );

    case 'articles':
      return (
        <>
          {/* Upright essay page positioned to leave generous right editing margin */}
          <path d="M 20 16 H 64 V 80 H 20 Z" stroke={primary} />
          {/* Title line & two body lines of distinct lengths */}
          <path d="M 29 31 H 53" stroke={primary} />
          <path d="M 29 45 H 55" stroke={primary} />
          <path d="M 29 56 H 45" stroke={primary} />
          {/* Burgundy editorial insertion caret in right margin */}
          <path d="M 76 49 L 69 55 L 76 61" stroke={accent} />
          <path d="M 69 55 H 82" stroke={accent} />
        </>
      );

    case 'quotes':
      return (
        <>
          {/* Pair of matching curved opening quote marks with spacious inner bowls */}
          <path
            d="M 36 22 C 25.5 26.5 20 36.5 20 50 A 10 10 0 1 0 40 50 A 10 10 0 0 0 30 40 C 29.5 34 31.5 28.5 36 22 Z"
            stroke={primary}
          />
          <path
            d="M 64 22 C 53.5 26.5 48 36.5 48 50 A 10 10 0 1 0 68 50 A 10 10 0 0 0 58 40 C 57.5 34 59.5 28.5 64 22 Z"
            stroke={primary}
          />
          {/* Short ochre attribution cue at bottom-right */}
          <path d="M 52 74 H 78" stroke={accent} />
        </>
      );

    case 'people':
      return (
        <>
          {/* Upright archival card */}
          <path d="M 22 14 H 74 V 82 H 22 Z" stroke={primary} />
          {/* Side-profile portrait facing left */}
          <path
            d="M 45 25 C 39.5 26.5 38 31.5 38 35 L 33 43 L 38 45 C 37.5 47.5 38 49 39.5 50.5 C 38.5 52 39 54 41.5 55.5 C 43 56.5 44 58 44 63"
            stroke={primary}
          />
          <path
            d="M 45 25 C 54.5 25 61 31.5 61 42 C 61 49.5 58.5 54.5 55.5 58.5 V 63"
            stroke={primary}
          />
          {/* Short olive name line below portrait */}
          <path d="M 33 72 H 63" stroke={accent} />
        </>
      );

    case 'works':
      return (
        <>
          {/* Square visual art frame in left foreground + single diagonal gesture */}
          <path d="M 14 26 H 52 V 64 H 14 Z" stroke={primary} />
          <path d="M 25 51 L 41 39" stroke={primary} />
          {/* Vinyl disc emerging cleanly behind right edge (hidden part trimmed) */}
          <path d="M 52 36 A 20 20 0 1 1 48 64" stroke={primary} />
          {/* Disc center spindle hole */}
          <circle cx="64" cy="52" r="3.5" stroke={primary} />
          {/* Single slate-blue groove arc */}
          <path d="M 67.5 39.5 A 13 13 0 0 1 76.5 55.5" stroke={accent} />
        </>
      );

    case 'concepts':
      return (
        <>
          {/* Circle top-left & triangle bottom-left */}
          <circle cx="28" cy="29" r="10.5" stroke={primary} />
          <path d="M 28 56 L 40 77 H 16 Z" stroke={primary} />
          {/* Connecting lines stopping strictly at node boundaries */}
          <path d="M 38 32.5 L 58 44.5" stroke={primary} />
          <path d="M 35 66.5 L 58 53" stroke={primary} />
          {/* Right node square accented in iris */}
          <rect
            x="58"
            y="38"
            width="21"
            height="21"
            stroke={accent}
            fill={accent}
            fillOpacity={0.14}
          />
        </>
      );

    case 'affiliate':
      return (
        <>
          {/* Interlocking chain links for partner affiliate ecosystem */}
          <rect x="18" y="36" width="38" height="24" rx="12" stroke={primary} />
          <rect
            x="40"
            y="36"
            width="38"
            height="24"
            rx="12"
            stroke={accent}
            fill={accent}
            fillOpacity={0.12}
          />
          <circle cx="48" cy="48" r="3.5" stroke={accent} fill={accent} />
        </>
      );

    case 'referral':
      return (
        <>
          {/* Shared invitation pass with outward sparkle vector */}
          <path d="M 18 28 H 70 V 74 H 18 Z" stroke={primary} />
          <path d="M 28 42 H 54" stroke={primary} />
          <path d="M 28 54 H 46" stroke={primary} />
          <path d="M 56 20 H 80 V 44" stroke={accent} />
          <path d="M 54 46 L 80 20" stroke={accent} />
        </>
      );

    case 'social-media':
      return (
        <>
          {/* Multi-channel broadcast window with radiating pulse */}
          <rect x="16" y="24" width="52" height="52" rx="10" stroke={primary} />
          <circle cx="42" cy="50" r="9" stroke={accent} fill={accent} fillOpacity={0.14} />
          <path d="M 58 18 A 18 18 0 0 1 78 38" stroke={accent} />
          <path d="M 58 26 A 10 10 0 0 1 70 38" stroke={accent} />
        </>
      );

    case 'exchange':
      return (
        <>
          {/* Top-left speech bubble trimmed where reply bubble overlaps */}
          <path
            d="M 36 48 H 27 L 19 54 L 21 46 A 6 6 0 0 1 18 41.5 V 28 A 6 6 0 0 1 24 22 H 58 A 6 6 0 0 1 64 28 V 40"
            stroke={primary}
          />
          {/* Staggered bottom-right reply bubble in teal */}
          <path
            d="M 42 40 H 72 A 6 6 0 0 1 78 46 V 60 A 6 6 0 0 1 76 64 L 78 73 L 69 66 H 42 A 6 6 0 0 1 36 60 V 46 A 6 6 0 0 1 42 40 Z"
            stroke={accent}
            fill={accent}
            fillOpacity={0.1}
          />
        </>
      );

    case 'research':
      return (
        <>
          {/* Sample pattern points outside lens */}
          <circle cx="21" cy="34" r="2.6" stroke={primary} fill={primary} />
          <circle cx="23" cy="60" r="2.6" stroke={primary} fill={primary} />
          <circle cx="71" cy="28" r="2.6" stroke={primary} fill={primary} />
          {/* Lens centered on focused indigo finding point */}
          <circle cx="48" cy="46" r="18" stroke={primary} />
          <path d="M 60.8 58.8 L 77 75" stroke={primary} />
          {/* Focused finding point inside lens in indigo */}
          <circle cx="48" cy="46" r="4" stroke={accent} fill={accent} />
        </>
      );

    case 'projects':
      return (
        <>
          {/* Left component with projecting tenon */}
          <path d="M 44 38 V 26 H 16 V 70 H 44 V 58" stroke={primary} />
          {/* Right component slightly separated horizontally */}
          <path d="M 55 38 V 26 H 80 V 70 H 55 V 58" stroke={primary} />
          {/* Complementary interlocking joint lines in jade green */}
          <path d="M 44 38 H 50 V 58 H 44" stroke={accent} />
          <path d="M 55 38 H 61 V 58 H 55" stroke={accent} />
        </>
      );

    case 'mentorship':
      return (
        <>
          {/* Two equal-sized figures standing side by side */}
          <circle cx="24" cy="38" r="8.2" stroke={primary} />
          <path
            d="M 14 70 C 15 59.5 19 55.5 24 55.5 C 29 55.5 33 59.5 34 70"
            stroke={primary}
          />
          <circle cx="49" cy="38" r="8.2" stroke={primary} />
          <path
            d="M 39 70 C 40 59.5 44 55.5 49 55.5 C 54 55.5 58 59.5 59 70"
            stroke={primary}
          />
          {/* Copper pointing gesture extending toward open right focus space */}
          <path d="M 63 52 L 82 41" stroke={accent} />
          <path d="M 76 41 H 82 V 47" stroke={accent} />
        </>
      );

    case 'publications':
      return (
        <>
          {/* Two staggered manuscript sheets behind left */}
          <path d="M 18 28 V 72 H 25" stroke={primary} />
          <path d="M 18 28 H 25" stroke={primary} />
          <path d="M 25 21 V 76 H 32" stroke={primary} />
          <path d="M 25 21 H 68 V 28" stroke={primary} />
          {/* Closed upright bound edition shifted slightly right */}
          <path d="M 32 28 H 76 V 80 H 32 Z" stroke={primary} />
          {/* Wine-red vertical binding spine on front cover */}
          <path d="M 42 28 V 80" stroke={accent} />
        </>
      );

    case 'opportunities':
      return (
        <>
          {/* Front doorway frame */}
          <path d="M 24 78 V 18 H 68 V 78" stroke={primary} />
          {/* Door leaf swung inward leaving open threshold void */}
          <path d="M 24 18 L 52 26 V 70 L 24 78" stroke={primary} />
          {/* Minimal doorknob dot */}
          <circle cx="45.5" cy="48" r="1.6" stroke={primary} fill={primary} />
          {/* Olive accent threshold line */}
          <path d="M 18 78 H 74" stroke={accent} />
        </>
      );

    default:
      return <circle cx="48" cy="48" r="24" stroke={accent} />;
  }
}

function renderCompactMotif(
  categoryId: string,
  primary: string,
  accent: string
): React.ReactNode {
  switch (categoryId) {
    case 'profile':
      return (
        <>
          <path d="M 5.5 14 V 26.5 H 18" stroke={primary} />
          <path d="M 19.5 5.5 H 26.5 V 12.5" stroke={accent} />
          <ellipse cx="16" cy="13.5" rx="3.8" ry="4.5" stroke={primary} />
          <path
            d="M 9.5 23.2 C 10.8 19.6 13.4 18.8 16 18.8 C 18.6 18.8 21.2 19.6 22.5 23.2"
            stroke={primary}
          />
        </>
      );

    case 'biography':
      return (
        <>
          <path d="M 5.5 21.5 C 9.5 21.2 11 17 13.8 16.3" stroke={primary} />
          <path d="M 18.2 15.7 C 21 15 22.5 10.8 26.5 10.5" stroke={primary} />
          <circle
            cx="16"
            cy="16"
            r="2.2"
            stroke={accent}
            fill={accent}
            fillOpacity={0.25}
          />
        </>
      );

    case 'education':
      return (
        <>
          <path
            d="M 5 9.5 C 9 8 13 8.5 16 11 V 23.5 C 13 21.5 9 21.2 5 22.5 Z"
            stroke={primary}
          />
          <path d="M 16 11 C 17.6 9.5 19 8.8 20.2 8.5" stroke={primary} />
          <path
            d="M 23.2 8.5 C 24.5 8.7 25.8 9 27 9.5 V 22.5 C 23 21.2 19 21.5 16 23.5"
            stroke={primary}
          />
          <path
            d="M 20.2 8.5 V 20.2 L 21.7 18.4 L 23.2 20.2 V 8.5"
            stroke={accent}
          />
        </>
      );

    case 'character':
      return (
        <>
          <path
            d="M 15.5 5.5 C 21 5 26 8.5 26.8 14 C 27.6 19.8 24 25.5 18 26.5 C 11.8 27.5 6.2 23.8 5.2 18 C 4.2 12 8.2 6.2 15.5 5.5 Z"
            stroke={primary}
          />
          <path
            d="M 14.8 11.5 C 18.2 11.2 21 13.5 20.8 16.8 C 20.6 20 17.5 21.5 14.5 21.2 C 11.4 20.9 9.8 18.5 10.2 15.2 C 10.6 12.5 12.5 11.7 14.8 11.5 Z"
            stroke={accent}
          />
        </>
      );

    case 'approach':
      return (
        <>
          <path d="M 5 19 H 22" stroke={primary} />
          <path d="M 13.5 19 C 16.5 19 17.5 11.5 21 11.5 H 27" stroke={accent} />
        </>
      );

    case 'career':
      return (
        <>
          <path d="M 5 24 H 11.5 V 17.5 H 14" stroke={primary} />
          <path d="M 18 17.5 H 20.5 V 10.5 H 27" stroke={primary} />
          <circle
            cx="16"
            cy="17.5"
            r="2.1"
            stroke={accent}
            fill={accent}
            fillOpacity={0.28}
          />
        </>
      );

    case 'portfolio':
      return (
        <>
          <path d="M 5.5 25 V 9 H 12.5 L 14.5 11.5" stroke={primary} />
          <path d="M 13.5 14 L 15 7.5 L 22 9" stroke={primary} />
          <path d="M 22 9 L 25.2 9.7 L 24.5 14" stroke={accent} />
          <path d="M 5.5 14 H 26.5 V 25 H 5.5 Z" stroke={primary} />
        </>
      );

    case 'articles':
      return (
        <>
          <path d="M 6 5.5 H 19.5 V 26.5 H 6 Z" stroke={primary} />
          <path d="M 9.5 11.5 H 16" stroke={primary} />
          <path d="M 26.5 15 L 22.5 18 L 26.5 21" stroke={accent} />
        </>
      );

    case 'quotes':
      return (
        <>
          <path
            d="M 12.8 8.5 C 9.2 10.2 7.2 13.8 7.2 18.8 A 3.4 3.4 0 1 0 14 18.8 A 3.4 3.4 0 0 0 10.6 15.4 C 10.4 13.2 11.2 11 12.8 8.5 Z"
            stroke={primary}
          />
          <path
            d="M 23.2 8.5 C 19.6 10.2 17.6 13.8 17.6 18.8 A 3.4 3.4 0 1 0 24.4 18.8 A 3.4 3.4 0 0 0 21 15.4 C 20.8 13.2 21.6 11 23.2 8.5 Z"
            stroke={accent}
          />
        </>
      );

    case 'people':
      return (
        <>
          <path d="M 7 25.5 V 5.5 H 25 V 25.5" stroke={primary} />
          <path d="M 7 25.5 H 25" stroke={accent} />
          <path
            d="M 16.2 9.5 C 14.4 9.8 13.8 11.5 13.8 13 L 11.2 16 L 13.8 17 C 13.6 19 14.4 20.5 16 21.5 V 22.8"
            stroke={primary}
          />
          <path
            d="M 16.2 9.5 C 19.6 9.5 21.4 12 21.4 15.5 C 21.4 18 20.4 20 19.4 21.5 V 22.8"
            stroke={primary}
          />
        </>
      );

    case 'works':
      return (
        <>
          <path d="M 5 9.5 H 17.5 V 22 H 5 Z" stroke={primary} />
          <path d="M 17.5 12.4 A 6.6 6.6 0 1 1 16.4 22" stroke={primary} />
          <circle cx="21" cy="17.2" r="1.3" stroke={primary} />
          <path d="M 22.2 12.8 A 4.6 4.6 0 0 1 25.4 18.2" stroke={accent} />
        </>
      );

    case 'concepts':
      return (
        <>
          <circle cx="9.2" cy="9.2" r="3.2" stroke={primary} />
          <path d="M 9.2 19 L 13 26 H 5.4 Z" stroke={primary} />
          <path d="M 12.3 10.6 L 19 14.5" stroke={primary} />
          <path d="M 11.6 22 L 19 18" stroke={primary} />
          <rect x="19" y="12.5" width="7" height="7" stroke={accent} />
        </>
      );

    case 'affiliate':
      return (
        <>
          <rect x="5.5" y="12" width="13" height="8" rx="4" stroke={primary} />
          <rect x="13.5" y="12" width="13" height="8" rx="4" stroke={accent} />
        </>
      );

    case 'referral':
      return (
        <>
          <path d="M 6 9 H 23 V 25 H 6 Z" stroke={primary} />
          <path d="M 18.5 6.5 H 26.5 V 14.5" stroke={accent} />
          <path d="M 17.5 15.5 L 26.5 6.5" stroke={accent} />
        </>
      );

    case 'social-media':
      return (
        <>
          <rect x="5.5" y="8" width="17" height="17" rx="3.5" stroke={primary} />
          <circle cx="14" cy="16.5" r="3" stroke={accent} />
          <path d="M 19.5 6 A 6.5 6.5 0 0 1 26 12.5" stroke={accent} />
        </>
      );

    case 'exchange':
      return (
        <>
          <path
            d="M 12 16.5 H 9.5 L 6.5 19 L 7.2 16 A 2 2 0 0 1 6 14.2 V 9.5 A 2 2 0 0 1 8 7.5 H 19.5 A 2 2 0 0 1 21.5 9.5 V 13.5"
            stroke={primary}
          />
          <path
            d="M 14 13.5 H 24 A 2 2 0 0 1 26 15.5 V 20 A 2 2 0 0 1 25 21.8 L 26 24.8 L 22.5 22 H 14 A 2 2 0 0 1 12 20 V 15.5 A 2 2 0 0 1 14 13.5 Z"
            stroke={accent}
          />
        </>
      );

    case 'research':
      return (
        <>
          <circle cx="7" cy="10.5" r="1" stroke={primary} fill={primary} />
          <circle cx="7.5" cy="21" r="1" stroke={primary} fill={primary} />
          <circle cx="15" cy="14.5" r="5.8" stroke={primary} />
          <path d="M 19.2 18.7 L 25 24.5" stroke={primary} />
          <circle cx="15" cy="14.5" r="1.6" stroke={accent} fill={accent} />
        </>
      );

    case 'projects':
      return (
        <>
          <path d="M 14 12.5 V 8 H 5.5 V 24 H 14 V 19.5" stroke={primary} />
          <path d="M 18.5 12.5 V 8 H 26.5 V 24 H 18.5 V 19.5" stroke={primary} />
          <path d="M 14 12.5 H 16.5 V 19.5 H 14" stroke={accent} />
          <path d="M 18.5 12.5 H 21 V 19.5 H 18.5" stroke={accent} />
        </>
      );

    case 'mentorship':
      return (
        <>
          <circle cx="8.5" cy="11.5" r="2.5" stroke={primary} />
          <path
            d="M 5.2 22.5 C 5.7 19 7 17.8 8.5 17.8 C 10 17.8 11.3 19 11.8 22.5"
            stroke={primary}
          />
          <circle cx="16.5" cy="11.5" r="2.5" stroke={primary} />
          <path
            d="M 13.2 22.5 C 13.7 19 15 17.8 16.5 17.8 C 18 17.8 19.3 19 19.8 22.5"
            stroke={primary}
          />
          <path d="M 21.5 18 L 27.5 13.8" stroke={accent} />
        </>
      );

    case 'publications':
      return (
        <>
          <path d="M 6.5 9 V 24 H 11" stroke={primary} />
          <path d="M 6.5 9 H 21 V 10.8" stroke={primary} />
          <path d="M 11 10.8 H 25.5 V 26 H 11 Z" stroke={primary} />
          <path d="M 14.8 10.8 V 26" stroke={accent} />
        </>
      );

    case 'opportunities':
      return (
        <>
          <path d="M 8.5 26 V 6 H 23.5 V 26" stroke={primary} />
          <path d="M 8.5 6 L 18 8.8 V 23.2 L 8.5 26" stroke={primary} />
          <path d="M 6.5 26 H 25.5" stroke={accent} />
        </>
      );

    default:
      return <circle cx="16" cy="16" r="8" stroke={accent} />;
  }
}

function renderFullSecondaryMotif(
  categoryId: string,
  primary: string,
  accent: string
): React.ReactNode {
  switch (categoryId) {
    case 'profile':
      return (
        <>
          {/* Horizontal personal dossier / calling card */}
          <path d="M 16 26 H 80 V 70 H 16 Z" stroke={primary} />
          {/* Ink-blue identity seal on the left */}
          <circle
            cx="33"
            cy="48"
            r="9.5"
            stroke={accent}
            fill={accent}
            fillOpacity={0.14}
          />
          {/* Three crisp identity bars of distinct lengths */}
          <path d="M 50 39 H 71" stroke={primary} />
          <path d="M 50 48 H 67" stroke={primary} />
          <path d="M 50 57 H 61" stroke={primary} />
        </>
      );

    case 'biography':
      return (
        <>
          {/* Ground horizon */}
          <path d="M 20 66 H 76" stroke={primary} />
          {/* Root anchor beneath horizon in sepia */}
          <path
            d="M 36 74 C 41 68 45 66 48 66 C 51 66 55 68 60 74"
            stroke={accent}
          />
          {/* Rising stem */}
          <path d="M 48 66 C 48 51 47 40 48 26" stroke={primary} />
          {/* Left neutral leaf */}
          <path
            d="M 48 48 C 36 48 29 41 29 33 C 38 33 45 38 48 48 Z"
            stroke={primary}
          />
          {/* Right sepia leaf opening upward */}
          <path
            d="M 48 39 C 51 29 58 23 68 23 C 68 32 60 39 48 39 Z"
            stroke={accent}
            fill={accent}
            fillOpacity={0.14}
          />
        </>
      );

    case 'education':
      return (
        <>
          {/* Three-column academic portico on stepped plinth */}
          <path d="M 18 76 H 78" stroke={primary} />
          <path d="M 22 70 H 74" stroke={primary} />
          <path d="M 30 38 V 70" stroke={primary} />
          <path d="M 48 38 V 70" stroke={primary} />
          <path d="M 66 38 V 70" stroke={primary} />
          <path d="M 20 38 H 76" stroke={primary} />
          {/* Forest-green triangular pediment roof */}
          <path
            d="M 18 38 L 48 20 L 78 38 Z"
            stroke={accent}
            fill={accent}
            fillOpacity={0.12}
          />
        </>
      );

    case 'character':
      return (
        <>
          {/* Vertical moral axis & horizontal balance beam */}
          <path d="M 48 18 V 56" stroke={primary} />
          <path d="M 22 29 H 74" stroke={primary} />
          {/* Left & right balanced scale bowls */}
          <path d="M 22 29 L 15 48" stroke={primary} />
          <path d="M 22 29 L 29 48" stroke={primary} />
          <path d="M 14 48 C 16 55 28 55 30 48 Z" stroke={primary} />
          <path d="M 74 29 L 67 48" stroke={primary} />
          <path d="M 74 29 L 81 48" stroke={primary} />
          <path d="M 66 48 C 68 55 80 55 82 48 Z" stroke={primary} />
          {/* Plumb weight in deep plum above quiet plinth */}
          <path
            d="M 48 56 L 54 64 L 48 72 L 42 64 Z"
            stroke={accent}
            fill={accent}
            fillOpacity={0.16}
          />
          <path d="M 34 78 H 62" stroke={primary} />
        </>
      );

    case 'approach':
      return (
        <>
          {/* Upper iterative cycle arc with directional arrowhead in deep teal */}
          <path d="M 26 32 A 26 26 0 0 1 70 32" stroke={accent} />
          <path d="M 61 32 H 70 V 23" stroke={accent} />
          {/* Lower return arc in neutral ink */}
          <path d="M 70 64 A 26 26 0 0 1 26 64" stroke={primary} />
          <path d="M 35 64 H 26 V 73" stroke={primary} />
          {/* Center focal pivot dot */}
          <circle
            cx="48"
            cy="48"
            r="5"
            stroke={accent}
            fill={accent}
            fillOpacity={0.2}
          />
        </>
      );

    case 'career':
      return (
        <>
          {/* Structured folio briefcase */}
          <path d="M 18 33 H 78 V 73 H 18 Z" stroke={primary} />
          <path d="M 36 33 V 23 H 60 V 33" stroke={primary} />
          {/* Flap line cleanly interrupted for central cobalt clasp */}
          <path d="M 18 47 C 31 51.5 39 53 43 53" stroke={primary} />
          <path d="M 53 53 C 57 53 65 51.5 78 47" stroke={primary} />
          {/* Central slate-cobalt clasp */}
          <rect
            x="43"
            y="48"
            width="10"
            height="9"
            rx="1.5"
            stroke={accent}
            fill={accent}
            fillOpacity={0.18}
          />
        </>
      );

    case 'portfolio':
      return (
        <>
          {/* Proportional architectural canvas grid */}
          <path d="M 18 18 H 78 V 78 H 18 Z" stroke={primary} />
          <path d="M 38 18 V 78" stroke={primary} />
          <path d="M 38 48 H 78" stroke={primary} />
          {/* Highlighted terracotta artifact module */}
          <rect
            x="44"
            y="54"
            width="28"
            height="18"
            stroke={accent}
            fill={accent}
            fillOpacity={0.16}
          />
        </>
      );

    case 'articles':
      return (
        <>
          {/* Upright fountain pen nib */}
          <path d="M 48 16 L 67 44 L 60 66 H 36 L 29 44 Z" stroke={primary} />
          <path d="M 48 16 V 42.5" stroke={primary} />
          {/* Breather hole & collar band in burgundy */}
          <circle
            cx="48"
            cy="46.5"
            r="4"
            stroke={accent}
            fill={accent}
            fillOpacity={0.2}
          />
          <path
            d="M 34 66 H 62 V 77 H 34 Z"
            stroke={accent}
            fill={accent}
            fillOpacity={0.12}
          />
        </>
      );

    case 'quotes':
      return (
        <>
          {/* Pocket commonplace slip */}
          <path d="M 24 16 H 72 V 80 H 24 Z" stroke={primary} />
          <path d="M 34 32 H 56" stroke={primary} />
          {/* Highlighted excerpt line with ochre margin bracket */}
          <path d="M 30 41 V 55" stroke={accent} />
          <path d="M 35 48 H 63" stroke={accent} />
          <path d="M 34 63 H 48" stroke={primary} />
        </>
      );

    case 'people':
      return (
        <>
          {/* Two interlocking dialogue circles (thinker & lineage) */}
          <circle cx="37" cy="48" r="20" stroke={primary} />
          <circle cx="59" cy="48" r="20" stroke={accent} />
        </>
      );

    case 'works':
      return (
        <>
          {/* Horizontal 35mm cinema exhibition strip */}
          <path d="M 14 24 H 82 V 72 H 14 Z" stroke={primary} />
          <path d="M 14 33 H 82" stroke={primary} />
          <path d="M 14 63 H 82" stroke={primary} />
          <path d="M 30 24 V 33" stroke={primary} />
          <path d="M 48 24 V 33" stroke={primary} />
          <path d="M 66 24 V 33" stroke={primary} />
          <path d="M 30 63 V 72" stroke={primary} />
          <path d="M 48 63 V 72" stroke={primary} />
          <path d="M 66 63 V 72" stroke={primary} />
          {/* Inner cinema frame in slate blue */}
          <rect
            x="24"
            y="39"
            width="48"
            height="18"
            stroke={accent}
            fill={accent}
            fillOpacity={0.14}
          />
        </>
      );

    case 'concepts':
      return (
        <>
          {/* Perpendicular 4-quadrant mental model axes */}
          <path d="M 48 16 V 80" stroke={primary} />
          <path d="M 16 48 H 80" stroke={primary} />
          <path d="M 22 30 V 22 H 30" stroke={primary} />
          <path d="M 74 66 V 74 H 66" stroke={primary} />
          {/* Dusty-iris conceptual focal diamond in upper-right quadrant */}
          <path
            d="M 64 21 L 75 32 L 64 43 L 53 32 Z"
            stroke={accent}
            fill={accent}
            fillOpacity={0.16}
          />
        </>
      );

    case 'affiliate':
      return (
        <>
          {/* Two paired partner nodes joined by emerald bridge */}
          <circle cx="28" cy="48" r="11" stroke={primary} />
          <circle cx="68" cy="48" r="11" stroke={primary} />
          <path d="M 39 48 H 57" stroke={accent} />
          <circle cx="48" cy="48" r="3.5" stroke={accent} fill={accent} />
        </>
      );

    case 'referral':
      return (
        <>
          {/* Shared voucher ticket silhouette */}
          <path d="M 18 30 H 78 V 43 A 5 5 0 0 0 78 53 V 66 H 18 V 53 A 5 5 0 0 0 18 43 Z" stroke={primary} />
          <path d="M 38 30 V 66" stroke={accent} />
          <circle cx="58" cy="48" r="6.5" stroke={accent} fill={accent} fillOpacity={0.16} />
        </>
      );

    case 'social-media':
      return (
        <>
          {/* Three horizontal feed nodes linked along a live stream */}
          <circle cx="24" cy="48" r="8" stroke={primary} />
          <circle cx="48" cy="30" r="8" stroke={accent} fill={accent} fillOpacity={0.14} />
          <circle cx="72" cy="56" r="8" stroke={primary} />
          <path d="M 30.5 43 L 41.5 34.5" stroke={accent} />
          <path d="M 54 35.5 L 66 50" stroke={primary} />
        </>
      );

    case 'exchange':
      return (
        <>
          {/* Reciprocal bidirectional arrows */}
          <path d="M 18 36 H 76" stroke={primary} />
          <path d="M 66 26 L 76 36 L 66 46" stroke={primary} />
          <path d="M 78 60 H 20" stroke={accent} />
          <path d="M 30 50 L 20 60 L 30 70" stroke={accent} />
        </>
      );

    case 'research':
      return (
        <>
          {/* Flat-bottomed Erlenmeyer observation flask */}
          <path d="M 39 18 H 57" stroke={primary} />
          <path d="M 42 18 V 35 L 22 74 H 74 L 54 35 V 18" stroke={primary} />
          {/* Empirical horizon inside flask in dusty indigo */}
          <path
            d="M 30.5 57.5 H 65.5 L 74 74 H 22 Z"
            stroke={accent}
            fill={accent}
            fillOpacity={0.14}
          />
        </>
      );

    case 'projects':
      return (
        <>
          {/* Three-panel folded architectural blueprint */}
          <path d="M 16 24 L 37 19 V 72 L 16 77 Z" stroke={primary} />
          <path d="M 37 19 L 59 24 V 77 L 37 72" stroke={primary} />
          <path d="M 59 24 L 80 19 V 72 L 59 77" stroke={primary} />
          {/* Jade-pine elevation arch on center fold */}
          <path
            d="M 42 58 V 42 C 42 35.5 54 35.5 54 42 V 58"
            stroke={accent}
          />
          <path d="M 40 58 H 56" stroke={accent} />
        </>
      );

    case 'mentorship':
      return (
        <>
          {/* Wayfinding compass ring & cardinal marks */}
          <circle cx="48" cy="48" r="28" stroke={primary} />
          <path d="M 48 20 V 25" stroke={primary} />
          <path d="M 48 71 V 76" stroke={primary} />
          <path d="M 20 48 H 25" stroke={primary} />
          <path d="M 71 48 H 76" stroke={primary} />
          {/* South-west neutral tail */}
          <path d="M 43.5 43.5 L 33 63 L 52.5 52.5" stroke={primary} />
          {/* North-east guiding needle in burnt copper */}
          <path
            d="M 43.5 43.5 L 63 33 L 52.5 52.5 Z"
            stroke={accent}
            fill={accent}
            fillOpacity={0.22}
          />
        </>
      );

    case 'publications':
      return (
        <>
          {/* Dual-author open galley spread */}
          <path d="M 16 20 H 80 V 60 H 16 Z" stroke={primary} />
          <path d="M 48 20 V 60" stroke={primary} />
          <path d="M 24 34 H 41" stroke={primary} />
          <path d="M 24 44 H 37" stroke={primary} />
          <path d="M 55 34 H 72" stroke={primary} />
          <path d="M 55 44 H 68" stroke={primary} />
          {/* Wine-mauve publisher colophon diamond seal */}
          <path
            d="M 48 60 L 55 68 L 48 76 L 41 68 Z"
            stroke={accent}
            fill={accent}
            fillOpacity={0.18}
          />
        </>
      );

    case 'opportunities':
      return (
        <>
          {/* Architectural access key */}
          <circle cx="31" cy="48" r="12" stroke={primary} />
          <circle cx="31" cy="48" r="4.5" stroke={primary} />
          <path d="M 43 48 H 78" stroke={primary} />
          {/* Moss-olive stepped key wards */}
          <path d="M 64 48 V 62 H 74 V 48" stroke={accent} />
          <path d="M 74 58 V 66" stroke={accent} />
        </>
      );

    default:
      return <circle cx="48" cy="48" r="24" stroke={accent} />;
  }
}

function renderCompactSecondaryMotif(
  categoryId: string,
  primary: string,
  accent: string
): React.ReactNode {
  switch (categoryId) {
    case 'profile':
      return (
        <>
          <path d="M 5 8.5 H 27 V 23.5 H 5 Z" stroke={primary} />
          <circle cx="11" cy="16" r="3.2" stroke={accent} />
          <path d="M 17 13.5 H 23.5" stroke={primary} />
          <path d="M 17 18.5 H 21.5" stroke={primary} />
        </>
      );

    case 'biography':
      return (
        <>
          <path d="M 6.5 22.5 H 25.5" stroke={primary} />
          <path d="M 16 22.5 V 9.5" stroke={primary} />
          <path
            d="M 16 16.5 C 12 16.5 9.5 14 9.5 11.2 C 12.5 11.2 14.8 13 16 16.5 Z"
            stroke={primary}
          />
          <path
            d="M 16 13.5 C 17 10 19.5 8 22.8 8 C 22.8 11 20 13.5 16 13.5 Z"
            stroke={accent}
          />
        </>
      );

    case 'education':
      return (
        <>
          <path d="M 6 25.5 H 26" stroke={primary} />
          <path d="M 10 13 V 25.5" stroke={primary} />
          <path d="M 16 13 V 25.5" stroke={primary} />
          <path d="M 22 13 V 25.5" stroke={primary} />
          <path d="M 6 13 L 16 6.5 L 26 13 Z" stroke={accent} />
        </>
      );

    case 'character':
      return (
        <>
          <path d="M 16 6 V 17" stroke={primary} />
          <path d="M 7.5 9.5 H 24.5" stroke={primary} />
          <path d="M 7.5 9.5 L 5 16.5 H 10 Z" stroke={primary} />
          <path d="M 24.5 9.5 L 22 16.5 H 27 Z" stroke={primary} />
          <path d="M 16 17 L 18.5 20.5 L 16 24 L 13.5 20.5 Z" stroke={accent} />
          <path d="M 11 25.5 H 21" stroke={primary} />
        </>
      );

    case 'approach':
      return (
        <>
          <path d="M 8.5 11 A 9 9 0 0 1 23.5 11" stroke={accent} />
          <path d="M 20.2 11 H 23.5 V 7.7" stroke={accent} />
          <path d="M 23.5 21 A 9 9 0 0 1 8.5 21" stroke={primary} />
          <path d="M 11.8 21 H 8.5 V 24.3" stroke={primary} />
          <circle cx="16" cy="16" r="1.8" stroke={accent} />
        </>
      );

    case 'career':
      return (
        <>
          <path d="M 6 11 H 26 V 24.5 H 6 Z" stroke={primary} />
          <path d="M 12 11 V 7.5 H 20 V 11" stroke={primary} />
          <path d="M 6 16 H 14" stroke={primary} />
          <path d="M 18 16 H 26" stroke={primary} />
          <rect x="14" y="14.5" width="4" height="3.5" stroke={accent} />
        </>
      );

    case 'portfolio':
      return (
        <>
          <path d="M 6 6 H 26 V 26 H 6 Z" stroke={primary} />
          <path d="M 13 6 V 26" stroke={primary} />
          <path d="M 13 16 H 26" stroke={primary} />
          <rect x="15.5" y="18.5" width="8" height="5" stroke={accent} />
        </>
      );

    case 'articles':
      return (
        <>
          <path d="M 16 5.5 L 22.5 15 L 20 22.5 H 12 L 9.5 15 Z" stroke={primary} />
          <path d="M 16 5.5 V 14.5" stroke={primary} />
          <circle cx="16" cy="16.5" r="1.4" stroke={accent} />
          <path d="M 11.5 22.5 H 20.5 V 26 H 11.5 Z" stroke={accent} />
        </>
      );

    case 'quotes':
      return (
        <>
          <path d="M 8 5.5 H 24 V 26.5 H 8 Z" stroke={primary} />
          <path d="M 11.5 11 H 18.5" stroke={primary} />
          <path d="M 10 13.5 V 18" stroke={accent} />
          <path d="M 12 15.8 H 20.5" stroke={accent} />
          <path d="M 11.5 20.5 H 16" stroke={primary} />
        </>
      );

    case 'people':
      return (
        <>
          <circle cx="12.5" cy="16" r="6.8" stroke={primary} />
          <circle cx="19.5" cy="16" r="6.8" stroke={accent} />
        </>
      );

    case 'works':
      return (
        <>
          <path d="M 4.5 8 H 27.5 V 24 H 4.5 Z" stroke={primary} />
          <path d="M 4.5 11.2 H 27.5" stroke={primary} />
          <path d="M 4.5 20.8 H 27.5" stroke={primary} />
          <rect x="8.5" y="13.5" width="15" height="5" stroke={accent} />
        </>
      );

    case 'concepts':
      return (
        <>
          <path d="M 16 5.5 V 26.5" stroke={primary} />
          <path d="M 5.5 16 H 26.5" stroke={primary} />
          <path d="M 21.5 7.5 L 25 11 L 21.5 14.5 L 18 11 Z" stroke={accent} />
        </>
      );

    case 'affiliate':
      return (
        <>
          <circle cx="9.5" cy="16" r="4" stroke={primary} />
          <circle cx="22.5" cy="16" r="4" stroke={primary} />
          <path d="M 13.5 16 H 18.5" stroke={accent} />
        </>
      );

    case 'referral':
      return (
        <>
          <path d="M 6 9.5 H 26 V 22.5 H 6 Z" stroke={primary} />
          <path d="M 13 9.5 V 22.5" stroke={accent} />
          <circle cx="19.5" cy="16" r="2.2" stroke={accent} />
        </>
      );

    case 'social-media':
      return (
        <>
          <circle cx="8" cy="16" r="2.8" stroke={primary} />
          <circle cx="16" cy="10" r="2.8" stroke={accent} />
          <circle cx="24" cy="19" r="2.8" stroke={primary} />
          <path d="M 10.2 14.2 L 13.8 11.6" stroke={accent} />
          <path d="M 18.2 11.8 L 21.8 17" stroke={primary} />
        </>
      );

    case 'exchange':
      return (
        <>
          <path d="M 6 12 H 25.5" stroke={primary} />
          <path d="M 22 8.5 L 25.5 12 L 22 15.5" stroke={primary} />
          <path d="M 26 20 H 6.5" stroke={accent} />
          <path d="M 10 16.5 L 6.5 20 L 10 23.5" stroke={accent} />
        </>
      );

    case 'research':
      return (
        <>
          <path d="M 13 6 H 19" stroke={primary} />
          <path d="M 14 6 V 12 L 7.5 25 H 24.5 L 18 12 V 6" stroke={primary} />
          <path d="M 10 19.5 H 22" stroke={accent} />
        </>
      );

    case 'projects':
      return (
        <>
          <path d="M 5.5 8 L 12.5 6.5 V 24 L 5.5 25.5 Z" stroke={primary} />
          <path d="M 12.5 6.5 L 19.5 8 V 25.5 L 12.5 24" stroke={primary} />
          <path d="M 19.5 8 L 26.5 6.5 V 24 L 19.5 25.5" stroke={primary} />
          <path d="M 14 19 V 14 C 14 12 18 12 18 14 V 19" stroke={accent} />
        </>
      );

    case 'mentorship':
      return (
        <>
          <circle cx="16" cy="16" r="9.5" stroke={primary} />
          <path d="M 14.5 14.5 L 11 21 L 17.5 17.5" stroke={primary} />
          <path d="M 14.5 14.5 L 21 11 L 17.5 17.5 Z" stroke={accent} />
        </>
      );

    case 'publications':
      return (
        <>
          <path d="M 5.5 7 H 26.5 V 21 H 5.5 Z" stroke={primary} />
          <path d="M 16 7 V 21" stroke={primary} />
          <path d="M 8.5 11.5 H 13" stroke={primary} />
          <path d="M 19 11.5 H 23.5" stroke={primary} />
          <path d="M 16 21 L 18.8 24 L 16 27 L 13.2 24 Z" stroke={accent} />
        </>
      );

    case 'opportunities':
      return (
        <>
          <circle cx="10.5" cy="16" r="4.2" stroke={primary} />
          <path d="M 14.7 16 H 26.5" stroke={primary} />
          <path d="M 21.5 16 V 21 H 25 V 16" stroke={accent} />
        </>
      );

    default:
      return <circle cx="16" cy="16" r="8" stroke={accent} />;
  }
}

export function CategoryMotifSvg({
  categoryId,
  variant = 'compact',
  motifSlot = 'primary',
  isDark = false,
  monochrome = false,
  className = '',
}: CategoryMotifSvgProps) {
  const { primary, accent } = getMotifColorTokens(categoryId, isDark, monochrome);
  const isFull = variant === 'full';

  return (
    <svg
      viewBox={isFull ? '0 0 96 96' : '0 0 32 32'}
      fill="none"
      strokeWidth={isFull ? 2.25 : 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {motifSlot === 'secondary'
        ? isFull
          ? renderFullSecondaryMotif(categoryId, primary, accent)
          : renderCompactSecondaryMotif(categoryId, primary, accent)
        : isFull
          ? renderFullMotif(categoryId, primary, accent)
          : renderCompactMotif(categoryId, primary, accent)}
    </svg>
  );
}
