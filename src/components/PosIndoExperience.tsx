import React, { memo, useMemo, useState } from 'react';
import type { PosIndoExperienceProps } from '../data/internshipExperiences';
import { ExternalLinkIcon } from './ExperienceIcons';
import { ExperiencePhotoGrid } from './ExperiencePhotoGrid';
import { ExperienceTimeline } from './ExperienceTimeline';

export type { PosIndoExperienceProps };

export const PosIndoExperience = memo(function PosIndoExperience({
  company,
  companyLogo,
  companyUrl = 'https://drive.google.com/file/d/1KOLOerblpTaKTIVoJdEpZKFegU5Yg4Kz/view?usp=sharing',
  tagColor = '#E64A19',
  positions,
  lang = 'id',
}: PosIndoExperienceProps) {
  const [logoError, setLogoError] = useState(false);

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

  const monogram = company.split('\n')[0]?.slice(0, 6) || 'PosIND';

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg bg-[#F2F0EF] shadow-md transition-shadow hover:shadow-lg dark:bg-[#3D3D3D]">
      {/* Header with Logo and Company */}
      <div className="flex items-center justify-between gap-3 px-5 py-1.5 transition-colors sm:py-2 dark:bg-[#3D3D3D]">
        <div className="flex items-center gap-3 sm:gap-3.5">
          {companyLogo && (
            <div className="flex h-[52px] w-20 shrink-0 items-center justify-center sm:h-[60px] sm:w-[92px]">
              {logoError ? (
                <div
                  style={{ borderColor: tagColor, color: tagColor }}
                  className="flex h-10 w-16 items-center justify-center rounded-md border border-dashed text-xs font-semibold tracking-wide dark:bg-[#2F3134]"
                >
                  {monogram}
                </div>
              ) : (
                <img
                  src={companyLogo}
                  alt={`${company} logo`}
                  loading="eager"
                  decoding="async"
                  onError={() => setLogoError(true)}
                  className="max-h-full max-w-full object-contain transition-all duration-300 dark:brightness-0 dark:invert dark:opacity-95 dark:hover:opacity-100"
                />
              )}
            </div>
          )}
          <div>
            <h3 className="whitespace-pre-line font-serif text-[17px] leading-[1.28] text-[#222222] sm:text-[18.5px] dark:text-[#F2F0EF]">
              {company}
            </h3>
          </div>
        </div>
        <a
          href={companyUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            lang === 'en'
              ? 'Open certificate for PT Pos Indonesia'
              : 'Buka sertifikat PT Pos Indonesia'
          }
          className="ml-auto flex shrink-0 items-center justify-center text-[#5B6572] transition-colors hover:text-[#222222] dark:text-[#F2F0EF]/70 dark:hover:text-[#F2F0EF]"
          onClick={(e) => e.stopPropagation()}
        >
          <ExternalLinkIcon size={18} />
        </a>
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
        </div>
      </div>
    </div>
  );
});
