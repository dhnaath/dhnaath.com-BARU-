import React from 'react';
import type { AppLanguage } from '../data/studioData';
import {
  grabShopeeMaximData,
  mufData,
} from '../data/freelanceExperiences';
import { ExperienceCard } from './ExperienceCard';

interface FreelanceExperiencesShowcaseProps {
  lang: AppLanguage;
}

export function FreelanceExperiencesShowcase({
  lang,
}: FreelanceExperiencesShowcaseProps) {
  return (
    <section
      aria-label={
        lang === 'en'
          ? 'Freelance Experience Cards'
          : 'Pengalaman Pekerja Lepas'
      }
      className="flex w-full flex-wrap items-start justify-center gap-[10pt] px-3 py-3 md:px-6"
    >
      {/* MUF */}
      <div className="w-[138vw] md:w-[550px] experience-scale-mobile shrink-0">
        <ExperienceCard {...mufData} lang={lang} />
      </div>

      {/* Grab / Shopee / Maxim */}
      <div className="w-[138vw] md:w-[550px] experience-scale-mobile shrink-0">
        <ExperienceCard {...grabShopeeMaximData} lang={lang} />
      </div>
    </section>
  );
}
