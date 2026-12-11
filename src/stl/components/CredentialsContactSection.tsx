import {
  ArrowUp,
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { ACADEMIC_PROFILE } from '../data/portfolioData';

interface CredentialsContactSectionProps {
  onScrollTop?: () => void;
}

export function CredentialsContactSection({
  onScrollTop,
}: CredentialsContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ACADEMIC_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Mohon lengkapi nama, alamat email, dan isi pesan terlebih dahulu.');
      return;
    }
    setErrorMsg(null);
    const mailSubject = subject.trim() || `Pesan Portofolio Akademik dari ${name.trim()}`;
    const mailBody = `Nama: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    const href = `mailto:${ACADEMIC_PROFILE.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;
    setSubmittedMailto(href);
  };

  const scrollToTop = () => {
    if (onScrollTop) {
      onScrollTop();
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section
        id="kontak"
        aria-labelledby="kontak-heading"
        className="relative py-16 sm:py-24 bg-gradient-to-b from-[#F4ECE1] to-[#EFE5D7] scroll-mt-20"
      >
        <div className="max-w-[1320px] mx-auto pl-4 pr-[52px] sm:pl-6 sm:pr-[52px] md:px-6 lg:px-8">
          <div className="pb-9 border-b border-[#1D1D1F]/[0.08]">
            <p className="text-[13px] font-medium text-[#D95314] tracking-[-0.005em]">
              Kontak &amp; Korespondensi
            </p>
            <h2
              id="kontak-heading"
              className="mt-2 font-display font-bold text-[clamp(1.75rem,2.6vw,2.35rem)] leading-[1.15] tracking-[-0.025em] text-[#1D1D1F] [text-wrap:balance]"
            >
              Hubungi {ACADEMIC_PROFILE.shortName}
            </h2>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[#525257] max-w-2xl">
              Untuk korespondensi akademik, diskusi mengenai penelitian kualitas layanan pos dan logistik, atau permintaan dokumen resmi, silakan hubungi melalui alamat email berikut.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Direct Contact Details */}
            <div className="lg:col-span-5 space-y-4">
              <div className="liquid-glass-card rounded-[24px] p-6">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-[12px] bg-[#F26522]/12 text-[#D95314] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-medium text-[#6E6E73]">
                      Email Resmi
                    </p>
                    <a
                      href={`mailto:${ACADEMIC_PROFILE.email}`}
                      className="mt-0.5 block font-mono text-[15px] font-semibold text-[#1D1D1F] hover:text-[#D95314] transition-colors break-all"
                    >
                      {ACADEMIC_PROFILE.email}
                    </a>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${ACADEMIC_PROFILE.email}`}
                        className="orange-cta px-4 py-2 rounded-[11px] text-[13px] font-semibold text-white inline-flex items-center gap-1.5 transition-transform active:scale-[0.98]"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Kirim Email</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="liquid-glass-button px-3.5 py-2 rounded-[11px] text-[13px] font-semibold text-[#1D1D1F] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#D95314]" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#6E6E73]" />
                            <span>Salin Email</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="liquid-glass-card rounded-[24px] p-6">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-[12px] bg-[#1D1D1F]/[0.06] text-[#1D1D1F] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-[12px] font-medium text-[#6E6E73]">
                      Institusi &amp; Domisili Kampus
                    </p>
                    <p className="mt-0.5 font-display font-bold text-[15px] text-[#1D1D1F]">
                      {ACADEMIC_PROFILE.institution}
                    </p>
                    <p className="mt-1 text-[13.5px] text-[#424245]">
                      {ACADEMIC_PROFILE.campusLocation}
                    </p>
                    <p className="mt-2 text-[12.5px] text-[#6E6E73]">
                      {ACADEMIC_PROFILE.program} · {ACADEMIC_PROFILE.degreeTitle} · Lulus {ACADEMIC_PROFILE.graduationDate}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Draft Message Form */}
            <div className="lg:col-span-7 liquid-glass-card rounded-[24px] p-6 sm:p-7">
              <h3 className="font-display font-bold text-[18px] text-[#1D1D1F]">
                Siapkan Pesan Email
              </h3>
              <p className="mt-1 text-[13px] text-[#525257]">
                Isi formulir berikut untuk menyusun draf email yang diarahkan langsung ke{' '}
                <span className="font-mono text-[#1D1D1F]">
                  {ACADEMIC_PROFILE.email}
                </span>
                .
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[12.5px] font-medium text-[#424245] mb-1.5"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama Anda"
                      className="w-full h-11 px-3.5 rounded-[12px] bg-white/85 border border-[#1D1D1F]/[0.1] text-[14px] text-[#1D1D1F] placeholder:text-[#6E6E73] focus:outline-none focus:ring-2 focus:ring-[#F26522]/40 focus:border-[#F26522]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[12.5px] font-medium text-[#424245] mb-1.5"
                    >
                      Alamat Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@domain.com"
                      className="w-full h-11 px-3.5 rounded-[12px] bg-white/85 border border-[#1D1D1F]/[0.1] text-[14px] text-[#1D1D1F] placeholder:text-[#6E6E73] focus:outline-none focus:ring-2 focus:ring-[#F26522]/40 focus:border-[#F26522]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[12.5px] font-medium text-[#424245] mb-1.5"
                  >
                    Subjek (Opsional)
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Contoh: Diskusi Skripsi ServQual / Permintaan Informasi"
                    className="w-full h-11 px-3.5 rounded-[12px] bg-white/85 border border-[#1D1D1F]/[0.1] text-[14px] text-[#1D1D1F] placeholder:text-[#6E6E73] focus:outline-none focus:ring-2 focus:ring-[#F26522]/40 focus:border-[#F26522]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[12.5px] font-medium text-[#424245] mb-1.5"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan pesan Anda di sini..."
                    className="w-full p-3.5 rounded-[12px] bg-white/85 border border-[#1D1D1F]/[0.1] text-[14px] text-[#1D1D1F] placeholder:text-[#6E6E73] focus:outline-none focus:ring-2 focus:ring-[#F26522]/40 focus:border-[#F26522] resize-y"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-[13px] font-medium text-[#D95314]">
                    {errorMsg}
                  </p>
                )}

                {submittedMailto && (
                  <div className="rounded-[14px] border border-[#F26522]/25 bg-[#FBF8F3] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-[13px] text-[#3A3A3F]">
                      Draf pesan siap dikirim melalui aplikasi email Anda.
                    </p>
                    <a
                      href={submittedMailto}
                      className="orange-cta px-4 py-2 rounded-[10px] text-[13px] font-semibold text-white inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Buka Aplikasi Email</span>
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <p className="text-[12px] text-[#6E6E73]">
                    Tidak ada data yang disimpan di server.
                  </p>
                  <button
                    type="submit"
                    className="orange-cta min-h-[42px] px-5 py-2.5 rounded-[13px] text-[13.5px] font-semibold text-white inline-flex items-center gap-2 cursor-pointer transition-transform active:scale-[0.98]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Siapkan Draf Email</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Warm Footer */}
      <footer className="bg-[#EADBC8] border-t border-[#1D1D1F]/[0.08] py-8">
        <div className="max-w-[1320px] mx-auto pl-4 pr-[52px] sm:pl-6 sm:pr-[52px] md:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span
              className="w-8 h-8 rounded-[10px] orange-cta text-white font-display font-bold text-[13px] flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              {ACADEMIC_PROFILE.monogram}
            </span>
            <div>
              <p className="font-display font-semibold text-[14px] text-[#1D1D1F]">
                {ACADEMIC_PROFILE.fullName}
              </p>
              <p className="text-[12px] text-[#525257]">
                {ACADEMIC_PROFILE.program} · {ACADEMIC_PROFILE.institution} · {ACADEMIC_PROFILE.campusLocation}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="liquid-glass-button px-4 py-2 rounded-full text-[12.5px] font-semibold text-[#1D1D1F] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#F26522]" />
            <span>Kembali ke atas</span>
          </button>
        </div>
      </footer>
    </>
  );
}
