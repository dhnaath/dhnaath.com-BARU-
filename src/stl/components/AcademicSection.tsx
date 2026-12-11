import {
  FileText,
  Search,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  ACADEMIC_PROFILE,
  COURSE_RECORDS,
} from '../data/portfolioData';

interface AcademicSectionProps {
  onOpenTranscript: () => void;
}

const SEMESTER_OPTIONS = [0, 1, 2, 3, 4, 5, 6, 7, 8] as const;
const GRADE_OPTIONS = ['A', 'AB', 'B', 'BC', 'C', 'D', 'E'] as const;

export function AcademicSection({ onOpenTranscript }: AcademicSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSemester, setSelectedSemester] = useState<number>(0);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedGrade, setSelectedGrade] = useState('ALL');
  const categoryOptions = Array.from(
    new Set(COURSE_RECORDS.map((course) => course.category))
  ).sort((a, b) => a.localeCompare(b, 'id'));

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COURSE_RECORDS.filter((course) => {
      const matchesSemester =
        selectedSemester === 0 || course.semester === selectedSemester;
      const matchesCategory =
        selectedCategory === 'ALL' || course.category === selectedCategory;
      const matchesGrade =
        selectedGrade === 'ALL' || course.grade === selectedGrade;
      if (!matchesSemester || !matchesCategory || !matchesGrade) return false;
      if (!q) return true;
      return (
        course.nameId.toLowerCase().includes(q) ||
        course.nameEn.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.vocationalTag.toLowerCase().includes(q) ||
        String(course.no).includes(q) ||
        course.grade.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedSemester, selectedCategory, selectedGrade]);

  const filteredCredits = useMemo(
    () => filteredCourses.reduce((sum, item) => sum + item.credits, 0),
    [filteredCourses]
  );

  return (
    <section
      id="akademik"
      aria-labelledby="akademik-heading"
      className="relative py-16 sm:py-24 bg-gradient-to-b from-[#F7F0E6] to-[#FBF8F3] scroll-mt-20"
    >
      <div className="max-w-[1320px] mx-auto pl-4 pr-[52px] sm:pl-6 sm:pr-[52px] md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-9 border-b border-[#1D1D1F]/[0.08]">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#D95314] tracking-[-0.005em]">
              Rekam Akademik · {ACADEMIC_PROFILE.program}
            </p>
            <h2
              id="akademik-heading"
              className="mt-2 font-display font-bold text-[clamp(1.75rem,2.6vw,2.35rem)] leading-[1.15] tracking-[-0.025em] text-[#1D1D1F] [text-wrap:balance]"
            >
              Ringkasan Studi &amp; Daftar Mata Kuliah Transkrip
            </h2>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[#525257]">
              Rekap capaian akademik resmi {ACADEMIC_PROFILE.degreeTitle} di{' '}
              {ACADEMIC_PROFILE.institution}, {ACADEMIC_PROFILE.campusLocation}.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenTranscript}
            className="self-start md:self-auto liquid-glass-button min-h-[42px] px-4 py-2.5 rounded-[13px] text-[13.5px] font-semibold text-[#1D1D1F] inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
          >
            <FileText className="w-4 h-4 text-[#F26522]" />
            <span>Informasi Transkrip</span>
          </button>
        </div>

        {/* 4 Verified Academic KPI Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="liquid-glass-card rounded-[22px] p-5">
            <p className="text-[12.5px] font-medium text-[#6E6E73]">
              Indeks Prestasi Kumulatif (IPK)
            </p>
            <p className="mt-2 font-mono tabular-nums font-bold text-[30px] leading-none text-[#1D1D1F]">
              {ACADEMIC_PROFILE.gpa}
              <span className="text-[15px] font-normal text-[#6E6E73]">
                /{ACADEMIC_PROFILE.gpaScale}
              </span>
            </p>
            <p className="mt-2 text-[12.5px] font-medium text-[#D95314]">
              Predikat {ACADEMIC_PROFILE.predicate}
            </p>
          </div>

          <div className="liquid-glass-card rounded-[22px] p-5">
            <p className="text-[12.5px] font-medium text-[#6E6E73]">
              Total Satuan Kredit Semester
            </p>
            <p className="mt-2 font-mono tabular-nums font-bold text-[30px] leading-none text-[#1D1D1F]">
              {ACADEMIC_PROFILE.creditsCompleted}{' '}
              <span className="text-[15px] font-medium text-[#6E6E73]">SKS</span>
            </p>
            <p className="mt-2 text-[12.5px] text-[#525257]">
              Program {ACADEMIC_PROFILE.program}
            </p>
          </div>

          <div className="liquid-glass-card rounded-[22px] p-5">
            <p className="text-[12.5px] font-medium text-[#6E6E73]">
              Total Mata Kuliah Transkrip
            </p>
            <p className="mt-2 font-mono tabular-nums font-bold text-[30px] leading-none text-[#1D1D1F]">
              {ACADEMIC_PROFILE.totalCoursesExpected}{' '}
              <span className="text-[15px] font-medium text-[#6E6E73]">MK</span>
            </p>
            <p className="mt-2 text-[12.5px] text-[#525257]">
              Periode masuk {ACADEMIC_PROFILE.intakePeriod}
            </p>
          </div>

          <div className="liquid-glass-card rounded-[22px] p-5">
            <p className="text-[12.5px] font-medium text-[#6E6E73]">
              Tanggal Kelulusan
            </p>
            <p className="mt-2 font-display font-bold text-[22px] leading-[1.2] text-[#1D1D1F]">
              {ACADEMIC_PROFILE.graduationDate}
            </p>
            <p className="mt-2 text-[12.5px] text-[#525257]">
              {ACADEMIC_PROFILE.degreeTitle}
            </p>
          </div>
        </div>

        {/* Institutional Profile Card (ULBI) */}
        <div className="mt-5 liquid-glass-card rounded-[22px] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4 max-w-4xl">
            <img
              src="/assets/ulbi-logo.png"
              alt="Logo Universitas Logistik & Bisnis Internasional"
              className="mt-1 w-24 sm:w-32 h-auto object-contain shrink-0"
            />
            <div>
              <h3 className="font-display font-bold text-[16px] text-[#1D1D1F]">
                {ACADEMIC_PROFILE.institution} — {ACADEMIC_PROFILE.campusLocation}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#424245]">
                {ACADEMIC_PROFILE.institutionalSummary}
              </p>
              <a
                href={ACADEMIC_PROFILE.officialProgramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex text-[12.5px] font-semibold text-[#D95314] hover:underline"
              >
                Lihat laman resmi Program D4 Logistik Bisnis ULBI ↗
              </a>
            </div>
          </div>

          <div className="lg:text-right shrink-0 border-t lg:border-t-0 lg:border-l border-[#1D1D1F]/[0.08] pt-3.5 lg:pt-0 lg:pl-6">
            <p className="text-[11.5px] font-medium text-[#6E6E73]">
              Dasar Pendirian ULBI
            </p>
            <p className="mt-0.5 font-mono text-[12.5px] font-semibold text-[#1D1D1F]">
              {ACADEMIC_PROFILE.legalDecree}
            </p>
            <p className="mt-0.5 text-[12px] text-[#525257]">
              {ACADEMIC_PROFILE.legalDecreeDate}
            </p>
          </div>
        </div>

        {/* Searchable & Semester-Filterable Transcript Table */}
        <div className="mt-8 liquid-glass-card rounded-[24px] p-5 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#1D1D1F]/[0.08]">
            <div>
              <h3 className="font-display font-bold text-[18px] text-[#1D1D1F]">
                Daftar Mata Kuliah ({ACADEMIC_PROFILE.totalCoursesExpected} Mata Kuliah · {ACADEMIC_PROFILE.creditsCompleted} SKS)
              </h3>
              <p className="mt-1 text-[13px] text-[#525257]">
                Telusuri nama, kategori, deskripsi, atau fokus vokasi; filter berdasarkan semester dan nilai.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-[320px] shrink-0">
              <Search
                aria-hidden="true"
                className="w-4 h-4 text-[#6E6E73] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari mata kuliah, topik, atau fokus..."
                aria-label="Cari mata kuliah"
                className="w-full h-10 pl-10 pr-9 rounded-[12px] bg-white/85 border border-[#1D1D1F]/[0.1] text-[13.5px] text-[#1D1D1F] placeholder:text-[#6E6E73] focus:outline-none focus:ring-2 focus:ring-[#F26522]/40 focus:border-[#F26522]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Semester Filter Row */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Filter semester"
              className="flex flex-wrap items-center gap-1.5"
            >
              {SEMESTER_OPTIONS.map((sem) => {
                const active = selectedSemester === sem;
                return (
                  <button
                    key={sem}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedSemester(sem)}
                    className={`px-3 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] ${
                      active
                        ? 'bg-[#1D1D1F] text-white'
                        : 'bg-white/75 text-[#424245] border border-[#1D1D1F]/[0.08] hover:bg-white hover:text-[#1D1D1F]'
                    }`}
                  >
                    {sem === 0 ? 'Semua Semester' : `Sem ${sem}`}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2">
              <select
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
                aria-label="Filter kategori mata kuliah"
                className="h-9 rounded-full bg-white/80 border border-[#1D1D1F]/[0.08] px-3 text-[12px] text-[#424245] focus:outline-none focus:ring-2 focus:ring-[#F26522]/40"
              >
                <option value="ALL">Semua kategori</option>
                {categoryOptions.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              <select
                value={selectedGrade}
                onChange={(event) => setSelectedGrade(event.target.value)}
                aria-label="Filter nilai mata kuliah"
                className="h-9 rounded-full bg-white/80 border border-[#1D1D1F]/[0.08] px-3 text-[12px] text-[#424245] focus:outline-none focus:ring-2 focus:ring-[#F26522]/40"
              >
                <option value="ALL">Semua nilai</option>
                {GRADE_OPTIONS.filter((grade) => COURSE_RECORDS.some((course) => course.grade === grade)).map((grade) => (
                  <option key={grade} value={grade}>{`Nilai ${grade}`}</option>
                ))}
              </select>
            </div>

            <p className="text-[12.5px] font-mono tabular-nums text-[#525257]">
              Menampilkan {filteredCourses.length} dari {COURSE_RECORDS.length} mata kuliah · {filteredCredits} SKS
            </p>
          </div>

          {/* Table */}
          <div className="mt-5 overflow-x-auto rounded-[16px] border border-[#1D1D1F]/[0.08] bg-white/70">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-[#1D1D1F]/[0.08] bg-[#F7F0E6]/80 text-[12px] font-semibold text-[#525257]">
                  <th scope="col" className="py-3 px-4 w-14">
                    No
                  </th>
                  <th scope="col" className="py-3 px-4">
                    Nama Mata Kuliah (Indonesia · Inggris &amp; Kategori)
                  </th>
                  <th scope="col" className="py-3 px-4 w-28 text-center">
                    Semester
                  </th>
                  <th scope="col" className="py-3 px-4 w-20 text-center">
                    SKS
                  </th>
                  <th scope="col" className="py-3 px-4 w-28 text-right">
                    Nilai
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1D1D1F]/[0.06] text-[13.5px]">
                {filteredCourses.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-10 px-4 text-center text-[#525257]">
                      <p className="text-[14px]">
                        Tidak ada mata kuliah yang cocok dengan filter saat ini.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setSelectedSemester(0);
                          setSelectedCategory('ALL');
                          setSelectedGrade('ALL');
                        }}
                        className="mt-3 text-[13px] font-semibold text-[#D95314] hover:underline cursor-pointer"
                      >
                        Atur ulang semua filter
                      </button>
                    </td>
                  </tr>
                ) : (
                  filteredCourses.map((course) => (
                    <tr
                      key={course.no}
                      className="hover:bg-[#F7F0E6]/45 transition-colors"
                    >
                      <td className="py-3.5 px-4 font-mono tabular-nums text-[12.5px] text-[#6E6E73] align-top">
                        {String(course.no).padStart(2, '0')}
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        <p className="font-semibold text-[#1D1D1F] leading-[1.35]">
                          {course.nameId}
                        </p>
                        <p className="mt-0.5 text-[12.5px] text-[#6E6E73] leading-[1.4]">
                          {course.nameEn}
                          {course.category ? ` · ${course.category}` : ''}
                        </p>
                        <details className="mt-2 group">
                          <summary className="w-fit cursor-pointer text-[12px] font-semibold text-[#D95314] marker:text-[#D95314] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] rounded-sm">
                            Deskripsi &amp; fokus vokasi
                          </summary>
                          <p className="mt-1.5 max-w-2xl text-[12px] leading-[1.55] text-[#525257]">
                            {course.description}
                          </p>
                          <p className="mt-1 text-[11.5px] font-medium text-[#6E6E73]">
                            Fokus: {course.vocationalTag}
                          </p>
                        </details>
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono tabular-nums text-[13px] text-[#424245] align-top">
                        Semester {course.semester}
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono tabular-nums text-[13px] text-[#1D1D1F] align-top">
                        {course.credits}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums align-top">
                        <span className="font-bold text-[#1D1D1F]">
                          {course.grade}
                        </span>
                        <span className="ml-1.5 text-[12px] text-[#6E6E73]">
                          ({course.gradePoint.toFixed(2).replace('.', ',')})
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
