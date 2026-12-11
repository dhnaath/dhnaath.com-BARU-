import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  MapPin,
  Target,
} from 'lucide-react';
import {
  ACADEMIC_PROFILE,
  THESIS_DATA,
} from '../data/portfolioData';
import {
  IPAMatrixAppendix,
  ThesisMethodologyCard,
} from './IPAMatrixAppendix';

export function ThesisSection() {
  return (
    <section
      id="skripsi"
      aria-labelledby="skripsi-heading"
      className="relative py-16 sm:py-24 bg-gradient-to-b from-[#FBF8F3] to-[#F4ECE1] scroll-mt-20"
    >
      <div className="max-w-[1320px] mx-auto pl-4 pr-[52px] sm:pl-6 sm:pr-[52px] md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="pb-9 border-b border-[#1D1D1F]/[0.08]">
          <p className="text-[13px] font-medium text-[#D95314] tracking-[-0.005em]">
            Skripsi &amp; Temuan Penelitian · {ACADEMIC_PROFILE.program}
          </p>
          <h2
            id="skripsi-heading"
            className="mt-2 font-display font-bold text-[clamp(1.65rem,2.5vw,2.25rem)] leading-[1.2] tracking-[-0.025em] text-[#1D1D1F] max-w-4xl [text-wrap:balance]"
          >
            {THESIS_DATA.title}
          </h2>
        </div>

        {/* 1. Overview & Quantitative Summary */}
        <div className="mt-8 liquid-glass-card rounded-[24px] p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-[16px] bg-white/75 border border-[#1D1D1F]/[0.07] p-4">
              <p className="text-[11.5px] font-medium text-[#6E6E73]">
                Mitra / Objek Penelitian
              </p>
              <p className="mt-1 font-display font-semibold text-[14.5px] text-[#1D1D1F] leading-[1.4]">
                {THESIS_DATA.partner}
              </p>
            </div>

            <div className="rounded-[16px] bg-white/75 border border-[#1D1D1F]/[0.07] p-4">
              <p className="text-[11.5px] font-medium text-[#6E6E73] inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#D95314]" />
                <span>Cakupan Wilayah</span>
              </p>
              <p className="mt-1 font-display font-semibold text-[14.5px] text-[#1D1D1F] leading-[1.4]">
                {THESIS_DATA.location}
              </p>
            </div>

            <div className="rounded-[16px] bg-white/75 border border-[#1D1D1F]/[0.07] p-4">
              <p className="text-[11.5px] font-medium text-[#6E6E73]">
                Metode Integrasi
              </p>
              <ul className="mt-1 space-y-0.5 text-[13.5px] font-medium text-[#1D1D1F]">
                {THESIS_DATA.methods.map((method) => (
                  <li key={method}>· {method}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-[16px] bg-white/75 border border-[#1D1D1F]/[0.07] p-4">
              <p className="text-[11.5px] font-medium text-[#6E6E73]">
                Sampel &amp; Instrumen
              </p>
              <p className="mt-1 font-mono tabular-nums font-bold text-[15px] text-[#1D1D1F]">
                {THESIS_DATA.sampleSize} Responden · {THESIS_DATA.attributeCount} Atribut
              </p>
              <p className="mt-1 text-[12.5px] text-[#525257]">
                Tersebar pada {THESIS_DATA.dimensionCount} dimensi ServQual
              </p>
            </div>
          </div>

          <div className="rounded-[14px] bg-[#F7F0E6]/80 border border-[#1D1D1F]/[0.08] px-4 py-3 flex items-start sm:items-center gap-3 text-[12.5px] text-[#424245]">
            <BookOpen className="w-4 h-4 text-[#D95314] shrink-0 mt-0.5 sm:mt-0" />
            <p>
              <span className="font-semibold text-[#1D1D1F]">
                Ringkasan penelitian tersedia di halaman ini.
              </span>{' '}
              PDF asli tidak disertakan karena memuat nomor identitas pribadi.
            </p>
          </div>
        </div>

        {/* 2. Quantitative Summary Strip */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="liquid-glass-card rounded-[22px] p-5">
            <p className="text-[12.5px] font-medium text-[#6E6E73]">
              Customer Satisfaction Index (CSI)
            </p>
            <p className="mt-2 font-mono tabular-nums font-bold text-[30px] leading-none text-[#D95314]">
              {THESIS_DATA.summaryMetrics.csi}
            </p>
            <p className="mt-2 text-[12.5px] font-medium text-[#1D1D1F]">
              Kategori {THESIS_DATA.summaryMetrics.csiCategory}
            </p>
          </div>

          <div className="liquid-glass-card rounded-[22px] p-5">
            <p className="text-[12.5px] font-medium text-[#6E6E73]">
              Rata-rata Kinerja &amp; Harapan
            </p>
            <p className="mt-2 font-mono tabular-nums font-bold text-[26px] leading-none text-[#1D1D1F]">
              {THESIS_DATA.summaryMetrics.avgPerformance}
              <span className="text-[14px] font-normal text-[#6E6E73]">
                {' '}
                / {THESIS_DATA.summaryMetrics.avgExpectation}
              </span>
            </p>
            <p className="mt-2 text-[12.5px] text-[#525257]">
              Skala 5 (Kinerja vs. Harapan)
            </p>
          </div>

          <div className="liquid-glass-card rounded-[22px] p-5">
            <p className="text-[12.5px] font-medium text-[#6E6E73]">
              Gap Keseluruhan &amp; Kesesuaian
            </p>
            <p className="mt-2 font-mono tabular-nums font-bold text-[26px] leading-none text-[#1D1D1F]">
              {THESIS_DATA.summaryMetrics.avgGap}
            </p>
            <p className="mt-2 text-[12.5px] text-[#525257]">
              Tingkat kesesuaian{' '}
              <span className="font-mono font-semibold text-[#1D1D1F]">
                {THESIS_DATA.summaryMetrics.suitabilityRate}
              </span>
            </p>
          </div>

          <div className="liquid-glass-card rounded-[22px] p-5">
            <p className="text-[12.5px] font-medium text-[#6E6E73]">
              Reliabilitas Cronbach&apos;s Alpha
            </p>
            <p className="mt-2 font-mono tabular-nums font-bold text-[22px] leading-[1.2] text-[#1D1D1F]">
              {THESIS_DATA.summaryMetrics.cronbachPerformance}{' '}
              <span className="text-[12.5px] font-sans font-normal text-[#6E6E73]">
                (Kinerja)
              </span>
            </p>
            <p className="mt-1 font-mono tabular-nums font-semibold text-[15px] text-[#424245]">
              {THESIS_DATA.summaryMetrics.cronbachExpectation}{' '}
              <span className="text-[12.5px] font-sans font-normal text-[#6E6E73]">
                (Harapan)
              </span>
            </p>
          </div>
        </div>

        {/* 3. Research Design, Methodology & Respondent Profile */}
        <ThesisMethodologyCard />

        {/* 4. 5 ServQual Dimensions Table & Comparison Bars */}
        <div className="mt-8 liquid-glass-card rounded-[24px] p-5 sm:p-7">
          <div className="pb-5 border-b border-[#1D1D1F]/[0.08]">
            <p className="text-[12.5px] font-medium text-[#D95314]">
              Evaluasi Makro ServQual
            </p>
            <h3 className="mt-1 font-display font-bold text-[19px] text-[#1D1D1F]">
              Hasil Evaluasi 5 Dimensi ServQual
            </h3>
            <p className="mt-1 text-[13.5px] text-[#525257]">
              Perbandingan skor rata-rata Kinerja, Harapan, Gap (Kinerja − Harapan), dan Tingkat Kesesuaian (TKI) per dimensi.
            </p>
          </div>

          <div className="mt-5 overflow-x-auto rounded-[16px] border border-[#1D1D1F]/[0.08] bg-white/75">
            <table className="w-full text-left border-collapse min-w-[660px]">
              <thead>
                <tr className="border-b border-[#1D1D1F]/[0.08] bg-[#F7F0E6]/80 text-[12px] font-semibold text-[#525257]">
                  <th scope="col" className="py-3 px-4">
                    Dimensi ServQual
                  </th>
                  <th scope="col" className="py-3 px-4 text-right">
                    Kinerja
                  </th>
                  <th scope="col" className="py-3 px-4 text-right">
                    Harapan
                  </th>
                  <th scope="col" className="py-3 px-4 text-right">
                    Gap
                  </th>
                  <th scope="col" className="py-3 px-4 text-right">
                    TKI
                  </th>
                  <th scope="col" className="py-3 px-4 w-[210px]">
                    Proporsi Kesesuaian
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1D1D1F]/[0.06] text-[13.5px]">
                {THESIS_DATA.dimensions.map((dim) => (
                  <tr
                    key={dim.id}
                    className="hover:bg-[#F7F0E6]/45 transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#1D1D1F]">{dim.nameId}</p>
                      <p className="text-[12px] text-[#6E6E73]">{dim.nameEn}</p>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-[#1D1D1F]">
                      {dim.performance}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#424245]">
                      {dim.expectation}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums font-medium text-[#D95314]">
                      {dim.gap}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-[#1D1D1F]">
                      {dim.tki}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="h-2 w-full rounded-full bg-[#1D1D1F]/[0.08] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#F26522]"
                          style={{ width: `${Math.min(dim.tkiNum, 100)}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 5. Unified Importance Performance Analysis (IPA): Kuadran A–D Priorities & 20-Attribute Explorer */}
        <div className="mt-8 liquid-glass-card rounded-[24px] p-5 sm:p-7 space-y-7">
          <div className="flex items-start gap-3 pb-5 border-b border-[#1D1D1F]/[0.08]">
            <span className="w-9 h-9 rounded-[11px] bg-[#F26522]/12 text-[#D95314] flex items-center justify-center shrink-0 mt-0.5">
              <Target className="w-4.5 h-4.5" />
            </span>
            <div>
              <p className="text-[12.5px] font-medium text-[#D95314]">
                Importance Performance Analysis (IPA)
              </p>
              <h3 className="mt-0.5 font-display font-bold text-[19px] text-[#1D1D1F]">
                Pemetaan Prioritas Kuadran A–D &amp; Rincian 20 Atribut
              </h3>
              <p className="mt-1 text-[13.5px] text-[#525257]">
                Integrasi matriks prioritas perbaikan Kuadran A, strategi Kuadran B–D, serta rincian skor dan distribusi 20 atribut penelitian skripsi.
              </p>
            </div>
          </div>

          {/* Kuadran A: 4 Priority Attributes */}
          <div>
            <h4 className="font-display font-bold text-[16px] text-[#1D1D1F]">
              4 Atribut Prioritas Utama — Kuadran A (Concentrate These)
            </h4>
            <p className="mt-0.5 text-[13px] text-[#525257]">
              Atribut dengan tingkat kepentingan tinggi namun kinerja relatif di bawah rata-rata, disertai usulan rekomendasi penelitian.
            </p>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {THESIS_DATA.quadrantAPriorities.map((item) => (
                <article
                  key={item.attributeNo}
                  className="rounded-[18px] bg-white/75 border border-[#1D1D1F]/[0.07] p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <span className="font-mono font-semibold text-[#D95314]">
                        Atribut {item.attributeNo} · {item.dimension}
                      </span>
                      <span className="font-mono tabular-nums font-semibold text-[#1D1D1F]">
                        Gap {item.gap}
                      </span>
                    </div>

                    <h5 className="mt-2 font-display font-bold text-[15.5px] leading-[1.4] text-[#1D1D1F]">
                      “{item.statement}”
                    </h5>

                    <div className="mt-3.5 grid grid-cols-3 gap-2.5 text-center">
                      <div className="rounded-[12px] bg-[#FBF8F3] border border-[#1D1D1F]/[0.07] py-2 px-2">
                        <p className="text-[11px] text-[#6E6E73]">Kepentingan</p>
                        <p className="mt-0.5 font-mono tabular-nums font-bold text-[14px] text-[#1D1D1F]">
                          {item.importance}
                        </p>
                      </div>
                      <div className="rounded-[12px] bg-[#FBF8F3] border border-[#1D1D1F]/[0.07] py-2 px-2">
                        <p className="text-[11px] text-[#6E6E73]">Kinerja</p>
                        <p className="mt-0.5 font-mono tabular-nums font-bold text-[14px] text-[#1D1D1F]">
                          {item.performance}
                        </p>
                      </div>
                      <div className="rounded-[12px] bg-[#FBF8F3] border border-[#1D1D1F]/[0.07] py-2 px-2">
                        <p className="text-[11px] text-[#6E6E73]">TKI</p>
                        <p className="mt-0.5 font-mono tabular-nums font-bold text-[14px] text-[#D95314]">
                          {item.tki}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#1D1D1F]/[0.08]">
                    <p className="text-[11.5px] font-semibold text-[#6E6E73]">
                      Usulan Rekomendasi Penelitian
                    </p>
                    <p className="mt-1 text-[13px] leading-[1.58] text-[#3A3A3F]">
                      {item.recommendation}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Kuadran B, C, D */}
          <div className="pt-6 border-t border-[#1D1D1F]/[0.08]">
            <h4 className="font-display font-bold text-[16px] text-[#1D1D1F]">
              Pemetaan Kuadran B, C, dan D
            </h4>
            <p className="mt-0.5 text-[13px] text-[#525257]">
              Rekomendasi lanjutan per kuadran berdasarkan matriks Importance Performance Analysis.
            </p>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              {THESIS_DATA.otherQuadrants.map((q) => (
                <div
                  key={q.quadrant}
                  className="rounded-[18px] bg-white/75 border border-[#1D1D1F]/[0.07] p-4 sm:p-5 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-[15px] text-[#1D1D1F]">
                        {q.quadrant}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-[#D95314] shrink-0" />
                    </div>
                    <p className="mt-0.5 text-[12.5px] font-semibold text-[#D95314]">
                      {q.label}
                    </p>
                    <p className="mt-2.5 text-[12.5px] text-[#525257]">
                      Atribut:{' '}
                      <span className="font-mono font-semibold text-[#1D1D1F]">
                        {q.attributes.join(', ')}
                      </span>
                    </p>
                  </div>

                  <p className="pt-3 border-t border-[#1D1D1F]/[0.07] text-[13px] leading-[1.58] text-[#424245]">
                    {q.recommendation}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive 20-Attribute IPA Table */}
          <IPAMatrixAppendix />

          {/* Integrated Editorial Research Scope Note */}
          <div
            role="note"
            className="rounded-[16px] border border-[#D95314]/22 bg-[#F7F0E6]/75 px-4 py-3.5 sm:px-5 flex items-start gap-3"
          >
            <AlertCircle className="w-4.5 h-4.5 text-[#D95314] shrink-0 mt-0.5" />
            <p className="text-[12.5px] leading-[1.6] text-[#3A3A3F]">
              {THESIS_DATA.editorialNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
