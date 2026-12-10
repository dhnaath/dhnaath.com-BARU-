import React from 'react';
import type { AppLanguage } from '../data/studioData';
import {
  posIndoData,
  toyotaAuto2000Data,
} from '../data/internshipExperiences';
import { ExperienceCard } from './ExperienceCard';
import { PosIndoExperience } from './PosIndoExperience';

interface InternshipExperiencesShowcaseProps {
  lang: AppLanguage;
}

export function InternshipExperiencesShowcase({
  lang,
}: InternshipExperiencesShowcaseProps) {
  return (
    <section
      aria-label={
        lang === 'en'
          ? 'Internship Experience Cards'
          : 'Pengalaman Magang'
      }
      className="flex w-full flex-wrap items-stretch justify-center gap-6 px-3 py-4 md:px-8"
    >
      <div className="w-full max-w-[550px]">
        <PosIndoExperience {...posIndoData} lang={lang} />
      </div>
      <div className="w-full max-w-[550px]">
        <ExperienceCard {...toyotaAuto2000Data} lang={lang} />
      </div>
    </section>
  );
}
