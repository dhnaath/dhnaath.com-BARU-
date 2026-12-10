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

  return (
    <div className="flex h-[56px] w-[70px] shrink-0 items-center justify-center sm:h-[70px] sm:w-[91px]">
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
  description,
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
      <div className="flex items-center justify-between gap-4 px-6 py-2.5 transition-colors sm:py-3 dark:bg-[#3D3D3D]">
        <div
          className={`flex min-w-0 items-center ${
            companyLogos && companyLogos.length > 0
              ? 'gap-[calc(0.75rem+10pt)] sm:gap-[calc(1rem+10pt)]'
              : 'gap-3 sm:gap-4'
          }`}
        >
          {companyLogos && companyLogos.length > 0 ? (
            <div className="flex shrink-0 items-center gap-[calc(0.625rem+10pt)] sm:gap-[calc(0.875rem+10pt)]">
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
            <div className="flex h-[72px] w-24 shrink-0 items-center justify-center sm:h-[90px] sm:w-[120px]">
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
                    alt={`${companyLabel} logo`}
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
          ) : null}
          <div className="min-w-0">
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
                ? `Open certificate for ${companyLabel}`
                : `Buka sertifikat ${companyLabel}`
            }
            className="ml-auto flex shrink-0 items-center justify-center text-[#5B6572] transition-colors hover:text-[#222222] dark:text-[#F2F0EF]/70 dark:hover:text-[#F2F0EF]"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLinkIcon size={20} />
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

        <div className="px-6 py-6 pt-5 dark:bg-[#3D3D3D]">
          <div className="flex flex-col pb-0">
            <div className="relative pb-4 last:pb-0">
              <div className="flex items-start gap-6">
                {/* Timeline dot (single) */}
                <div className="relative z-10 mt-1.5 h-4 w-4 shrink-0 rounded-full border-2 border-[#3D3D3D] bg-[#F2F0EF] dark:border-[#F2F0EF] dark:bg-[#3D3D3D]" />

                <div className="flex-1 overflow-hidden">
                  <h4 className="mb-1 text-base font-semibold text-[#222222] dark:text-[#F2F0EF]">
                    {title}
                  </h4>

                  <div className="flex flex-col gap-1 text-sm text-[#5B6572] dark:text-[#F2F0EF]/80">
                    {location && (
                      <div className="flex items-center gap-2">
                        <MapPinIcon size={16} />
                        <span>{location}</span>
                      </div>
                    )}
                    {period && (
                      <div className="flex items-center gap-2">
                        <CalendarIcon size={16} />
                        <span>{lang === 'en' && periodEn ? periodEn : period}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {description && (
            <p className="mt-3 flex items-center gap-2 border-t border-black/10 pt-3 text-xs font-medium text-[#5B6572] dark:border-white/10 dark:text-[#F2F0EF]/75">
              <span
                style={{ backgroundColor: tagColor }}
                className="inline-block h-2 w-2 shrink-0 rounded-full"
                aria-hidden="true"
              />
              <span>{description.replace(/;\s*/g, ' · ')}</span>
            </p>
          )}

          {licenses && (
            <div className="mt-4">
              <p className="mb-1 text-sm font-semibold text-[#222222] dark:text-[#F2F0EF]">
                {lang === 'en'
                  ? 'Professional Licenses:'
                  : 'Sertifikasi & Lisensi Profesional:'}
              </p>
              <p className="text-sm text-[#5B6572] dark:text-[#F2F0EF]/80">{licenses}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});
