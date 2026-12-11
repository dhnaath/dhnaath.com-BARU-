import React from 'react';
import { motion } from 'motion/react';
import { AppLanguage, BinderPage, BinderTab } from '../data/studioData';
import {
  GLOBAL_BODY_TYPOGRAPHY,
  getAccessibleAccentColor,
  getInheritedDetailTypography,
} from '../data/typographySystem';
import { getCategoryOrDetailContent } from '../data/categoryContent';
import { CategoryMotifSvg } from './CategoryMotifSvg';
import { ExternalLinkIcon } from './ExperienceIcons';
import { FixedTermExperiencesShowcase } from './FixedTermExperiencesShowcase';
import { FreelanceExperiencesShowcase } from './FreelanceExperiencesShowcase';
import { InternshipExperiencesShowcase } from './InternshipExperiencesShowcase';
import { LicensedExperiencesShowcase } from './LicensedExperiencesShowcase';
import { RemoteExperiencesShowcase } from './RemoteExperiencesShowcase';
import { WorkshopExperiencesShowcase } from './WorkshopExperiencesShowcase';
import { OnTheJobTrainingExperienceCard } from './OnTheJobTrainingExperienceCard';
import {
  SarjanaTerapanLogistikShowcase,
  type StlSectionId,
} from '../stl/SarjanaTerapanLogistikShowcase';
import ArcMarqueeSection from './ArcMarqueeSection';
import AgendaCarousel from './AgendaCarousel';
import { getQuotesAgendaItems } from '../data/quotesAgendaData';
import CoverFlowSection from './CoverFlowSection';
import SocialMediaSection from './SocialMediaSection';

interface CategoryDetailCanvasProps {
  page: BinderPage;
  tab: BinderTab;
  activeLevel2Id: string | null;
  language: AppLanguage;
  visible: boolean;
  isDark: boolean;
  scrollContainerRef?: React.RefObject<HTMLDivElement | null>;
  onSelectLevel2: (subId: string | null) => void;
  onCollapseToHome: () => void;
}

