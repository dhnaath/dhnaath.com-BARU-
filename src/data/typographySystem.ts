import type { AppLanguage } from './studioData';

export type FontClassification = 'serif' | 'sans';

export interface TypographySpec {
  id: string;
  family: string;
  fontStack: string;
  classification: FontClassification;
  headingWeight: 400 | 500 | 600 | 700;
  accentColor: string;
  googleFontsFamily: string;
  specialNote: Record<AppLanguage, string>;
}

export const GLOBAL_BODY_TYPOGRAPHY = {
  family: 'Source Sans 3',
  fontStack:
    "'Source Sans 3', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
  regularWeight: 400 as const,
  semiboldWeight: 600 as const,
};

export const PAGE_BASE_SURFACES = {
  light: '#FAF8F4',
  dark: '#09090B',
  folioDark: '#171A1D',
} as const;

export const CURATED_DARK_ACCENTS_BY_LIGHT: Record<string, string> = {
  '#243B53': '#A8C4E0', // Profile / About Me
  '#805A3B': '#D8B398', // Biography
  '#32634B': '#9CC9AF', // Education
  '#704563': '#D3A7C6', // Character
  '#216B70': '#91CED0', // Approach
  '#345B96': '#A7C0ED', // Career
  '#A44E35': '#E6A38E', // Portfolio
  '#713C50': '#DCA6B8', // Articles / Library
  '#805D20': '#DDBB78', // Quotes
  '#526344': '#B5C7A3', // People
  '#456477': '#A8C6D7', // Works
  '#655185': '#C6B3E3', // Concepts
  '#2A6F4E': '#95D6B5', // Affiliate
  '#B0533C': '#EDA593', // Referral
  '#2E4A6E': '#A4C3E8', // Social Media
  '#286B73': '#94CDD3', // Exchange
  '#505C8A': '#B2BDE6', // Research
  '#245E50': '#8DD0B8', // Projects / Collaboration
  '#925432': '#DFA988', // Mentorship
  '#79465D': '#D9A8BF', // Publications
  '#5D641F': '#C3CB87', // Opportunities
};

export const PAGE_IDENTITY_TYPOGRAPHY: Record<string, TypographySpec> = {
  'about-me': {
    id: 'about-me',
    family: 'Instrument Sans',
    fontStack:
      "'Instrument Sans', ui-sans-serif, system-ui, -apple-system, sans-serif",
    classification: 'sans',
    headingWeight: 600,
    accentColor: '#243B53',
    googleFontsFamily: 'Instrument+Sans:wght@400;500;600',
    specialNote: {
      en: 'Page 1 Identity — Instrument Sans Semibold 600 · Ink Blue',
      id: 'Identitas Halaman 1 — Instrument Sans Semibold 600 · Biru Tinta',
    },
  },
  library: {
    id: 'library',
    family: 'Newsreader',
    fontStack: "'Newsreader', ui-serif, Georgia, Cambria, serif",
    classification: 'serif',
    headingWeight: 500,
    accentColor: '#713C50',
    googleFontsFamily:
      'Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400',
    specialNote: {
      en: 'Page 2 Identity — Newsreader Medium 500 · Burgundy',
      id: 'Identitas Halaman 2 — Newsreader Medium 500 · Burgundi',
    },
  },
  collaboration: {
    id: 'collaboration',
    family: 'IBM Plex Sans',
    fontStack:
      "'IBM Plex Sans', ui-sans-serif, system-ui, -apple-system, sans-serif",
    classification: 'sans',
    headingWeight: 600,
    accentColor: '#245E50',
    googleFontsFamily: 'IBM+Plex+Sans:wght@400;500;600',
    specialNote: {
      en: 'Page 3 Identity — IBM Plex Sans Semibold 600 · Jade Green',
      id: 'Identitas Halaman 3 — IBM Plex Sans Semibold 600 · Hijau Giok',
    },
  },
};

