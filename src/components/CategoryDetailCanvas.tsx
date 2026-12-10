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
  const isCareerCategory = tab.id === 'career';
  const isOpportunitiesCategory = tab.id === 'opportunities';
  const isPeopleCategory = tab.id === 'people';

  const isCareerLightBody = activeSubTab
    ? Boolean(activeSubTab.isLight)
    : Boolean(tab.isLight);
  const accentColor = isCareerCategory
    ? isCareerLightBody
      ? '#132B4F'
      : '#DCEBFF'
    : getAccessibleAccentColor(typo.accentColor, isDark);

  const bodyPrimaryText = isCareerCategory
    ? isCareerLightBody
      ? 'text-zinc-950'
      : 'text-white'
    : 'text-zinc-950 dark:text-[#E8E4DC]';
  const bodyCopyText = isCareerCategory
    ? isCareerLightBody
      ? 'text-zinc-950/90'
      : 'text-white/90'
    : 'text-zinc-800 dark:text-zinc-200';
  const bodySecondaryText = isCareerCategory
    ? isCareerLightBody
      ? 'text-zinc-950/75'
      : 'text-white/80'
    : 'text-zinc-700 dark:text-zinc-300';
  const bodyMutedText = isCareerCategory
    ? isCareerLightBody
      ? 'text-zinc-950/65'
      : 'text-white/70'
    : 'text-zinc-600 dark:text-zinc-400';
  const bodySubtleText = isCareerCategory
    ? isCareerLightBody
      ? 'text-zinc-950/55'
      : 'text-white/60'
    : 'text-zinc-500 dark:text-zinc-400';
  const bodyDividerBorder = isCareerCategory
    ? isCareerLightBody
      ? 'border-zinc-950/15'
      : 'border-white/15'
    : 'border-zinc-950/10 dark:border-white/10';
  const bodySectionDivider = isCareerCategory
    ? isCareerLightBody
      ? 'border-zinc-950/12'
      : 'border-white/12'
    : 'border-zinc-950/8 dark:border-white/8';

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
        className="pointer-events-auto relative z-20 flex h-full w-full flex-col pt-12 pr-[44px] pb-4 pl-0 md:px-0 md:pt-[64px] md:pb-6"
      >
        <div
          ref={scrollContainerRef}
          data-scrollable-folio="true"
          style={{ fontFamily: GLOBAL_BODY_TYPOGRAPHY.fontStack }}
          className="flex h-full w-full flex-col overflow-y-auto overscroll-contain bg-transparent"
        >
          <div className="my-auto w-full">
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

  return (
    <motion.div
      key={`${tab.id}-${activeLevel2Id ?? 'overview'}-${language}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className={
        isCareerCategory
          ? 'pointer-events-auto relative z-20 flex h-full w-full flex-col pt-3 pr-[44px] pb-3 pl-0 md:px-0 md:pt-[64px] md:pb-6'
          : 'pointer-events-auto relative z-20 flex h-full w-full flex-col pt-3 pr-[44px] pb-3 pl-3 md:px-8 md:pt-[64px] md:pb-6 lg:px-12'
      }
    >
      {/* Reading Sheet (transparent & seamless directly on body for Career; framed Ivory Sheet for other categories) */}
      <div
        ref={scrollContainerRef}
        data-scrollable-folio="true"
        style={{ fontFamily: GLOBAL_BODY_TYPOGRAPHY.fontStack }}
        className={
          isCareerCategory
            ? `mx-auto flex h-full w-full max-w-[1160px] flex-col overflow-y-auto overscroll-contain bg-transparent px-5 pt-6 pb-12 md:px-12 md:pt-8 md:pb-16 lg:px-16 ${bodyPrimaryText}`
            : 'mx-auto flex h-full w-full max-w-[1160px] flex-col overflow-y-auto overscroll-contain rounded-[10px] border border-zinc-950/10 bg-[#FAF8F4] px-5 pt-12 pb-12 text-[#1C1B18] shadow-[0_8px_30px_rgba(9,9,11,0.08)] md:px-12 md:pt-9 md:pb-16 lg:px-16 dark:border-white/10 dark:bg-[#171A1D] dark:text-[#E8E4DC]'
        }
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
                isCareerCategory
                  ? isCareerLightBody
                    ? 'hover:text-zinc-950'
                    : 'hover:text-white'
                  : 'hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              {page.label}
            </button>
            <span
              aria-hidden="true"
              className={
                isCareerCategory
                  ? isCareerLightBody
                    ? 'text-zinc-950/40'
                    : 'text-white/45'
                  : 'text-zinc-400 dark:text-zinc-600'
              }
            >
              /
            </span>
            <button
              type="button"
              onClick={() => onSelectLevel2(null)}
              style={{ color: !activeSubTab ? accentColor : undefined }}
              className={`cursor-pointer transition-colors focus:outline-none focus-visible:underline ${
                isCareerCategory
                  ? isCareerLightBody
                    ? 'hover:text-zinc-950'
                    : 'hover:text-white'
                  : 'hover:text-zinc-950 dark:hover:text-white'
              } ${!activeSubTab ? 'font-semibold' : 'font-normal'}`}
            >
              {tab.label}
            </button>
            {activeSubTab && (
              <>
                <span
                  aria-hidden="true"
                  className={
                    isCareerCategory
                      ? isCareerLightBody
                        ? 'text-zinc-950/40'
                        : 'text-white/45'
                      : 'text-zinc-400 dark:text-zinc-600'
                  }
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
                    className={
                      isCareerCategory
                        ? isCareerLightBody
                          ? 'text-zinc-950/40'
                          : 'text-white/45'
                        : 'text-zinc-400 dark:text-zinc-600'
                    }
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
                  isDark={isCareerCategory ? !isCareerLightBody : isDark}
                  className="h-14 w-14 md:h-20 md:w-20"
                />
                <CategoryMotifSvg
                  categoryId={tab.id}
                  variant="full"
                  motifSlot="secondary"
                  isDark={isCareerCategory ? !isCareerLightBody : isDark}
                  className="h-14 w-14 md:h-20 md:w-20"
                />
              </div>
            </div>
          </header>

          {/* In-sheet Level 2 Navigation Tabs (allows direct 1-click exploration on both 390px and 1440px) */}
          <div
            role="navigation"
            aria-label={
              isId
                ? `Subbagian ${tab.label}`
                : `${tab.label} Subsections`
            }
            className={`flex flex-wrap items-center gap-1.5 border-b py-3.5 ${bodyDividerBorder}`}
          >
            <button
              type="button"
              onClick={() => onSelectLevel2(null)}
              style={{
                color: !activeSubTab ? accentColor : undefined,
                borderBottomColor: !activeSubTab ? accentColor : 'transparent',
              }}
              className={`cursor-pointer border-b-2 px-2.5 py-1.5 text-[14.5px] whitespace-nowrap transition-colors focus:outline-none ${
                isCareerCategory
                  ? isCareerLightBody
                    ? 'focus-visible:ring-2 focus-visible:ring-zinc-950'
                    : 'focus-visible:ring-2 focus-visible:ring-white'
                  : 'focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-white'
              } ${
                !activeSubTab
                  ? 'font-semibold'
                  : isCareerCategory
                    ? isCareerLightBody
                      ? 'font-normal text-zinc-950/65 hover:text-zinc-950'
                      : 'font-normal text-white/70 hover:text-white'
                    : 'font-normal text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              {isId ? 'Ringkasan' : 'Overview'}
            </button>
            {tab.subTabs.map((sub) => {
              const selected = sub.id === activeLevel2Id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => onSelectLevel2(sub.id)}
                  style={{
                    color: selected ? accentColor : undefined,
                    borderBottomColor: selected ? accentColor : 'transparent',
                  }}
                  className={`cursor-pointer border-b-2 px-2.5 py-1.5 text-[14.5px] whitespace-nowrap transition-colors focus:outline-none ${
                    isCareerCategory
                      ? isCareerLightBody
                        ? 'focus-visible:ring-2 focus-visible:ring-zinc-950'
                        : 'focus-visible:ring-2 focus-visible:ring-white'
                      : 'focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-white'
                  } ${
                    selected
                      ? 'font-semibold'
                      : isCareerCategory
                        ? isCareerLightBody
                          ? 'font-normal text-zinc-950/65 hover:text-zinc-950'
                          : 'font-normal text-white/70 hover:text-white'
                        : 'font-normal text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {sub.label}
                </button>
              );
            })}
          </div>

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
                  className={`max-w-[34ch] tracking-[-0.01em] ${
                    isCareerCategory
                      ? bodyPrimaryText
                      : 'text-zinc-950 dark:text-zinc-50'
                  }`}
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
                          isCareerLightBody ? 'text-zinc-950/40' : 'text-white/45'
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
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14.5px] leading-[1.45] font-normal text-zinc-600 tabular-nums dark:text-zinc-400">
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
                  <p className="mt-2 text-[14.5px] leading-[1.45] font-normal text-zinc-600 tabular-nums dark:text-zinc-400">
                    {[section.roleOrOrg, section.period]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                )}

                {/* Generic Date / Lifespan / Metadata line in Source Sans 3 Regular 400 */}
                {section.dateOrMeta && (
                  <p
                    className={`mt-2 text-[14.5px] leading-[1.45] font-normal tabular-nums ${
                      isPeopleCategory
                        ? 'text-zinc-600 dark:text-zinc-400'
                        : 'text-zinc-500 dark:text-zinc-400'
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
                      <footer className="mt-3 text-[14.5px] font-normal text-zinc-600 dark:text-zinc-400">
                        <span className="font-semibold text-zinc-800 dark:text-zinc-200">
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
                      className={`overflow-hidden rounded-[8px] border border-zinc-950/10 bg-zinc-200/60 dark:border-white/10 dark:bg-zinc-900 ${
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
                      <figcaption className="mt-2.5 max-w-[60ch] text-[14px] leading-[1.45] font-normal text-zinc-500 dark:text-zinc-400">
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
                        isCareerCategory
                          ? isCareerLightBody
                            ? 'marker:text-zinc-950/50'
                            : 'marker:text-white/55'
                          : 'marker:text-zinc-400 dark:marker:text-zinc-500'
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
