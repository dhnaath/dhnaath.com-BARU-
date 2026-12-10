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
      <div className="marquee-paused relative w-full overflow-hidden py-3">
        <div className="flex w-max items-stretch animate-marquee">
          {/* Group 1 */}
          <div className="flex shrink-0 items-stretch gap-5 pr-5">
            {/* TISCE */}
            <div className="experience-scale-mobile w-[138vw] shrink-0 md:w-[550px]">
              <ExperienceCard {...tisceData} lang={lang} />
            </div>
            {/* GOVOKASi */}
            <div className="experience-scale-mobile w-[138vw] shrink-0 md:w-[550px]">
              <ExperienceCard {...govokasiData} lang={lang} />
            </div>
            {/* GAO Tek */}
            <div className="experience-scale-mobile w-[138vw] shrink-0 md:w-[550px]">
              <ExperienceCard {...gaoTekData} lang={lang} />
            </div>
          </div>

          {/* Group 2 (duplicate for seamless -50% marquee) */}
          <div
            aria-hidden="true"
            className="flex shrink-0 items-stretch gap-5 pr-5"
          >
            {/* TISCE */}
            <div className="experience-scale-mobile w-[138vw] shrink-0 md:w-[550px]">
              <ExperienceCard {...tisceData} lang={lang} />
            </div>
            {/* GOVOKASi */}
            <div className="experience-scale-mobile w-[138vw] shrink-0 md:w-[550px]">
              <ExperienceCard {...govokasiData} lang={lang} />
            </div>
            {/* GAO Tek */}
            <div className="experience-scale-mobile w-[138vw] shrink-0 md:w-[550px]">
              <ExperienceCard {...gaoTekData} lang={lang} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
