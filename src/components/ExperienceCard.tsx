import React, { memo, useState } from 'react';
import type { ExperienceCardProps } from '../data/internshipExperiences';
import { CalendarIcon, ExternalLinkIcon, MapPinIcon } from './ExperienceIcons';
import { ExperiencePhotoGrid } from './ExperiencePhotoGrid';

export type { ExperienceCardProps };

function MultiLogoTile({
  src,
  darkSrc,
  idx,
  label,
  tagColor,
}: {
  src: string;
  darkSrc?: string;
  idx: number;
  label?: string;
  tagColor: string;
}) {
  const [failed, setFailed] = useState(false);
  const [darkFailed, setDarkFailed] = useState(false);

  const sizeClass =
    label === 'Aice'
      ? 'w-[54px] h-[44px] sm:w-[68px] sm:h-[52px]'
      : label === 'Halocoko'
        ? 'w-[52px] h-[42px] sm:w-[64px] sm:h-[50px]'
        : 'w-[58px] h-[46px] sm:w-[72px] sm:h-[56px]';

  return (
    <div className={`${sizeClass} shrink-0 flex items-center justify-center`}>
      {!failed ? (
        <img
          src={src}
          alt={label ? `${label} logo` : `Logo ${idx + 1}`}
          loading="eager"
          decoding="async"
          onError={() => setFailed(true)}
          className={`max-h-full max-w-full object-contain transition-all duration-300 ${darkSrc ? 'dark:hidden' : 'dark:brightness-0 dark:invert dark:opacity-95 dark:hover:opacity-100'}`}
        />
      ) : !darkSrc ? (
        <div
          style={{ borderColor: tagColor, color: tagColor }}
          className="flex h-11 w-16 items-center justify-center rounded-md border border-dashed text-[11px] font-semibold tracking-wide dark:bg-[#2F3134]"
        >
          {label ?? `L${idx + 1}`}
        </div>
      ) : null}
      {darkSrc && !darkFailed && (
        <img
          src={darkSrc}
          alt={label ? `${label} logo` : `Logo ${idx + 1}`}
          loading="eager"
          decoding="async"
          onError={() => setDarkFailed(true)}
          className="hidden max-h-full max-w-full object-contain transition-all duration-300 dark:block dark:opacity-95 dark:hover:opacity-100"
        />
      )}
      {darkSrc && failed && (
        <div
          style={{ borderColor: tagColor, color: tagColor }}
          className="flex h-11 w-16 items-center justify-center rounded-md border border-dashed text-[10px] font-semibold tracking-wide dark:hidden dark:bg-[#2F3134]"
        >
          {label ?? `L${idx + 1}`}
        </div>
      )}
      {darkSrc && darkFailed && (
        <div
          style={{ borderColor: tagColor, color: tagColor }}
          className="hidden h-11 w-16 items-center justify-center rounded-md border border-dashed text-[10px] font-semibold tracking-wide dark:flex dark:bg-[#2F3134]"
        >
          {label ?? `L${idx + 1}`}
        </div>
      )}
    </div>
  );
}

