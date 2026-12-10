import type { AppLanguage } from '../studioData';

export interface EditorialSection {
  id: string;
  heading: string;
  subheading?: string;
  dateOrMeta?: string;
  roleOrOrg?: string;
  period?: string;
  quoteText?: string;
  quoteAttribution?: string;
  quoteSource?: string;
  statusText?: string;
  location?: string;
  deadline?: string;
  opportunityType?: string;
  mediaImage?: string;
  mediaAlt?: string;
  mediaCaption?: string;
  mediaAspect?: 'book' | 'film' | 'square';
  externalUrl?: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface CategoryOrDetailEntry {
  ownerHighlight?: string;
  kicker: string;
  title: string;
  lead: string;
  metaLine: string;
  sections: EditorialSection[];
}

export interface RawCategoryEntry {
  ownerHighlight?: string;
  title: Record<AppLanguage, string>;
  lead: Record<AppLanguage, string>;
  metaLine: Record<AppLanguage, string>;
  sections: Array<{
    id: string;
    heading: Record<AppLanguage, string>;
    subheading?: Record<AppLanguage, string>;
    dateOrMeta?: Record<AppLanguage, string>;
    roleOrOrg?: Record<AppLanguage, string>;
    period?: Record<AppLanguage, string>;
    quoteText?: Record<AppLanguage, string>;
    quoteAttribution?: Record<AppLanguage, string>;
    quoteSource?: Record<AppLanguage, string>;
    statusText?: Record<AppLanguage, string>;
    location?: Record<AppLanguage, string>;
    deadline?: Record<AppLanguage, string>;
    opportunityType?: Record<AppLanguage, string>;
    mediaImage?: string;
    mediaAlt?: Record<AppLanguage, string>;
    mediaCaption?: Record<AppLanguage, string>;
    mediaAspect?: 'book' | 'film' | 'square';
    externalUrl?: string;
    paragraphs: Record<AppLanguage, string[]>;
    bullets?: Record<AppLanguage, string[]>;
  }>;
}
