import React from 'react';
import type { AppLanguage } from '../data/studioData';
import { kaituoHalocokoOjtData } from '../data/ojtExperiences';
import { ExperienceCard } from './ExperienceCard';

interface OnTheJobTrainingExperienceCardProps {
  lang: AppLanguage;
}

export function OnTheJobTrainingExperienceCard({
  lang,
}: OnTheJobTrainingExperienceCardProps) {
  return (
    <section
      aria-label={
        lang === 'en'
          ? 'On-the-Job Training Experience Card'
          : 'Kartu Pengalaman Pelatihan Kerja Lapangan'
      }
      className="flex w-full items-start justify-center px-3 py-3 md:px-6"
    >
      <div className="w-[138vw] md:w-[550px] experience-scale-mobile shrink-0">
        <ExperienceCard {...kaituoHalocokoOjtData} lang={lang} />
      </div>
    </section>
  );
}
