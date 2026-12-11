import React from 'react';
import type { AppLanguage } from '../data/studioData';
import { kspNusantaraData } from '../data/fixedTermExperiences';
import { KspNusantaraExperience } from './KspNusantaraExperience';

interface FixedTermExperiencesShowcaseProps {
  lang: AppLanguage;
}

export function FixedTermExperiencesShowcase({
  lang,
}: FixedTermExperiencesShowcaseProps) {
  return (
    <section
      aria-label={
        lang === 'en'
          ? 'Fixed and Indefinite-Term Experience Card'
          : 'Pengalaman Kontrak dan Tetap'
      }
      className="flex w-full items-start justify-center px-3 py-3 md:px-6"
    >
      <div className="w-[138vw] md:w-[550px] experience-scale-mobile shrink-0">
        <KspNusantaraExperience {...kspNusantaraData} lang={lang} />
      </div>
    </section>
  );
}