export function CategoryDetailCanvas({
  page,
  tab,
  activeLevel2Id,
  language,
  visible,
  isDark,
  scrollContainerRef,
  onSelectLevel2,
  onCollapseToHome,
}: CategoryDetailCanvasProps) {
  if (!visible) return null;

  const isId = language === 'id';
  const typo = getInheritedDetailTypography(tab.id, activeLevel2Id);
  const content = getCategoryOrDetailContent(tab, activeLevel2Id, language);
  const activeSubTab = activeLevel2Id
    ? tab.subTabs.find((s) => s.id === activeLevel2Id) ?? null
    : null;

  const isCharacterCategory = tab.id === 'character';
  const isQuotesCategory = tab.id === 'quotes';
  const isApproachCategory = tab.id === 'approach';
  const isCareerCategory = tab.id === 'career';
  const isOpportunitiesCategory = tab.id === 'opportunities';
  const isPeopleCategory = tab.id === 'people';
  const isAffiliateOrReferral = tab.id === 'affiliate' || tab.id === 'referral';
  const isSocialMediaShowcase =
    tab.id === 'social-media' ||
    (tab.id === 'profile' && activeLevel2Id === 'profile-contacts');

  const isLightSurface = activeSubTab
    ? Boolean(activeSubTab.isLight)
    : Boolean(tab.isLight);

  const mixHexWithBlack = (hex: string, amount = 0.45): string => {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return '#18181B';
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if ([r, g, b].some(Number.isNaN)) return '#18181B';
    const dr = Math.round(r * (1 - amount));
    const dg = Math.round(g * (1 - amount));
    const db = Math.round(b * (1 - amount));
    return `#${dr.toString(16).padStart(2, '0')}${dg.toString(16).padStart(2, '0')}${db.toString(16).padStart(2, '0')}`;
  };

  const mixHexWithWhiteLocal = (hex: string, amount = 0.42): string => {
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
  };

  const accentColor = isCareerCategory
    ? isLightSurface
      ? '#132B4F'
      : '#DCEBFF'
    : isLightSurface
      ? mixHexWithBlack(typo.accentColor, 0.45)
      : mixHexWithWhiteLocal(getAccessibleAccentColor(typo.accentColor, true), 0.36);

  const bodyPrimaryText = isLightSurface ? 'text-zinc-950' : 'text-white';
  const bodyCopyText = isLightSurface ? 'text-zinc-950/90' : 'text-white/90';
  const bodySecondaryText = isLightSurface ? 'text-zinc-950/75' : 'text-white/80';
  const bodyMutedText = isLightSurface ? 'text-zinc-950/65' : 'text-white/70';
  const bodySubtleText = isLightSurface ? 'text-zinc-950/55' : 'text-white/60';
  const bodyDividerBorder = isLightSurface ? 'border-zinc-950/15' : 'border-white/15';
  const bodySectionDivider = isLightSurface ? 'border-zinc-950/12' : 'border-white/12';

  const educationSectionMap: Record<string, StlSectionId> = {
    'education-university': 'beranda',
    'education-major': 'akademik',
    'education-courses': 'akademik',
    'education-thesis': 'skripsi',
    'education-campus': 'galeri',
  };

  if (
    tab.id === 'education' &&
    activeLevel2Id &&
    activeLevel2Id in educationSectionMap
  ) {
    const initialSection = educationSectionMap[activeLevel2Id];
    return (
      <motion.div
        key={`${tab.id}-stl-${language}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto relative z-20 flex h-full w-full flex-col p-0"
      >
        <div
          ref={scrollContainerRef}
          data-scrollable-folio="true"
          className="flex h-full w-full flex-col overflow-y-auto overscroll-contain bg-[#EADBC8]"
        >
          <SarjanaTerapanLogistikShowcase
            initialSection={initialSection}
            scrollContainerRef={scrollContainerRef}
          />
        </div>
        {/* Feathered liquid-glass mist so TopPerchedBar blends seamlessly into the hero photo and scrolled sections */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-[88px] bg-gradient-to-b from-[#FAF8F4]/78 via-[#FAF8F4]/42 to-transparent backdrop-blur-[10px] [mask-image:linear-gradient(to_bottom,black_0%,black_56%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_56%,transparent_100%)] md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[56px] bg-gradient-to-l from-[#FAF8F4]/80 via-[#FAF8F4]/44 to-transparent backdrop-blur-[8px] [mask-image:linear-gradient(to_left,black_0%,black_56%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_left,black_0%,black_56%,transparent_100%)] md:hidden"
        />
      </motion.div>
    );
  }

  if (
    isCareerCategory &&
    (activeLevel2Id === 'career-internships' ||
      activeLevel2Id === 'career-freelance' ||
      activeLevel2Id === 'career-remote' ||
      activeLevel2Id === 'career-licensed' ||
      activeLevel2Id === 'career-workshop' ||
      activeLevel2Id === 'career-on-the-job-training' ||
      activeLevel2Id === 'career-fixed-indefinite-term')
  ) {
    return (
      <motion.div
        key={`${tab.id}-${activeLevel2Id}-${language}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto relative z-20 flex h-full w-full flex-col pt-12 pr-[44px] pb-4 pl-0 md:px-0 md:pt-[66.8px] md:pb-6"
      >
        <div
          ref={scrollContainerRef}
          data-scrollable-folio="true"
          style={{ fontFamily: GLOBAL_BODY_TYPOGRAPHY.fontStack }}
          className="flex h-full w-full flex-col overflow-y-auto overscroll-contain bg-transparent"
        >
          <div className="w-full mobile-scale-main">
            {activeLevel2Id === 'career-freelance' ? (
              <FreelanceExperiencesShowcase lang={language} />
            ) : activeLevel2Id === 'career-remote' ? (
              <RemoteExperiencesShowcase lang={language} />
            ) : activeLevel2Id === 'career-licensed' ? (
              <LicensedExperiencesShowcase lang={language} />
            ) : activeLevel2Id === 'career-workshop' ? (
              <WorkshopExperiencesShowcase lang={language} />
            ) : activeLevel2Id === 'career-on-the-job-training' ? (
              <OnTheJobTrainingExperienceCard lang={language} />
            ) : activeLevel2Id === 'career-fixed-indefinite-term' ? (
              <FixedTermExperiencesShowcase lang={language} />
            ) : (
              <InternshipExperiencesShowcase lang={language} />
            )}
          </div>
        </div>
      </motion.div>
    );
  }

  if (isAffiliateOrReferral) {
    return (
      <motion.div
        key={`${tab.id}-${activeLevel2Id ?? 'overview'}-${language}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto relative z-20 flex h-full w-full flex-col pt-10 pr-[44px] pb-4 pl-0 md:px-0 md:pt-[64px] md:pb-6"
      >
        <div
          ref={scrollContainerRef}
          data-scrollable-folio="true"
          style={{ fontFamily: GLOBAL_BODY_TYPOGRAPHY.fontStack }}
          className="flex h-full w-full flex-col justify-start overflow-y-auto overscroll-contain bg-transparent pt-2 md:pt-4"
        >
          <ArcMarqueeSection
            tabId={tab.id as 'affiliate' | 'referral'}
            activeLevel2Id={activeLevel2Id}
            language={language}
            isLightSurface={isLightSurface}
          />
        </div>
      </motion.div>
    );
  }

  if (isQuotesCategory) {
    const quotesAgendaItems = getQuotesAgendaItems(activeLevel2Id, language);
    const activeQuoteLabel = activeSubTab ? activeSubTab.label : tab.label;

    return (
      <motion.div
        key={`${tab.id}-${activeLevel2Id ?? 'overview'}-${language}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto relative z-20 flex h-full w-full flex-col pt-10 pr-[44px] pb-4 pl-0 md:px-0 md:pt-[64px] md:pb-6"
      >
        <div
          ref={scrollContainerRef}
          data-scrollable-folio="true"
          style={{ fontFamily: GLOBAL_BODY_TYPOGRAPHY.fontStack }}
          className="flex h-full w-full flex-col justify-center overflow-y-auto overscroll-contain bg-transparent px-0 py-4 md:py-6"
        >
          <AgendaCarousel
            items={quotesAgendaItems}
            intervalMs={5000}
            headingLabel={activeQuoteLabel}
            featuredLabel={isId ? 'Sorotan:' : 'Featured:'}
          />
        </div>
      </motion.div>
    );
  }

  if (isApproachCategory) {
    return (
      <motion.div
        key={`${tab.id}-${activeLevel2Id ?? 'overview'}-${language}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto relative z-20 flex h-full w-full flex-col pt-10 pr-[44px] pb-4 pl-0 md:px-0 md:pt-[64px] md:pb-6"
      >
        <div
          ref={scrollContainerRef}
          data-scrollable-folio="true"
          style={{ fontFamily: GLOBAL_BODY_TYPOGRAPHY.fontStack }}
          className="flex h-full w-full flex-col justify-center overflow-y-auto overscroll-contain bg-transparent"
        >
          <CoverFlowSection
            activeLevel2Id={activeLevel2Id}
            isLightSurface={isLightSurface}
          />
        </div>
      </motion.div>
    );
  }

  if (isSocialMediaShowcase) {
    return (
      <motion.div
        key={`${tab.id}-${activeLevel2Id ?? 'overview'}-${language}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto relative z-20 flex h-full w-full flex-col pt-10 pr-[44px] pb-4 pl-0 md:px-0 md:pt-[64px] md:pb-6"
      >
        <div
          ref={scrollContainerRef}
          data-scrollable-folio="true"
          style={{ fontFamily: GLOBAL_BODY_TYPOGRAPHY.fontStack }}
          className="flex h-full w-full flex-col justify-start overflow-y-auto overscroll-contain bg-transparent"
        >
          <SocialMediaSection
            activeLevel2Id={activeLevel2Id}
            language={language}
            isLightSurface={isLightSurface}
          />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      key={`${tab.id}-${activeLevel2Id ?? 'overview'}-${language}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-auto relative z-20 flex h-full w-full flex-col pt-3 pr-[44px] pb-3 pl-0 md:px-0 md:pt-[64px] md:pb-6"
    >
      {/* Reading Sheet embedded seamlessly directly on the colored binder background */}
      <div
        ref={scrollContainerRef}
        data-scrollable-folio="true"
        style={{ fontFamily: GLOBAL_BODY_TYPOGRAPHY.fontStack }}
        className={`mx-auto flex h-full w-full max-w-[1160px] flex-col overflow-y-auto overscroll-contain bg-transparent px-5 pt-6 pb-12 md:px-12 md:pt-8 md:pb-16 lg:px-16 ${bodyPrimaryText}`}
      >
        <div className="mx-auto w-full max-w-[820px]">
          {/* Breadcrumb & Level Navigation (strictly Source Sans 3) */}
          <nav
            aria-label={isId ? 'Navigasi Remah Roti' : 'Breadcrumb'}
            className={`mb-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-[14.5px] leading-[1.4] ${bodyMutedText}`}
          >
            <button
              type="button"
              onClick={onCollapseToHome}
              className={`cursor-pointer transition-colors focus:outline-none focus-visible:underline ${
                isLightSurface ? 'hover:text-zinc-950' : 'hover:text-white'
              }`}
            >
              {page.label}
            </button>
            <span
              aria-hidden="true"
              className={isLightSurface ? 'text-zinc-950/40' : 'text-white/45'}
            >
              /
            </span>
            <button
              type="button"
              onClick={() => onSelectLevel2(null)}
              style={{ color: !activeSubTab ? accentColor : undefined }}
              className={`cursor-pointer transition-colors focus:outline-none focus-visible:underline ${
                isLightSurface ? 'hover:text-zinc-950' : 'hover:text-white'
              } ${!activeSubTab ? 'font-semibold' : 'font-normal'}`}
            >
              {tab.label}
            </button>
            {activeSubTab && (
              <>
                <span
                  aria-hidden="true"
                  className={isLightSurface ? 'text-zinc-950/40' : 'text-white/45'}
                >
                  /
                </span>
                <span
                  style={{ color: accentColor }}
                  className="font-semibold"
                >
                  {activeSubTab.label}
                </span>
              </>
            )}
          </nav>

          {/* Header Block with Responsive Full Category Motif Illustration */}
          <header className={`border-b pb-8 ${bodyDividerBorder}`}>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
              <div className="min-w-0 flex-1">
                <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14.5px] leading-[1.4]">
                  <span
                    style={{ backgroundColor: accentColor }}
                    aria-hidden="true"
                    className="inline-block h-[10px] w-[2px]"
                  />
                  <span
                    style={{ color: accentColor }}
                    className="font-semibold tracking-[0.01em]"
                  >
                    {content.kicker}
                  </span>
                  <span
                    aria-hidden="true"
                    className={isLightSurface ? 'text-zinc-950/40' : 'text-white/45'}
                  >
                    ·
                  </span>
                  <span className={`font-normal tabular-nums ${bodyMutedText}`}>
                    {typo.family} {typo.headingWeight}
                  </span>
                </div>

                {/* Category or Inherited Detail H1 */}
                <h1
                  style={{
                    fontFamily: typo.fontStack,
                    fontWeight: typo.headingWeight,
                    fontStyle: 'normal',
                    fontSize: 'clamp(1.875rem, 1.4vw + 1.45rem, 2.875rem)',
                    lineHeight: 1.16,
                  }}
                  className={`max-w-[24ch] tracking-[-0.015em] text-balance ${bodyPrimaryText}`}
                >
                  {content.ownerHighlight && content.title.startsWith(content.ownerHighlight) ? (
                    <>
                      <span style={{ color: accentColor }}>{content.ownerHighlight}</span>
                      <span>{content.title.slice(content.ownerHighlight.length)}</span>
                    </>
                  ) : (
                    content.title
                  )}
                </h1>

                {/* Lead Tagline (Source Sans 3 Regular 400, 16-20px) */}
                <p
                  style={{
                    fontFamily: GLOBAL_BODY_TYPOGRAPHY.fontStack,
                    fontSize: 'clamp(1rem, 0.25vw + 0.94rem, 1.1875rem)',
                    lineHeight: 1.55,
                  }}
                  className={`mt-4 max-w-[66ch] font-normal ${bodySecondaryText}`}
                >
                  {content.lead}
                </p>

                {/* Unboxed Clean Metadata */}
                <p
                  className={`mt-4 text-[14.5px] leading-[1.45] font-normal tabular-nums ${bodySubtleText}`}
                >
                  {content.metaLine}
                </p>
              </div>

              {/* Optical Full Editorial Motif Pair (stacked vertically beside header on tablet/desktop) */}
              <div className="order-first flex shrink-0 flex-row items-center gap-4 sm:order-last sm:flex-col sm:gap-3 sm:pt-1">
                <CategoryMotifSvg
                  categoryId={tab.id}
                  variant="full"
                  motifSlot="primary"
                  isDark={!isLightSurface}
                  className="h-14 w-14 md:h-20 md:w-20"
                />
                <CategoryMotifSvg
                  categoryId={tab.id}
                  variant="full"
                  motifSlot="secondary"
                  isDark={!isLightSurface}
                  className="h-14 w-14 md:h-20 md:w-20"
                />
              </div>
            </div>
          </header>

          {/* Reading Sections Body */}
          <div
            className={
              isCharacterCategory
                ? 'mt-10 space-y-14 md:mt-12 md:space-y-16'
                : 'mt-8 space-y-10 md:mt-10 md:space-y-12'
            }
          >
            {content.sections.map((section) => (
              <article
                key={section.id}
                className={
                  isCharacterCategory
                    ? `border-b pb-12 last:border-b-0 ${bodySectionDivider}`
                    : `border-b pb-9 last:border-b-0 ${bodySectionDivider}`
                }
              >
                {/* Section / Level 2 Heading (always inherits parent category font & weight!) */}
                <h2
                  style={{
                    fontFamily: isCareerCategory || isOpportunitiesCategory
                      ? GLOBAL_BODY_TYPOGRAPHY.fontStack
                      : typo.fontStack,
                    fontWeight: typo.headingWeight,
                    fontSize: 'clamp(1.375rem, 0.55vw + 1.2rem, 1.8125rem)',
                    lineHeight: 1.22,
                  }}
                  className={`max-w-[34ch] tracking-[-0.01em] ${bodyPrimaryText}`}
                >
                  {section.heading}
                </h2>

                {/* Optional Level 3 Subheading inheriting parent family cleanly */}
                {section.subheading && (
                  <h3
                    style={{
                      fontFamily: typo.fontStack,
                      fontWeight: typo.headingWeight,
                      color: accentColor,
                      fontSize: 'clamp(1.125rem, 0.35vw + 1rem, 1.375rem)',
                      lineHeight: 1.25,
                    }}
                    className="mt-2.5 max-w-[44ch]"
                  >
                    {section.subheading}
                  </h3>
                )}

                {/* Career Special Rule: Org + Period differentiated via weight/size in Source Sans 3 */}
                {isCareerCategory && (section.roleOrOrg || section.period) && (
                  <div className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    {section.roleOrOrg && (
                      <span
                        style={{ color: accentColor }}
                        className="text-[16px] font-semibold"
                      >
                        {section.roleOrOrg}
                      </span>
                    )}
                    {section.roleOrOrg && section.period && (
                      <span
                        aria-hidden="true"
                        className={
                          isLightSurface ? 'text-zinc-950/40' : 'text-white/45'
                        }
                      >
                        ·
                      </span>
                    )}
                    {section.period && (
                      <span
                        className={`text-[14.5px] font-normal tabular-nums ${bodySubtleText}`}
                      >
                        {section.period}
                      </span>
                    )}
                  </div>
                )}

                {/* Opportunities Special Rule: Type, Location, Deadline & plain-text Open/Terbuka status in Source Sans 3 Regular */}
                {isOpportunitiesCategory && (
                  <div className={`mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14.5px] leading-[1.45] font-normal tabular-nums ${bodyMutedText}`}>
                    {section.statusText && (
                      <span
                        style={{ color: accentColor }}
                        className="font-normal"
                      >
                        {section.statusText}
                      </span>
                    )}
                    {section.opportunityType && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{section.opportunityType}</span>
                      </>
                    )}
                    {section.location && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{section.location}</span>
                      </>
                    )}
                    {section.deadline && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{section.deadline}</span>
                      </>
                    )}
                  </div>
                )}

                {/* Portfolio Special Rule: Contribution role & year in Source Sans 3 */}
                {!isCareerCategory && (section.roleOrOrg || section.period) && (
                  <p className={`mt-2 text-[14.5px] leading-[1.45] font-normal tabular-nums ${bodyMutedText}`}>
                    {[section.roleOrOrg, section.period]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                )}

                {/* Generic Date / Lifespan / Metadata line in Source Sans 3 Regular 400 */}
                {section.dateOrMeta && (
                  <p
                    className={`mt-2 text-[14.5px] leading-[1.45] font-normal tabular-nums ${
                      isPeopleCategory ? bodyMutedText : bodySubtleText
                    }`}
                  >
                    {section.dateOrMeta}
                  </p>
                )}

                {/* Quotes Special Rule: Focused short quote set in Lora Italic 400 */}
                {isQuotesCategory && section.quoteText && (
                  <blockquote className="mt-5 max-w-[58ch] py-1">
                    <p
                      style={{
                        fontFamily: typo.fontStack,
                        fontWeight: 400,
                        fontStyle: 'italic',
                        fontSize: 'clamp(1.25rem, 0.7vw + 1rem, 1.625rem)',
                        lineHeight: 1.48,
                        color: accentColor,
                      }}
                    >
                      {section.quoteText}
                    </p>
                    {(section.quoteAttribution || section.quoteSource) && (
                      <footer className={`mt-3 text-[14.5px] font-normal ${bodyMutedText}`}>
                        <span className={`font-semibold ${bodyPrimaryText}`}>
                          {section.quoteAttribution}
                        </span>
                        {section.quoteSource && (
                          <span> — {section.quoteSource}</span>
                        )}
                      </footer>
                    )}
                  </blockquote>
                )}

                {/* Works Special Rule: Spacious framed cover or cinema still */}
                {section.mediaImage && (
                  <figure className="mt-5 mb-5">
                    <div
                      className={`overflow-hidden rounded-[8px] border ${bodyDividerBorder} ${
                        isLightSurface ? 'bg-zinc-950/5' : 'bg-white/10'
                      } ${
                        section.mediaAspect === 'book'
                          ? 'aspect-[3/4] w-full max-w-[230px]'
                          : section.mediaAspect === 'square'
                            ? 'aspect-square w-full max-w-[260px]'
                            : 'aspect-[4/3] w-full max-w-[460px]'
                      }`}
                    >
                      <img
                        src={section.mediaImage}
                        alt={section.mediaAlt ?? section.heading}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {section.mediaCaption && (
                      <figcaption className={`mt-2.5 max-w-[60ch] text-[14px] leading-[1.45] font-normal ${bodySubtleText}`}>
                        {section.mediaCaption}
                      </figcaption>
                    )}
                  </figure>
                )}

                {/* Reading Body Copy — Source Sans 3 Regular 400, 16-18px, 60-75ch column */}
                <div className="mt-4 max-w-[66ch] space-y-4">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      style={{
                        fontFamily: GLOBAL_BODY_TYPOGRAPHY.fontStack,
                      }}
                      className={`text-[16.5px] leading-[1.65] font-normal md:text-[17.5px] ${bodyCopyText}`}
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul
                      style={{
                        fontFamily: GLOBAL_BODY_TYPOGRAPHY.fontStack,
                      }}
                      className={`list-disc space-y-2.5 pl-5 text-[16px] leading-[1.62] font-normal md:text-[17px] ${bodyCopyText} ${
                        isLightSurface ? 'marker:text-zinc-950/50' : 'marker:text-white/55'
                      }`}
                    >
                      {section.bullets.map((item, bIdx) => (
                        <li key={bIdx}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {section.externalUrl && (
                    <div className="pt-1">
                      <a
                        href={section.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: accentColor }}
                        className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold hover:underline"
                      >
                        <span>
                          {isId
                            ? 'Lihat Sertifikat / Surat Pengalaman'
                            : 'View Certificate / Experience Letter'}
                        </span>
                        <ExternalLinkIcon size={15} />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
