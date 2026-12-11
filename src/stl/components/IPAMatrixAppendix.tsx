import { useMemo, useState } from 'react';
import {
  IPA_ATTRIBUTES,
  RESPONDENT_PROFILE,
  THESIS_METHODOLOGY,
  type IPAAttribute,
} from '../data/researchDetails';

const DIMENSION_LABELS: Record<IPAAttribute['dimension'], string> = {
  Tangibles: 'Bukti fisik',
  Reliability: 'Keandalan',
  Responsiveness: 'Daya tanggap',
  Assurance: 'Jaminan',
  Empathy: 'Empati',
};

const QUADRANTS = [
  { key: 'all', label: 'Semua' },
  { key: 'A', label: 'A · Prioritas utama' },
  { key: 'B', label: 'B · Pertahankan' },
  { key: 'C', label: 'C · Prioritas rendah' },
  { key: 'D', label: 'D · Evaluasi' },
] as const;

const QUADRANT_COLORS: Record<IPAAttribute['quadrant'], string> = {
  A: 'bg-[#F26522]/12 text-[#B74612]',
  B: 'bg-emerald-100 text-emerald-800',
  C: 'bg-slate-100 text-slate-700',
  D: 'bg-sky-100 text-sky-800',
};

export function decimal(value: number, digits = 2) {
  return value.toFixed(digits).replace('.', ',');
}

export function gapLabel(value: number) {
  return `${value < 0 ? '−' : value > 0 ? '+' : ''}${decimal(Math.abs(value))}`;
}

