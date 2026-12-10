import type { AppLanguage, BinderTab } from './studioData';
import type { CategoryOrDetailEntry, RawCategoryEntry } from './content/types';
import {
  ABOUT_ME_CATEGORY_CONTENT,
  ABOUT_ME_DETAIL_CONTENT,
} from './content/aboutMe';
import {
  LIBRARY_CATEGORY_CONTENT,
  LIBRARY_DETAIL_CONTENT,
} from './content/library';
import {
  COLLABORATION_CATEGORY_CONTENT,
  COLLABORATION_DETAIL_CONTENT,
} from './content/collaboration';

const CATEGORY_CONTENT_DATA: Record<string, RawCategoryEntry> = {
  ...ABOUT_ME_CATEGORY_CONTENT,
  ...LIBRARY_CATEGORY_CONTENT,
  ...COLLABORATION_CATEGORY_CONTENT,
};

const DETAIL_CONTENT_OVERRIDES: Record<string, RawCategoryEntry> = {
  ...ABOUT_ME_DETAIL_CONTENT,
  ...LIBRARY_DETAIL_CONTENT,
  ...COLLABORATION_DETAIL_CONTENT,
};

function localizeEntry(
  raw: RawCategoryEntry,
  language: AppLanguage,
  kicker: string,
  title: string,
  lead: string,
  metaLine: string
): CategoryOrDetailEntry {
  return {
    ownerHighlight: raw.ownerHighlight,
    kicker,
    title,
    lead,
    metaLine,
    sections: raw.sections.map((section) => ({
      id: section.id,
      heading: section.heading[language],
      subheading: section.subheading?.[language],
      dateOrMeta: section.dateOrMeta?.[language],
      roleOrOrg: section.roleOrOrg?.[language],
      period: section.period?.[language],
      quoteText: section.quoteText?.[language],
      quoteAttribution: section.quoteAttribution?.[language],
      quoteSource: section.quoteSource?.[language],
      statusText: section.statusText?.[language],
      location: section.location?.[language],
      deadline: section.deadline?.[language],
      opportunityType: section.opportunityType?.[language],
      mediaImage: section.mediaImage,
      mediaAlt: section.mediaAlt?.[language],
      mediaCaption: section.mediaCaption?.[language],
      mediaAspect: section.mediaAspect,
      externalUrl: section.externalUrl,
      paragraphs: section.paragraphs[language],
      bullets: section.bullets?.[language],
    })),
  };
}

export function getCategoryOrDetailContent(
  tab: BinderTab,
  subTabId: string | null,
  language: AppLanguage
): CategoryOrDetailEntry {
  const activeSubTab = subTabId
    ? tab.subTabs.find((subTab) => subTab.id === subTabId) ?? null
    : null;

  const detailContent = activeSubTab
    ? DETAIL_CONTENT_OVERRIDES[activeSubTab.id]
    : undefined;

  if (activeSubTab && detailContent) {
    return localizeEntry(
      detailContent,
      language,
      `${tab.label} · ${activeSubTab.label}`,
      detailContent.title[language],
      detailContent.lead[language],
      detailContent.metaLine[language]
    );
  }

  const categoryContent =
    CATEGORY_CONTENT_DATA[tab.id] ?? CATEGORY_CONTENT_DATA.profile;

  if (activeSubTab) {
    return localizeEntry(
      categoryContent,
      language,
      `${tab.label} · ${activeSubTab.label}`,
      language === 'id'
        ? `${activeSubTab.label} — Catatan & Arsip ${tab.label}`
        : `${activeSubTab.label} — ${tab.label} Archive`,
      tab.tagline ?? categoryContent.lead[language],
      `${tab.label} · ${activeSubTab.label} · ${categoryContent.metaLine[language]}`
    );
  }

  return localizeEntry(
    categoryContent,
    language,
    tab.label,
    categoryContent.title[language],
    tab.tagline ?? categoryContent.lead[language],
    categoryContent.metaLine[language]
  );
}
