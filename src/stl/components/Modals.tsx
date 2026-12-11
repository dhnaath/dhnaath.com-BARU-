import { ExternalLink, FileText, Info, X } from 'lucide-react';
import { useEffect } from 'react';
import {
  ACADEMIC_PROFILE,
  COURSE_RECORDS,
  type GalleryItem,
} from '../data/portfolioData';

interface TranscriptModalProps {
  open: boolean;
  onClose: () => void;
}

export function TranscriptModal({ open, onClose }: TranscriptModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="transcript-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1D1D1F]/55 backdrop-blur-sm"
      onClick={onClose}
      onWheel={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-[26px] bg-[#FBF8F3] border border-white/80 shadow-2xl p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#1D1D1F]/[0.08]">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-[12px] bg-[#F26522]/12 text-[#D95314] flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[12px] font-medium text-[#D95314]">
                Informasi Transkrip Akademik
              </p>
              <h3
                id="transcript-modal-title"
                className="font-display font-bold text-[20px] text-[#1D1D1F]"
              >
                {ACADEMIC_PROFILE.fullName}
              </h3>
              <p className="text-[13px] text-[#525257]">
                {ACADEMIC_PROFILE.program} · {ACADEMIC_PROFILE.institution}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup informasi transkrip"
            className="w-9 h-9 rounded-full bg-white border border-[#1D1D1F]/[0.08] flex items-center justify-center text-[#1D1D1F] hover:bg-[#F7F0E6] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Summary Metrics Grid */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="rounded-[16px] bg-white border border-[#1D1D1F]/[0.08] p-3.5">
            <p className="text-[11.5px] text-[#6E6E73]">IPK</p>
            <p className="mt-1 font-mono tabular-nums font-bold text-[19px] text-[#1D1D1F]">
              {ACADEMIC_PROFILE.gpa}/{ACADEMIC_PROFILE.gpaScale}
            </p>
          </div>
          <div className="rounded-[16px] bg-white border border-[#1D1D1F]/[0.08] p-3.5">
            <p className="text-[11.5px] text-[#6E6E73]">Total SKS</p>
            <p className="mt-1 font-mono tabular-nums font-bold text-[19px] text-[#1D1D1F]">
              {ACADEMIC_PROFILE.creditsCompleted} SKS
            </p>
          </div>
          <div className="rounded-[16px] bg-white border border-[#1D1D1F]/[0.08] p-3.5">
            <p className="text-[11.5px] text-[#6E6E73]">Predikat</p>
            <p className="mt-1 font-display font-bold text-[15px] text-[#D95314]">
              {ACADEMIC_PROFILE.predicate}
            </p>
          </div>
          <div className="rounded-[16px] bg-white border border-[#1D1D1F]/[0.08] p-3.5">
            <p className="text-[11.5px] text-[#6E6E73]">Tanggal Lulus</p>
            <p className="mt-1 font-semibold text-[14px] text-[#1D1D1F]">
              {ACADEMIC_PROFILE.graduationDate}
            </p>
          </div>
          <div className="rounded-[16px] bg-white border border-[#1D1D1F]/[0.08] p-3.5">
            <p className="text-[11.5px] text-[#6E6E73]">Periode Masuk</p>
            <p className="mt-1 font-semibold text-[14px] text-[#1D1D1F]">
              {ACADEMIC_PROFILE.intakePeriod}
            </p>
          </div>
          <div className="rounded-[16px] bg-white border border-[#1D1D1F]/[0.08] p-3.5">
            <p className="text-[11.5px] text-[#6E6E73]">Jumlah Mata Kuliah</p>
            <p className="mt-1 font-mono tabular-nums font-bold text-[16px] text-[#1D1D1F]">
              {ACADEMIC_PROFILE.totalCoursesExpected} MK
            </p>
          </div>
        </div>

        {/* PDF Availability Notice */}
        <div className="mt-4 rounded-[16px] bg-[#F7F0E6] border border-[#1D1D1F]/[0.08] p-4 flex items-start gap-3">
          <Info className="w-4.5 h-4.5 text-[#D95314] shrink-0 mt-0.5" />
          <div className="text-[13px] leading-[1.6] text-[#424245]">
            <p className="font-semibold text-[#1D1D1F]">
              Status Berkas PDF Transkrip
            </p>
            <p className="mt-0.5">
              Berkas PDF transkrip resmi belum disertakan pada situs ini, sehingga tidak ada tautan unduhan PDF tiruan. Permintaan salinan resmi dapat diajukan langsung melalui{' '}
              <a
                href={`mailto:${ACADEMIC_PROFILE.email}`}
                className="font-mono font-semibold text-[#D95314] hover:underline"
              >
                {ACADEMIC_PROFILE.email}
              </a>
              .
            </p>
          </div>
        </div>

        {/* Course Rows Preview / Honest Placeholder */}
        <div className="mt-5">
          {COURSE_RECORDS.length > 0 ? (
            <div className="overflow-x-auto rounded-[16px] border border-[#1D1D1F]/[0.08] bg-white">
              <table className="w-full text-left border-collapse min-w-[520px] text-[13px]">
                <thead>
                  <tr className="border-b border-[#1D1D1F]/[0.08] bg-[#F7F0E6]/70 text-[11.5px] font-semibold text-[#525257]">
                    <th className="py-2.5 px-3">No</th>
                    <th className="py-2.5 px-3">Mata Kuliah</th>
                    <th className="py-2.5 px-3 text-center">Sem</th>
                    <th className="py-2.5 px-3 text-center">SKS</th>
                    <th className="py-2.5 px-3 text-right">Nilai</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1D1D1F]/[0.06]">
                  {COURSE_RECORDS.map((course) => (
                    <tr key={course.no}>
                      <td className="py-2.5 px-3 font-mono text-[#6E6E73]">
                        {course.no}
                      </td>
                      <td className="py-2.5 px-3">
                        <p className="font-medium text-[#1D1D1F]">
                          {course.nameId}
                        </p>
                        <p className="text-[11.5px] text-[#6E6E73]">
                          {course.nameEn}
                        </p>
                      </td>
                      <td className="py-2.5 px-3 text-center font-mono">
                        {course.semester}
                      </td>
                      <td className="py-2.5 px-3 text-center font-mono">
                        {course.credits}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-semibold">
                        {course.grade}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-[13px] leading-[1.6] text-[#525257] rounded-[14px] border border-dashed border-[#1D1D1F]/20 bg-white/70 p-4">
              Rincian mata kuliah belum tersedia untuk ditampilkan.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

interface PhotoLightboxModalProps {
  photo: GalleryItem | null;
  onClose: () => void;
}

export function PhotoLightboxModal({
  photo,
  onClose,
}: PhotoLightboxModalProps) {
  useEffect(() => {
    if (!photo) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
    };
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1D1D1F]/75 backdrop-blur-md"
      onClick={onClose}
      onWheel={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
    >
      <div
        className="w-full max-w-5xl rounded-[26px] overflow-hidden bg-[#FBF8F3] border border-white/80 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-[#1D1D1F] flex items-center justify-center max-h-[70vh]">
          <img
            src={photo.src}
            alt={photo.alt}
            referrerPolicy="no-referrer"
            className="w-full max-h-[70vh] object-contain"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau gambar"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-[#1D1D1F] shadow-md flex items-center justify-center hover:bg-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-[#D95314]">
              {photo.group === 'ghibli'
                ? photo.dateLabel
                  ? `Ilustrasi Ghibli · ${photo.dateLabel}`
                  : 'Ilustrasi Ghibli'
                : 'Kampus & Logistik'}
            </p>
            <h3
              id="lightbox-title"
              className="mt-1 font-display font-bold text-[18px] text-[#1D1D1F]"
            >
              {photo.title}
            </h3>
            <p className="mt-1 text-[13.5px] leading-[1.55] text-[#525257]">
              {photo.caption}
            </p>
          </div>

          <a
            href={photo.src}
            target="_blank"
            rel="noopener noreferrer"
            className="orange-cta px-4 py-2.5 rounded-[12px] text-[13px] font-semibold text-white inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>Buka Gambar Penuh</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