export function ThesisMethodologyCard() {
  return (
    <div className="mt-8 liquid-glass-card rounded-[24px] p-5 sm:p-7">
      <div className="pb-5 border-b border-[#1D1D1F]/[0.08]">
        <p className="text-[12.5px] font-medium text-[#D95314]">
          Desain Penelitian &amp; Kualitas Instrumen
        </p>
        <h3 className="mt-1 font-display font-bold text-[19px] text-[#1D1D1F]">
          Cara Penelitian Dilakukan
        </h3>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
        <article className="rounded-[16px] bg-white/75 border border-[#1D1D1F]/[0.07] p-4">
          <p className="text-[11.5px] font-medium text-[#6E6E73]">
            Pengambilan sampel
          </p>
          <p className="mt-1.5 text-[13px] leading-[1.58] text-[#424245]">
            {THESIS_METHODOLOGY.sampling}
          </p>
        </article>
        <article className="rounded-[16px] bg-white/75 border border-[#1D1D1F]/[0.07] p-4">
          <p className="text-[11.5px] font-medium text-[#6E6E73]">
            Konteks praktik lapangan
          </p>
          <p className="mt-1.5 text-[13px] leading-[1.58] text-[#424245]">
            {THESIS_METHODOLOGY.practicum}
          </p>
        </article>
        <article className="rounded-[16px] bg-white/75 border border-[#1D1D1F]/[0.07] p-4">
          <p className="text-[11.5px] font-medium text-[#6E6E73]">
            Validitas &amp; reliabilitas
          </p>
          <p className="mt-1.5 text-[13px] leading-[1.58] text-[#424245]">
            {THESIS_METHODOLOGY.validityReliability}
          </p>
        </article>
      </div>

      <details className="mt-5 rounded-[16px] border border-[#1D1D1F]/[0.08] bg-white/70 p-4">
        <summary className="cursor-pointer text-[13px] font-semibold text-[#1D1D1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] rounded-sm">
          Profil agregat 50 responden
        </summary>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {RESPONDENT_PROFILE.map((group) => (
            <article
              key={group.category}
              className="rounded-[14px] bg-[#FBF8F3] border border-[#1D1D1F]/[0.06] p-4"
            >
              <h4 className="font-display font-bold text-[13px] text-[#1D1D1F]">
                {group.category}
              </h4>
              <div className="mt-3 space-y-2.5">
                {group.items.map((item) => (
                  <div key={item.label}>
                    <div className="flex items-baseline justify-between gap-2 text-[11.5px]">
                      <span className="text-[#424245]">{item.label}</span>
                      <span className="font-mono tabular-nums font-semibold text-[#1D1D1F]">
                        {item.count} · {item.percent}%
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-[#1D1D1F]/[0.08] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#F26522]"
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </details>
    </div>
  );
}

export function IPAMatrixAppendix() {
  const [selectedQuadrant, setSelectedQuadrant] = useState<'all' | IPAAttribute['quadrant']>('all');
  const visibleAttributes = useMemo(
    () =>
      selectedQuadrant === 'all'
        ? IPA_ATTRIBUTES
        : IPA_ATTRIBUTES.filter((item) => item.quadrant === selectedQuadrant),
    [selectedQuadrant]
  );

  return (
    <div className="pt-7 border-t border-[#1D1D1F]/[0.08]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h4 className="font-display font-bold text-[17px] text-[#1D1D1F]">
            Rincian 20 Atribut Penilaian IPA
          </h4>
          <p className="mt-1 text-[13px] leading-[1.58] text-[#525257] max-w-2xl">
            Skor kepentingan, kinerja, gap, kesesuaian, dan usulan tindak lanjut per atribut. Pilih baris untuk membuka distribusi jawaban dan statistik pendukung.
          </p>
        </div>
        <p className="shrink-0 font-mono tabular-nums text-[12px] text-[#525257]">
          Rata-rata: kinerja {decimal(THESIS_METHODOLOGY.meanPerformance, 3)} · harapan{' '}
          {decimal(THESIS_METHODOLOGY.meanExpectation, 3)} · gap{' '}
          {gapLabel(THESIS_METHODOLOGY.meanGap)}
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Filter kuadran IPA"
        className="mt-4 flex flex-wrap gap-1.5"
      >
        {QUADRANTS.map((quadrant) => {
          const active = selectedQuadrant === quadrant.key;
          return (
            <button
              key={quadrant.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedQuadrant(quadrant.key)}
              className={`px-3 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] ${
                active
                  ? 'bg-[#1D1D1F] text-white'
                  : 'bg-white/80 border border-[#1D1D1F]/[0.08] text-[#424245] hover:bg-white'
              }`}
            >
              {quadrant.label}
            </button>
          );
        })}
        <span className="self-center ml-auto text-[11.5px] text-[#6E6E73]">
          {visibleAttributes.length} atribut
        </span>
      </div>

      <div className="mt-4 overflow-x-auto rounded-[16px] border border-[#1D1D1F]/[0.08] bg-white/75">
        <table className="w-full min-w-[930px] border-collapse text-left">
          <thead>
            <tr className="bg-[#F7F0E6]/80 text-[11.5px] font-semibold text-[#525257] border-b border-[#1D1D1F]/[0.08]">
              <th scope="col" className="py-3 px-3 w-12">
                No
              </th>
              <th scope="col" className="py-3 px-3">
                Atribut &amp; rincian
              </th>
              <th scope="col" className="py-3 px-3">
                Dimensi
              </th>
              <th scope="col" className="py-3 px-3">
                Kuadran
              </th>
              <th scope="col" className="py-3 px-3 text-right">
                Harapan
              </th>
              <th scope="col" className="py-3 px-3 text-right">
                Kinerja
              </th>
              <th scope="col" className="py-3 px-3 text-right">
                Gap
              </th>
              <th scope="col" className="py-3 px-3 text-right">
                TKI
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1D1D1F]/[0.06] text-[12.5px]">
            {visibleAttributes.map((item) => (
              <tr key={item.id} className="align-top hover:bg-[#F7F0E6]/40">
                <td className="py-3 px-3 font-mono tabular-nums text-[#6E6E73]">
                  {String(item.no).padStart(2, '0')}
                </td>
                <td className="py-3 px-3 max-w-[520px]">
                  <p className="font-medium leading-[1.45] text-[#1D1D1F]">
                    {item.statement}
                  </p>
                  <details className="mt-1.5">
                    <summary className="w-fit cursor-pointer text-[11.5px] font-semibold text-[#D95314] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] rounded-sm">
                      Data &amp; usulan tindak lanjut
                    </summary>
                    <div className="mt-2 rounded-[12px] bg-[#FBF8F3] p-3.5 text-[11.5px] leading-[1.55] text-[#424245]">
                      <p>
                        <span className="font-semibold text-[#1D1D1F]">Usulan:</span>{' '}
                        {item.recommendation}
                      </p>
                      <p className="mt-2">
                        Distribusi harapan (skala 1–5):{' '}
                        {item.expectationDistribution.join(' · ')}
                      </p>
                      <p>
                        Distribusi kinerja (skala 1–5):{' '}
                        {item.performanceDistribution.join(' · ')}
                      </p>
                      <p className="mt-2">
                        r-hitung harapan/kinerja: {decimal(item.expectationValidityR, 5)}{' '}
                        / {decimal(item.performanceValidityR, 5)} · WF{' '}
                        {decimal(item.weightFactor)}% · WS {decimal(item.weightScore)}
                      </p>
                      <p className="mt-1 text-[#6E6E73]">
                        Usulan dari hasil penelitian, bukan klaim bahwa rekomendasi telah diterapkan.
                      </p>
                    </div>
                  </details>
                </td>
                <td className="py-3 px-3 text-[#424245]">
                  {DIMENSION_LABELS[item.dimension]}
                </td>
                <td className="py-3 px-3">
                  <span
                    className={`inline-flex rounded-full px-2 py-1 text-[10.5px] font-semibold ${QUADRANT_COLORS[item.quadrant]}`}
                  >
                    Kuadran {item.quadrant}
                  </span>
                </td>
                <td className="py-3 px-3 text-right font-mono tabular-nums text-[#424245]">
                  {decimal(item.importance)}
                </td>
                <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-[#1D1D1F]">
                  {decimal(item.performance)}
                </td>
                <td className="py-3 px-3 text-right font-mono tabular-nums text-[#D95314]">
                  {gapLabel(item.gap)}
                </td>
                <td className="py-3 px-3 text-right font-mono tabular-nums text-[#1D1D1F]">
                  {decimal(item.suitabilityRate)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