export const ExperienceCard = memo(function ExperienceCard({
  title,
  company,
  location,
  period,
  periodEn,
  tagColor = '#D32F2F',
  image,
  images,
  imageLayout,
  licenses,
  companyLogo,
  companyLogoDark,
  companyLogos,
  companyLogosDark,
  companyLogoLabels,
  companyUrl,
  lang = 'id',
}: ExperienceCardProps) {
  const [lightLogoError, setLightLogoError] = useState(false);
  const [darkLogoError, setDarkLogoError] = useState(false);
  const photoList = images && images.length > 0 ? images : image ? [image] : [];
  const companyLabel = typeof company === 'string' ? company : title;
  const monogram = companyLabel.split('\n')[0]?.slice(0, 6) || 'EXP';

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg bg-[#F2F0EF] shadow-md transition-shadow hover:shadow-lg dark:bg-[#3D3D3D]">
      {/* Header with Logo and Company */}
      <div className="flex items-center justify-between gap-3 px-5 py-1.5 transition-colors sm:py-2 dark:bg-[#3D3D3D]">
        <div
          className={`flex min-w-0 items-center ${
            companyLogos && companyLogos.length > 0
              ? 'gap-3 sm:gap-4'
              : 'gap-3 sm:gap-3.5'
          }`}
        >
          {companyLogos && companyLogos.length > 0 ? (
            <div className="flex shrink-0 items-center gap-2.5 sm:gap-3.5">
              {companyLogos.map((logo, idx) => (
                <MultiLogoTile
                  key={`${logo}-${idx}`}
                  src={logo}
                  darkSrc={companyLogosDark?.[idx]}
                  idx={idx}
                  label={companyLogoLabels?.[idx]}
                  tagColor={tagColor}
                />
              ))}
            </div>
          ) : companyLogo ? (
            <div className="flex h-[52px] w-20 shrink-0 items-center justify-center sm:h-[60px] sm:w-[92px]">
              {!lightLogoError ? (
                <img
                  src={companyLogo}
                  alt={`${companyLabel} logo`}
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
                  className={`flex h-10 w-16 items-center justify-center rounded-md border border-dashed text-xs font-semibold tracking-wide dark:bg-[#2F3134] ${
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
                    alt={`${companyLabel} logo`}
                    loading="eager"
                    decoding="async"
                    onError={() => setDarkLogoError(true)}
                    className="hidden max-h-full max-w-full object-contain transition-all duration-300 dark:block dark:brightness-0 dark:invert dark:opacity-95 dark:hover:opacity-100"
                  />
                ) : (
                  <div
                    style={{ borderColor: tagColor, color: tagColor }}
                    className="hidden h-10 w-16 items-center justify-center rounded-md border border-dashed text-xs font-semibold tracking-wide dark:flex dark:bg-[#2F3134]"
                  >
                    {monogram}
                  </div>
                ))}
            </div>
          ) : null}
          <div className="min-w-0">
            <h3 className="whitespace-pre-line font-serif text-[17px] leading-[1.28] text-[#222222] sm:text-[18.5px] dark:text-[#F2F0EF]">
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
                ? `Open certificate for ${companyLabel}`
                : `Buka sertifikat ${companyLabel}`
            }
            className="ml-auto flex shrink-0 items-center justify-center text-[#5B6572] transition-colors hover:text-[#222222] dark:text-[#F2F0EF]/70 dark:hover:text-[#F2F0EF]"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLinkIcon size={18} />
          </a>
        )}
      </div>

      {/* Images & Details */}
      <div className="flex flex-1 flex-col justify-between">
        <ExperiencePhotoGrid
          images={photoList}
          alt={typeof company === 'string' ? company : 'Company'}
          imageLayout={imageLayout}
          accentColor={tagColor}
        />

        <div className="px-5 pt-3.5 pb-4 dark:bg-[#3D3D3D]">
          <div className="flex flex-col pb-0">
            <div className="relative pb-3 last:pb-0">
              <div className="flex items-start gap-4">
                {/* Timeline dot (single) */}
                <div className="relative z-10 mt-1 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[#3D3D3D] bg-[#F2F0EF] dark:border-[#F2F0EF] dark:bg-[#3D3D3D]" />

                <div className="flex-1 overflow-hidden">
                  <h4 className="mb-0.5 text-[14.5px] leading-snug font-semibold text-[#222222] dark:text-[#F2F0EF]">
                    {title}
                  </h4>

                  <div className="flex flex-col gap-0.5 text-[12.5px] leading-snug text-[#5B6572] dark:text-[#F2F0EF]/80">
                    {location && (
                      <div className="flex items-center gap-1.5">
                        <MapPinIcon size={14} />
                        <span>{location}</span>
                      </div>
                    )}
                    {period && (
                      <div className="flex items-center gap-1.5">
                        <CalendarIcon size={14} />
                        <span>{lang === 'en' && periodEn ? periodEn : period}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {licenses && (
            <div className="mt-3">
              <p className="mb-0.5 text-[13px] font-semibold text-[#222222] dark:text-[#F2F0EF]">
                {lang === 'en'
                  ? 'Professional Licenses:'
                  : 'Sertifikasi & Lisensi Profesional:'}
              </p>
              <p className="text-[12.5px] leading-snug text-[#5B6572] dark:text-[#F2F0EF]/80">{licenses}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});
