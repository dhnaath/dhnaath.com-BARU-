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
      className="flex w-full justify-center px-3 py-3 md:px-6"
    >
      <div className="w-full max-w-[550px]">
        <ExperienceCard {...uptPelatihanData} lang={lang} />
      </div>
    </section>
  );
}
