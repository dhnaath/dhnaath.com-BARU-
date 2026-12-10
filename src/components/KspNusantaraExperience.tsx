import React, { memo, useMemo, useState } from 'react';
import type { KspNusantaraExperienceProps } from '../data/fixedTermExperiences';
import { ExternalLinkIcon } from './ExperienceIcons';
import { ExperiencePhotoGrid } from './ExperiencePhotoGrid';
import { ExperienceTimeline } from './ExperienceTimeline';

export type { KspNusantaraExperienceProps };

export const KspNusantaraExperience = memo(function KspNusantaraExperience({
  company,
  companyLogo,
  companyLogoDark,
  companyUrl,
  description,
  tagColor = '#F57C00',
  positions,
  lang = 'id',
}: KspNusantaraExperienceProps) {
  const [lightLogoError, setLightLogoError] = useState(false);
  const [darkLogoError, setDarkLogoError] = useState(false);

  const allImages = useMemo(
    () =>
      Array.from(
        new Set(
          positions
            .flatMap((pos) => [
              pos.image,
              pos.image2,
              pos.image3,
              pos.image4,
              pos.image5,
            ])
            .filter((img): img is string => Boolean(img))
        )
      ),
    [positions]
  );

  const monogram = company.split('\n')[0]?.slice(0, 9) || 'KopnusPos';

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg bg-[#F2F0EF] shadow-md transition-shadow hover:shadow-lg dark:bg-[#3D3D3D]">
      {/* Header with Logo and Company */}
      <div className="flex items-center justify-between gap-4 px-6 py-2.5 transition-colors sm:py-3 dark:bg-[#3D3D3D]">
        <div className="flex items-center gap-4 sm:gap-5">
          {companyLogo && (
            <div className="flex h-[72px] w-24 shrink-0 items-center justify-center sm:h-[90px] sm:w-[120px]">
              {!lightLogoError ? (
                <img
                  src={companyLogo}
                  alt={`${company} logo`}
                  loading="eager"
                  decoding="async"
                  onError={() => setLightLogoError(true)}
                  className={`max-h-full max-w-full object-contain transition-all duration-300 dark:brightness-0 dark:invert dark:opacity-95 dark:hover:opacity-100 ${
                    companyLogoDark ? 'dark:hidden' : ''
                  }`}
                />
              ) : (
                <div
                  style={{ borderColor: tagColor, color: tagColor }}
                  className={`flex h-12 w-20 items-center justify-center rounded-md border border-dashed text-xs font-semibold tracking-wide dark:bg-[#2F3134] ${
                    companyLogoDark ? 'dark:hidden' : ''
                  }`}
                >
                  {monogram}
                </div>
              )}

              {companyLogoDark &&
                (!darkLogoError ? (
                  <img
                    src={companyLogoDark}
                    alt={`${company} logo`}
                    loading="eager"
                    decoding="async"
                    onError={() => setDarkLogoError(true)}
                    className="hidden max-h-full max-w-full object-contain transition-all duration-300 dark:block dark:brightness-0 dark:invert dark:opacity-95 dark:hover:opacity-100"
                  />
                ) : (
                  <div
                    style={{ borderColor: tagColor, color: tagColor }}
                    className="hidden h-12 w-20 items-center justify-center rounded-md border border-dashed text-xs font-semibold tracking-wide dark:flex dark:bg-[#2F3134]"
                  >
                    {monogram}
                  </div>
                ))}
            </div>
          )}
          <div>
            <h3 className="whitespace-pre-line font-serif text-xl text-[#222222] dark:text-[#F2F0EF]">
              {company}
            </h3>
          </div>
        </div>
        {companyUrl && (
          <a
            href={companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              lang === 'en'
                ? `Open details for ${company}`
                : `Buka tautan ${company}`
            }
            className="ml-auto flex shrink-0 items-center justify-center text-[#5B6572] transition-colors hover:text-[#222222] dark:text-[#F2F0EF]/70 dark:hover:text-[#F2F0EF]"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLinkIcon size={20} />
          </a>
        )}
      </div>

      {/* Images & Timeline */}
      <div className="flex flex-1 flex-col justify-between">
        <ExperiencePhotoGrid
          images={allImages}
          alt={company}
          accentColor={tagColor}
        />
        <div>
          <ExperienceTimeline positions={positions} lang={lang} />
          {description && (
            <div className="px-6 pb-5 dark:bg-[#3D3D3D]">
              <p className="flex items-center gap-2 border-t border-black/10 pt-3 text-xs font-medium text-[#5B6572] dark:border-white/10 dark:text-[#F2F0EF]/75">
                <span
                  style={{ backgroundColor: tagColor }}
                  className="inline-block h-2 w-2 shrink-0 rounded-full"
                  aria-hidden="true"
                />
                <span>{description.replace(/;\s*/g, ' · ')}</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});
