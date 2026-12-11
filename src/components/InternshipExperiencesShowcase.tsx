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
      className="flex w-full flex-wrap items-start justify-center gap-[10pt] px-3 py-3 md:px-6"
    >
      <div className="w-[138vw] md:w-[550px] experience-scale-mobile shrink-0">
        <PosIndoExperience {...posIndoData} lang={lang} />
      </div>
      <div className="w-[138vw] md:w-[550px] experience-scale-mobile shrink-0">
        <ExperienceCard {...toyotaAuto2000Data} lang={lang} />
      </div>
    </section>
  );
}
