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
      className="flex w-full flex-wrap items-stretch justify-center gap-6 px-3 py-4 md:px-8"
    >
      {/* MUF */}
      <div className="w-full max-w-[550px]">
        <ExperienceCard {...mufData} lang={lang} />
      </div>

      {/* Grab / Shopee / Maxim */}
      <div className="w-full max-w-[550px]">
        <ExperienceCard {...grabShopeeMaximData} lang={lang} />
      </div>
    </section>
  );
}
