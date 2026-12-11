import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { useState } from 'react';
import {
  ACADEMIC_PROFILE,
  HERO_ILLUSTRATION_SRC,
  THESIS_DATA,
} from '../data/portfolioData';

interface HeroShowcaseProps {
  onExploreThesis: () => void;
  onOpenTranscript: () => void;
  onExploreAcademic: () => void;
}

export function HeroShowcase({
  onExploreThesis,
  onOpenTranscript,
  onExploreAcademic,
}: HeroShowcaseProps) {
  const [bgError, setBgError] = useState(false);

  return (
    <section
      id="beranda"
      aria-label="Beranda Portofolio Akademik"
      className="relative min-h-[100svh] lg:min-h-[860px] xl:min-h-[920px] w-full overflow-hidden flex flex-col justify-between bg-[#EADBC8]"
    >
      {/* Full-Bleed Studio Ghibli Courtyard (Selasar Lantai 3) Architectural Backdrop */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        {!bgError ? (
          <img
            src={HERO_ILLUSTRATION_SRC}
            alt="Ilustrasi bergaya Ghibli selasar gedung tiga lantai Universitas Logistik dan Bisnis Internasional (ULBI) Bandung dengan koridor oranye-putih dan taman tengah"
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="sync"
            referrerPolicy="no-referrer"
            onError={() => setBgError(true)}
            className="w-full h-full object-cover object-center transform-gpu"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-b from-[#6CC1F2] via-[#E6D5BE] to-[#EADBC8]" />
        )}

        {/* Seamless golden-hour dissolve into the lower beige canvas (#EADBC8) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-48 sm:h-56 bg-gradient-to-b from-transparent via-[#DFC7AB]/65 to-[#EADBC8]"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto pl-4 pr-[52px] sm:pl-6 sm:pr-[52px] md:px-6 lg:px-8 pt-20 md:pt-24 pb-10 sm:pb-12 flex-1 flex flex-col justify-between gap-10">
        {/* Upper-Left Liquid Glass Identity & Thesis Intro Card */}
        <div className="flex items-start">
          <div className="w-full max-w-[560px] liquid-glass rounded-[26px] p-6 sm:p-7">
            <p className="text-[12.5px] font-semibold text-[#D95314] tracking-[-0.005em]">
              {ACADEMIC_PROFILE.program} · {ACADEMIC_PROFILE.institution}
            </p>

            <h1 className="mt-2 font-display font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] tracking-[-0.03em] text-[#1D1D1F] [text-wrap:balance]">
              {ACADEMIC_PROFILE.shortName}
            </h1>
            <p className="mt-1 font-display font-semibold text-[15px] sm:text-[16px] text-[#424245]">
              {ACADEMIC_PROFILE.degreeTitle} · {ACADEMIC_PROFILE.campusLocation}
            </p>

            <p className="mt-3.5 text-[14px] sm:text-[14.5px] leading-[1.62] text-[#3A3A3F]">
              Portofolio akademik yang merangkum rekam studi {ACADEMIC_PROFILE.program} dan penelitian skripsi mengenai kualitas pelayanan{' '}
              <span className="font-medium text-[#1D1D1F]">
                {THESIS_DATA.partner}
              </span>{' '}
              dengan integrasi metode ServQual, IPA, dan CSI.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onExploreThesis}
                className="orange-cta min-h-[42px] px-4.5 py-2.5 rounded-[13px] text-[13.5px] font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-transform duration-150 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2"
              >
                <span>Lihat Hasil Penelitian</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenTranscript}
                className="liquid-glass-button min-h-[42px] px-4 py-2.5 rounded-[13px] text-[13.5px] font-semibold text-[#1D1D1F] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all duration-150 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2"
              >
                <FileText className="w-4 h-4 text-[#F26522]" />
                <span>Informasi Transkrip</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom 3 Liquid Glass Verified Metrics Cards: IPK 3,26 · 149 SKS · CSI 94,65% */}
        <div className="mt-auto grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {/* Metric 1: IPK 3,26 / 4,00 */}
          <button
            type="button"
            onClick={onExploreAcademic}
            className="text-left liquid-glass-card rounded-[24px] p-5 flex flex-col justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/85 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12.5px] font-medium text-[#6E6E73]">
                Indeks Prestasi Kumulatif
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#F26522] transition-colors shrink-0" />
            </div>
            <div>
              <p className="font-mono tabular-nums font-bold text-[30px] leading-none text-[#1D1D1F]">
                {ACADEMIC_PROFILE.gpa}
                <span className="text-[16px] font-normal text-[#6E6E73]">
                  /{ACADEMIC_PROFILE.gpaScale}
                </span>
              </p>
              <p className="mt-2 text-[12.5px] font-medium text-[#D95314]">
                Predikat {ACADEMIC_PROFILE.predicate} · Lulus {ACADEMIC_PROFILE.graduationDate}
              </p>
            </div>
          </button>

          {/* Metric 2: 149 SKS */}
          <button
            type="button"
            onClick={onOpenTranscript}
            className="text-left liquid-glass-card rounded-[24px] p-5 flex flex-col justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/85 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12.5px] font-medium text-[#6E6E73]">
                Beban Studi Akademik
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#F26522] transition-colors shrink-0" />
            </div>
            <div>
              <p className="font-mono tabular-nums font-bold text-[30px] leading-none text-[#1D1D1F]">
                {ACADEMIC_PROFILE.creditsCompleted}{' '}
                <span className="text-[16px] font-medium text-[#6E6E73]">SKS</span>
              </p>
              <p className="mt-2 text-[12.5px] text-[#3A3A3F]">
                {ACADEMIC_PROFILE.totalCoursesExpected} Mata Kuliah · Masuk {ACADEMIC_PROFILE.intakePeriod}
              </p>
            </div>
          </button>

          {/* Metric 3: CSI 94,65% */}
          <button
            type="button"
            onClick={onExploreThesis}
            className="text-left liquid-glass-card rounded-[24px] p-5 flex flex-col justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/85 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12.5px] font-medium text-[#6E6E73]">
                Customer Satisfaction Index (CSI)
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#6E6E73] group-hover:text-[#F26522] transition-colors shrink-0" />
            </div>
            <div>
              <p className="font-mono tabular-nums font-bold text-[30px] leading-none text-[#D95314]">
                {THESIS_DATA.summaryMetrics.csi}
              </p>
              <p className="mt-2 text-[12.5px] text-[#3A3A3F]">
                Kategori {THESIS_DATA.summaryMetrics.csiCategory} · {THESIS_DATA.sampleSize} Responden · {THESIS_DATA.attributeCount} Atribut
              </p>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