export const CATEGORY_TYPOGRAPHY: Record<string, TypographySpec> = {
  // Page 1 — About Me / Tentang Diri
  profile: {
    id: 'profile',
    family: 'Instrument Sans',
    fontStack:
      "'Instrument Sans', ui-sans-serif, system-ui, -apple-system, sans-serif",
    classification: 'sans',
    headingWeight: 600,
    accentColor: '#243B53',
    googleFontsFamily: 'Instrument+Sans:wght@400;500;600',
    specialNote: {
      en: 'Highlights owner name in Instrument Sans Semibold',
      id: 'Menonjolkan nama pemilik dalam Instrument Sans Semibold',
    },
  },
  biography: {
    id: 'biography',
    family: 'Lora',
    fontStack: "'Lora', ui-serif, Georgia, Cambria, serif",
    classification: 'serif',
    headingWeight: 500,
    accentColor: '#805A3B',
    googleFontsFamily: 'Lora:ital,wght@0,400;0,500;1,400',
    specialNote: {
      en: 'Life chapter titles in Lora Medium; dates & stories in Source Sans 3',
      id: 'Judul bab perjalanan hidup memakai Lora Medium; tanggal & cerita Source Sans 3',
    },
  },
  education: {
    id: 'education',
    family: 'Source Serif 4',
    fontStack: "'Source Serif 4', ui-serif, Georgia, Cambria, serif",
    classification: 'serif',
    headingWeight: 600,
    accentColor: '#32634B',
    googleFontsFamily: 'Source+Serif+4:opsz,wght@8..60,400;8..60,600',
    specialNote: {
      en: 'Academic programs & thesis headings in Source Serif 4 Semibold',
      id: 'Program studi & judul karya akademik memakai Source Serif 4 Semibold',
    },
  },
  character: {
    id: 'character',
    family: 'Baskervville',
    fontStack: "'Baskervville', ui-serif, Georgia, Cambria, serif",
    classification: 'serif',
    headingWeight: 400,
    accentColor: '#704563',
    googleFontsFamily: 'Baskervville:ital@0;1',
    specialNote: {
      en: 'Baskervville Regular 400 with generous breathing space',
      id: 'Baskervville Regular 400 dengan ruang kosong yang lapang',
    },
  },
  approach: {
    id: 'approach',
    family: 'IBM Plex Sans',
    fontStack:
      "'IBM Plex Sans', ui-sans-serif, system-ui, -apple-system, sans-serif",
    classification: 'sans',
    headingWeight: 600,
    accentColor: '#216B70',
    googleFontsFamily: 'IBM+Plex+Sans:wght@400;500;600',
    specialNote: {
      en: 'Methodologies & work stages set in IBM Plex Sans Semibold',
      id: 'Judul metode dan tahapan kerja memakai IBM Plex Sans Semibold',
    },
  },
  career: {
    id: 'career',
    family: 'Source Sans 3',
    fontStack: GLOBAL_BODY_TYPOGRAPHY.fontStack,
    classification: 'sans',
    headingWeight: 600,
    accentColor: '#345B96',
    googleFontsFamily: '', // Globally loaded via Source Sans 3
    specialNote: {
      en: 'Roles, organizations & periods differentiated via Source Sans 3 scale',
      id: 'Jabatan, organisasi & periode dibedakan lewat skala bobot Source Sans 3',
    },
  },
  portfolio: {
    id: 'portfolio',
    family: 'Bricolage Grotesque',
    fontStack:
      "'Bricolage Grotesque', ui-sans-serif, system-ui, -apple-system, sans-serif",
    classification: 'sans',
    headingWeight: 600,
    accentColor: '#A44E35',
    googleFontsFamily: 'Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600',
    specialNote: {
      en: 'Project titles in Bricolage Grotesque; roles & years in Source Sans 3',
      id: 'Nama proyek memakai Bricolage Grotesque; peran & tahun Source Sans 3',
    },
  },

  // Page 2 — Library / Tulisan dan Koleksi
  articles: {
    id: 'articles',
    family: 'Newsreader',
    fontStack: "'Newsreader', ui-serif, Georgia, Cambria, serif",
    classification: 'serif',
    headingWeight: 500,
    accentColor: '#713C50',
    googleFontsFamily:
      'Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400',
    specialNote: {
      en: 'Long-form article headings in Newsreader Medium with natural wrap',
      id: 'Judul artikel memakai Newsreader Medium dengan pembungkusan alami',
    },
  },
  quotes: {
    id: 'quotes',
    family: 'Lora',
    fontStack: "'Lora', ui-serif, Georgia, Cambria, serif",
    classification: 'serif',
    headingWeight: 500,
    accentColor: '#805D20',
    googleFontsFamily: 'Lora:ital,wght@0,400;0,500;1,400',
    specialNote: {
      en: 'Upright Lora for titles; Lora Italic 400 for focused quotes',
      id: 'Lora tegak untuk judul; Lora Italic 400 untuk kutipan fokus halaman',
    },
  },
  people: {
    id: 'people',
    family: 'Libre Baskerville',
    fontStack: "'Libre Baskerville', ui-serif, Georgia, Cambria, serif",
    classification: 'serif',
    headingWeight: 700,
    accentColor: '#526344',
    googleFontsFamily: 'Libre+Baskerville:wght@400;700',
    specialNote: {
      en: 'Notable names in Libre Baskerville Bold 700',
      id: 'Nama tokoh memakai Libre Baskerville Bold 700',
    },
  },
  works: {
    id: 'works',
    family: 'DM Sans',
    fontStack: "'DM Sans', ui-sans-serif, system-ui, -apple-system, sans-serif",
    classification: 'sans',
    headingWeight: 500,
    accentColor: '#456477',
    googleFontsFamily: 'DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600',
    specialNote: {
      en: 'Curated books, films, music & objects set in DM Sans Medium 500',
      id: 'Judul buku, film, musik & objek kurasi memakai DM Sans Medium 500',
    },
  },
  concepts: {
    id: 'concepts',
    family: 'IBM Plex Sans',
    fontStack:
      "'IBM Plex Sans', ui-sans-serif, system-ui, -apple-system, sans-serif",
    classification: 'sans',
    headingWeight: 600,
    accentColor: '#655185',
    googleFontsFamily: 'IBM+Plex+Sans:wght@400;500;600',
    specialNote: {
      en: 'Core terms in IBM Plex Sans; definitions in Source Sans 3',
      id: 'Istilah utama memakai IBM Plex Sans; definisi memakai Source Sans 3',
    },
  },
  affiliate: {
    id: 'affiliate',
    family: 'Plus Jakarta Sans',
    fontStack:
      "'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, sans-serif",
    classification: 'sans',
    headingWeight: 600,
    accentColor: '#2A6F4E',
    googleFontsFamily: 'Plus+Jakarta+Sans:wght@500;600;700',
    specialNote: {
      en: 'Curated partner tools & platforms presented in Plus Jakarta Sans Semibold',
      id: 'Alat & platform mitra terkurasi menggunakan Plus Jakarta Sans Semibold',
    },
  },
  referral: {
    id: 'referral',
    family: 'DM Sans',
    fontStack: "'DM Sans', ui-sans-serif, system-ui, -apple-system, sans-serif",
    classification: 'sans',
    headingWeight: 600,
    accentColor: '#B0533C',
    googleFontsFamily: 'DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600',
    specialNote: {
      en: 'Curated invite codes & member perks presented in DM Sans Semibold',
      id: 'Kode undangan & keuntungan anggota menggunakan DM Sans Semibold',
    },
  },
  'social-media': {
    id: 'social-media',
    family: 'Plus Jakarta Sans',
    fontStack:
      "'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, sans-serif",
    classification: 'sans',
    headingWeight: 600,
    accentColor: '#2E4A6E',
    googleFontsFamily: 'Plus+Jakarta+Sans:wght@500;600;700',
    specialNote: {
      en: 'Social channels and dispatches presented in Plus Jakarta Sans Semibold',
      id: 'Kanal dan unggahan media sosial menggunakan Plus Jakarta Sans Semibold',
    },
  },

  // Page 3 — Collaboration / Kerja Sama
  exchange: {
    id: 'exchange',
    family: 'Lora',
    fontStack: "'Lora', ui-serif, Georgia, Cambria, serif",
    classification: 'serif',
    headingWeight: 500,
    accentColor: '#286B73',
    googleFontsFamily: 'Lora:ital,wght@0,400;0,500;1,400',
    specialNote: {
      en: 'Dialogue titles and opening questions in Lora Medium 500',
      id: 'Judul dialog dan pertanyaan pembuka memakai Lora Medium 500',
    },
  },
  research: {
    id: 'research',
    family: 'Source Serif 4',
    fontStack: "'Source Serif 4', ui-serif, Georgia, Cambria, serif",
    classification: 'serif',
    headingWeight: 600,
    accentColor: '#505C8A',
    googleFontsFamily: 'Source+Serif+4:opsz,wght@8..60,400;8..60,600',
    specialNote: {
      en: 'Research questions, study titles & findings in Source Serif 4 Semibold',
      id: 'Pertanyaan riset, judul studi & temuan memakai Source Serif 4 Semibold',
    },
  },
  projects: {
    id: 'projects',
    family: 'IBM Plex Sans',
    fontStack:
      "'IBM Plex Sans', ui-sans-serif, system-ui, -apple-system, sans-serif",
    classification: 'sans',
    headingWeight: 600,
    accentColor: '#245E50',
    googleFontsFamily: 'IBM+Plex+Sans:wght@400;500;600',
    specialNote: {
      en: 'Collaborative project & proposal titles in IBM Plex Sans Semibold',
      id: 'Nama proyek serta judul usulan memakai IBM Plex Sans Semibold',
    },
  },
  mentorship: {
    id: 'mentorship',
    family: 'Nunito Sans',
    fontStack:
      "'Nunito Sans', ui-sans-serif, system-ui, -apple-system, sans-serif",
    classification: 'sans',
    headingWeight: 600,
    accentColor: '#925432',
    googleFontsFamily: 'Nunito+Sans:opsz,wght@6..12,400;6..12,600',
    specialNote: {
      en: 'Session & mentorship topic titles in Nunito Sans Semibold',
      id: 'Nama topik dan judul sesi pendampingan memakai Nunito Sans Semibold',
    },
  },
  publications: {
    id: 'publications',
    family: 'Newsreader',
    fontStack: "'Newsreader', ui-serif, Georgia, Cambria, serif",
    classification: 'serif',
    headingWeight: 500,
    accentColor: '#79465D',
    googleFontsFamily:
      'Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400',
    specialNote: {
      en: 'Manuscript and co-authored edition titles in Newsreader Medium',
      id: 'Judul naskah dan edisi bersama memakai Newsreader Medium',
    },
  },
  opportunities: {
    id: 'opportunities',
    family: 'Source Sans 3',
    fontStack: GLOBAL_BODY_TYPOGRAPHY.fontStack,
    classification: 'sans',
    headingWeight: 600,
    accentColor: '#5D641F',
    googleFontsFamily: '', // Globally loaded via Source Sans 3
    specialNote: {
      en: 'Role names in Source Sans 3 Semibold; status & details in Regular',
      id: 'Nama posisi Source Sans 3 Semibold; status & rincian Source Sans 3 Regular',
    },
  },
};

