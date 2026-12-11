import React from 'react';
import type { AppLanguage } from '../data/studioData';
import {
  gaoTekData,
  govokasiData,
  tisceData,
} from '../data/remoteExperiences';
import { ExperienceCard } from './ExperienceCard';

interface RemoteExperiencesShowcaseProps {
  lang: AppLanguage;
}

export function RemoteExperiencesShowcase({
  lang,
}: RemoteExperiencesShowcaseProps) {
  return (
    <section
      aria-label={
        lang === 'en'
          ? 'Remote Experience Cards Showcase'
          : 'Galeri Pengalaman Kerja Jarak Jauh'
      }
      className="w-full"
    >
      <div className="relative h-[calc((100dvh-64px)/0.7905)] w-full overflow-hidden px-3 py-3 md:h-auto md:px-0">
        <div className="animate-marquee flex flex-col items-center gap-[10pt] pb-[10pt] md:min-w-max md:flex-row md:items-start md:pr-[10pt] md:pb-0">
          {/* Copy 1 */}
          <div className="w-[138vw] md:w-[550px] experience-scale-mobile shrink-0">
            <ExperienceCard {...tisceData} lang={lang} />
          </div>
          <div className="w-[138vw] md:w-[550px] experience-scale-mobile shrink-0">
            <ExperienceCard {...govokasiData} lang={lang} />
          </div>
          <div className="w-[138vw] md:w-[550px] experience-scale-mobile shrink-0">
            <ExperienceCard {...gaoTekData} lang={lang} />
          </div>

          {/* Copy 2 (duplicate for seamless -50% marquee) */}
          <div aria-hidden="true" className="w-[138vw] md:w-[550px] experience-scale-mobile shrink-0">
            <ExperienceCard {...tisceData} lang={lang} />
          </div>
          <div aria-hidden="true" className="w-[138vw] md:w-[550px] experience-scale-mobile shrink-0">
            <ExperienceCard {...govokasiData} lang={lang} />
          </div>
          <div aria-hidden="true" className="w-[138vw] md:w-[550px] experience-scale-mobile shrink-0">
            <ExperienceCard {...gaoTekData} lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}
