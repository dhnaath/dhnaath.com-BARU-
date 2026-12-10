import type { AppLanguage } from './studioData';
import type { PosIndoPosition } from './internshipExperiences';

export interface KspNusantaraExperienceProps {
  company: string;
  companyLogo?: string;
  companyLogoDark?: string;
  companyUrl?: string;
  description?: string;
  tagColor?: string;
  positions: PosIndoPosition[];
  lang?: AppLanguage;
}

export const kspNusantaraData: KspNusantaraExperienceProps = {
  company: 'KopnusPos\nKSP Nusantara',
  companyLogo: '/images/wp/2026/08/5-1.webp',
  companyLogoDark: '/images/kopnus-logo-dark.webp',
  description: 'Keuangan; Koperasi; Marketing; Sales; Pembiayaan Pensiun',
  tagColor: '#F57C00',
  positions: [
    {
      title: 'Agen Oren by KOPNUS',
      period: 'November 2025 s.d. Sekarang',
      periodEn: 'November 2025 – Present',
      location: 'KSP Nusantara – KopnusPos',
      employmentType: 'Mandiri, Berbasis Komisi (Freelancer)',
      employmentTypeEn: 'Independent, Commission-Based (Freelancer)',
      achievements: [
        'Melaksanakan tugas pemasaran dan akuisisi klien yang setara dengan peran Account Officer Lending.',
        'Mengikuti dan menyesuaikan diri terhadap arah peraturan serta kebijakan yang diperbarui oleh pemerintah maupun perusahaan.',
      ],
      achievementsEn: [
        'Performed marketing and client acquisition tasks equivalent to the role of an Account Officer Lending.',
        'Followed and adapted to updated regulations and policies direction from the government and the company.',
      ],
      image: '/images/wp/2026/09/1763565179282.webp',
      image2: '/images/wp/2026/09/1763565039525.webp',
    },
    {
      title: 'Account Officer Lending',
      period: 'September s.d. November 2025',
      periodEn: 'September – November 2025',
      location: 'Kantor PosIND KCP Putussibau 78711',
      employmentType: 'Kontrak (Contract)',
      employmentTypeEn: 'Contract',
      achievements: [
        'Memasarkan produk pinjaman pensiun (PNS, TNI, Polri) secara aktif melalui pendekatan langsung (door-to-door), menggunakan brosur cetak, serta memakai pesan siaran via WhatsApp.',
        'Mengelola seluruh siklus proses kredit mulai dari analisis kebutuhan klien, verifikasi dokumen, koordinasi asuransi, hingga pencairan dana, serta berkoordinasi dengan staf PosIND dan kantor cabang.',
        'Membangun hubungan baik dengan komunitas pensiunan, mitra juru bayar lain, dan pegawai pemerintah aktif, sekaligus memberikan edukasi terkait regulasi terbaru serta penggunaan aplikasi penunjang (Taspen/Asabri).',
        'Menyusun laporan kunjungan harian (pipeline) dan hasil prospek secara rutin sebagai bahan evaluasi kerja, serta menangani keluhan dan masukan klien dengan solutif.',
        'Mendesain ulang materi promosi dan brosur cetak/digital guna meningkatkan daya tarik visual, memperluas jangkauan pasar, dan menarik minat calon nasabah secara efektif.',
      ],
      achievementsEn: [
        'Actively marketed pension loan products (Civil Servants, Military, Police) through a direct approach (door-to-door), using printed brochures, and utilizing broadcast messages via WhatsApp.',
        'Managed the entire credit process cycle starting from client needs analysis, document verification, insurance coordination, up to fund disbursement, and coordinated with PosIND staff and the branch office.',
        'Built good relationships with the pensioner community, other paying partners, and active government employees, while providing education regarding the latest regulations and the use of supporting applications (Taspen/Asabri).',
        'Prepared daily visit reports (pipeline) and prospect results regularly as material for work evaluation, and handled client complaints and feedback correctively.',
        'Redesigned promotional materials and printed/digital brochures to increase visual appeal, expand market reach, and attract prospective customers effectively.',
      ],
      image: '/images/wp/2026/09/IMG-20251113-WA0009.jpg.webp',
      image2: '/images/wp/2026/09/2025-10-13-13.45.57_.webp',
    },
  ],
};
