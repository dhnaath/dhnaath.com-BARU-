import React from 'react';
import type { AppLanguage } from '../data/studioData';
import type { TimelinePosition } from '../data/internshipExperiences';
import { CalendarIcon, MapPinIcon } from './ExperienceIcons';

export type { TimelinePosition };

interface ExperienceTimelineProps {
  positions: TimelinePosition[];
  lang: AppLanguage;
}

export function ExperienceTimeline({ positions, lang }: ExperienceTimelineProps) {
  return (
    <div className="px-5 pt-3.5 pb-4 dark:bg-[#3D3D3D]">
      <div className="flex flex-col pb-0">
        {positions.map((pos, index) => (
          <div
            key={`${pos.title}-${pos.period}-${index}`}
            className="relative pb-3 last:pb-0"
          >
            {/* Timeline connector */}
            {index !== positions.length - 1 && (
              <div className="absolute left-[0.375rem] top-[0.75rem] -bottom-[0.75rem] z-0 w-[0.125rem] bg-[#3D3D3D] dark:bg-[#F2F0EF]" />
            )}

            <div className="flex items-start gap-4">
              {/* Timeline dot */}
              <div className="relative z-10 mt-1 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[#3D3D3D] bg-[#F2F0EF] dark:border-[#F2F0EF] dark:bg-[#3D3D3D]" />

              <div className="flex-1 overflow-hidden">
                <h4 className="mb-0.5 text-[14.5px] leading-snug font-semibold text-[#222222] dark:text-[#F2F0EF]">
                  {pos.title}
                </h4>

                <div className="flex flex-col gap-0.5 text-[12.5px] leading-snug text-[#5B6572] dark:text-[#F2F0EF]/80">
                  <div className="flex items-center gap-1.5">
                    <MapPinIcon size={14} />
                    <span>{pos.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CalendarIcon size={14} />
                    <span>{lang === 'en' && pos.periodEn ? pos.periodEn : pos.period}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