const PAGE_CATEGORY_IDS: Record<string, string[]> = {
  'about-me': [
    'profile',
    'biography',
    'education',
    'character',
    'approach',
    'career',
    'portfolio',
  ],
  library: [
    'articles',
    'quotes',
    'people',
    'works',
    'concepts',
    'affiliate',
    'referral',
    'social-media',
  ],
  collaboration: [
    'exchange',
    'research',
    'projects',
    'mentorship',
    'publications',
    'opportunities',
  ],
};

export function getPageIdentityTypography(pageId: string): TypographySpec {
  return PAGE_IDENTITY_TYPOGRAPHY[pageId] ?? PAGE_IDENTITY_TYPOGRAPHY['about-me'];
}

export function getCategoryTypography(categoryId: string): TypographySpec {
  return CATEGORY_TYPOGRAPHY[categoryId] ?? CATEGORY_TYPOGRAPHY.profile;
}

/**
 * Detail (Level 2) inherits the exact heading family, fallback stack, and
 * semantic weight from its Level 1 parent category, adjusting size by level.
 */
export function getInheritedDetailTypography(
  categoryId: string,
  _detailId?: string | null
): TypographySpec {
  return getCategoryTypography(categoryId);
}

/**
 * Builds a single deduplicated Google Fonts v2 CSS stylesheet URL for the active page,
 * reusing repeated font families across the page identity and categories (while relying on
 * globally loaded Source Sans 3 for body & UI).
 */
