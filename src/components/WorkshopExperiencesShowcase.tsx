import React from 'react';
import type { AppLanguage } from '../data/studioData';
import { uptPelatihanData } from '../data/workshopExperiences';
import { ExperienceCard } from './ExperienceCard';

interface WorkshopExperiencesShowcaseProps {
  lang: AppLanguage;
}

export function WorkshopExperiencesShowcase({
  lang,
}: WorkshopExperiencesShowcaseProps) {
  return (
    <section
      aria-label={
        lang === 'en'
          ? 'Workshop Experience Card'
          : 'Pengalaman Lokakarya'
      }
      className="flex w-full items-start justify-center px-3 py-3 md:px-6"
    >
      <div className="w-[138vw] md:w-[550px] experience-scale-mobile shrink-0">
        <ExperienceCard {...uptPelatihanData} lang={lang} />
      </div>
    </section>
  );
}
