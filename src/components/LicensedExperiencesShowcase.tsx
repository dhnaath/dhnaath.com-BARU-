import React from 'react';
import type { AppLanguage } from '../data/studioData';
import { prudentialData } from '../data/licensedExperiences';
import { ExperienceCard } from './ExperienceCard';

interface LicensedExperiencesShowcaseProps {
  lang: AppLanguage;
}

export function LicensedExperiencesShowcase({
  lang,
}: LicensedExperiencesShowcaseProps) {
  return (
    <section
      aria-label={
        lang === 'en'
          ? 'Licensed Experience Card'
          : 'Pengalaman Berlisensi'
      }
      className="flex w-full items-start justify-center px-3 py-3 md:px-6"
    >
      <div className="w-[138vw] md:w-[550px] experience-scale-mobile shrink-0">
        <ExperienceCard {...prudentialData} lang={lang} />
      </div>
    </section>
  );
}