export function getActivePageGoogleFontsUrl(pageId: string): string | null {
  const uniqueSpecs = new Set<string>();
  const pageSpec = PAGE_IDENTITY_TYPOGRAPHY[pageId];
  if (pageSpec?.googleFontsFamily) {
    uniqueSpecs.add(pageSpec.googleFontsFamily);
  }
  for (const catId of PAGE_CATEGORY_IDS[pageId] ?? []) {
    const spec = CATEGORY_TYPOGRAPHY[catId];
    if (spec?.googleFontsFamily) {
      uniqueSpecs.add(spec.googleFontsFamily);
    }
  }
  if (uniqueSpecs.size === 0) return null;
  const query = Array.from(uniqueSpecs)
    .map((f) => `family=${f}`)
    .join('&');
  return `https://fonts.googleapis.com/css2?${query}&display=swap`;
}

/**
 * Ensures the active page's Google Fonts stylesheet is present in <head> and warms
 * up the page identity typeface cleanly.
 */
export function ensureActivePageFontsLoaded(pageId: string): void {
  if (typeof document === 'undefined') return;

  const linkId = `binder-fonts-${pageId}`;
  if (!document.getElementById(linkId)) {
    const href = getActivePageGoogleFontsUrl(pageId);
    if (href) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href = href;
      link.dataset.pageFonts = pageId;
      document.head.appendChild(link);
    }
  }

  const pageSpec = PAGE_IDENTITY_TYPOGRAPHY[pageId];
  if (pageSpec && document.fonts?.load) {
    void document.fonts.load(`${pageSpec.headingWeight} 36px "${pageSpec.family}"`);
  }
}

export function mixHexWithWhite(hex: string, amount = 0.56): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '#F4F4F5';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some(Number.isNaN)) return '#F4F4F5';
  const lr = Math.round(r + (255 - r) * amount);
  const lg = Math.round(g + (255 - g) * amount);
  const lb = Math.round(b + (255 - b) * amount);
  return `#${lr.toString(16).padStart(2, '0')}${lg.toString(16).padStart(2, '0')}${lb.toString(16).padStart(2, '0')}`;
}

export function getAccessibleAccentColor(hex: string, isDark: boolean): string {
  if (!isDark) return hex;
  const normalized = hex.toUpperCase();
  return CURATED_DARK_ACCENTS_BY_LIGHT[normalized] ?? mixHexWithWhite(hex, 0.58);
}
