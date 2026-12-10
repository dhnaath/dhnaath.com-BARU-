import type { ReactNode } from 'react';
import type { AppLanguage } from './studioData';

export interface TimelinePosition {
  title: string;
  period: string;
  periodEn?: string;
  location: string;
  employmentType?: string;
  employmentTypeEn?: string;
  achievements?: string[];
  achievementsEn?: string[];
}

export interface PosIndoPosition extends TimelinePosition {
  image?: string;
  image2?: string;
  image3?: string;
  image4?: string;
  image5?: string;
}

export interface PosIndoExperienceProps {
  company: string;
  companyLogo?: string;
  companyUrl?: string;
  description?: string;
  tagColor?: string;
  positions: PosIndoPosition[];
  lang?: AppLanguage;
}

export interface ExperienceCardProps {
  title: string;
  company: ReactNode;
  companyUrl?: string;
  location: string;
  period: string;
  periodEn?: string;
  employmentType?: string;
  employmentTypeEn?: string;
  description?: string;
  tagColor?: string;
  licenses?: string;
  companyLogo?: string;
  companyLogoDark?: string;
  companyLogos?: string[];
  companyLogosDark?: Array<string | undefined>;
  companyLogoLabels?: string[];
  achievements?: string[];
  achievementsEn?: string[];
  image?: string;
  images?: string[];
  imageLayout?: 'collage-right-tall';
  lang?: AppLanguage;
}

export const posIndoData: PosIndoExperienceProps = {
  company: 'PosIND\nPT Pos Indonesia (Persero)',
  companyLogo: '/images/wp/2026/08/7-1.webp',
  companyUrl:
    'https://drive.google.com/file/d/1KOLOerblpTaKTIVoJdEpZKFegU5Yg4Kz/view?usp=sharing',
  description: 'BUMN; Danantara; Administrasi; Operasional; Marketing',
  tagColor: '#E64A19',
  positions: [
    {
      title: 'Assistant Branch Manager',
      period: '3 Maret s.d. 9 April 2025',
      periodEn: 'March 3 – April 9, 2025',
      location: 'Kantor PosIND KCP Lanjak 78766',
      employmentType: 'Magang (Internship)',
      employmentTypeEn: 'Internship',
      achievements: [
        'Mempersiapkan uang tunai untuk setoran bank, mengisi slip setoran, serta melakukan rekonsiliasi kas harian guna memastikan kesesuaian fisik uang dengan catatan sistem.',
        'Menutup sistem loket kasir secara harian dengan menyusun laporan backsheet, serta menyelidiki dan menyelesaikan apabila terjadi selidih dana.',
        'Memproses dan mencatat pembayaran berbagai tagihan pelanggan melalui sistem PosPay Loket serta menerbitkan bukti transaksi/tanda terima yang sah.',
        'Memeriksa keaslian dan kelengkapan dokumen identitas pelanggan (KTP/KK) untuk keperluan reaktivasi akun atau rekening tidak aktif.',
        'Memverifikasi dokumen penyaluran Bantuan Sosial Tunai (BST) Kemensos, mencairkan dana sesuai prosedur, serta menjaga jejak audit dokumen bersama Branch Manager.',
      ],
      achievementsEn: [
        'Prepared cash for bank deposits, filled out deposit slips, and conducted daily cash reconciliation to ensure physical cash matched system records.',
        'Closed the cashier counter system daily by preparing backsheet reports, and investigated and resolved any fund discrepancies.',
        'Processed and recorded various customer bill payments through the PosPay Loket system and issued valid transaction receipts.',
        'Verified the authenticity and completeness of customer identity documents (ID card/Family Card) for account reactivation or dormant accounts.',
        'Verified documents for the distribution of Ministry of Social Affairs Cash Social Assistance (BST), disbursed funds according to procedures, and maintained the document audit trail with the Branch Manager.',
      ],
      image: '/images/wp/2026/09/1741149010112.webp',
      image2: '/images/wp/2026/09/1744248285339.webp',
      image3: '/images/wp/2026/09/1741061244804.webp',
      image4: '/images/wp/2026/09/IMG_20250328_130218_11zon.webp',
    },
    {
      title: 'Assistant Supervisor',
      period: '10 April s.d. 1 Juni 2025',
      periodEn: 'April 10 – June 1, 2025',
      location: 'Kantor PosIND KPRK Sintang 78600',
      employmentType: 'Magang (Internship)',
      employmentTypeEn: 'Internship',
      achievements: [
        'Mencetak serta memverifikasi data penerima manfaat program bantuan sosial Kemensos, sekaligus melakukan penandaan koordinat lokasi rumah untuk akurasi data lapangan.',
        'Mengorganisir dan mengarsipkan dokumentasi foto lapangan secara sistematis berdasarkan wilayah guna menjaga keakuratan catatan dan kesiapan laporan.',
        'Melakukan penjemputan (pickup) paket pelanggan, mengelola proses penyortiran di area gudang, serta mencetak dan menempelkan label pengiriman sesuai standar.',
        'Melakukan pemeliharaan rutin pada perangkat inventaris tim, serta melakukan instalasi dan penanganan masalah (troubleshooting) dasar pada perangkat keras dan lunak.',
        'Berkoordinasi aktif dengan tim internal maupun divisi lain untuk mendukung kelancaran kegiatan distribusi, penjualan, serta sosialisasi terdokumentasi di lapangan.',
      ],
      achievementsEn: [
        'Printed and verified beneficiary data for the Ministry of Social Affairs social assistance program, while also tagging home location coordinates for field data accuracy.',
        'Organized and archived field photo documentation systematically by region to maintain record accuracy and report readiness.',
        'Picked up customer packages, managed the sorting process in the warehouse area, and printed and attached shipping labels according to standards.',
        'Performed routine maintenance on team inventory devices, and conducted basic installation and troubleshooting of hardware and software.',
        'Coordinated actively with the internal team and other divisions to support smooth distribution, sales, and documented socialization activities in the field.',
      ],
      image: '/images/wp/2026/09/1744606643657.webp',
      image2: '/images/wp/2026/09/1745206623859.webp',
      image3: '/images/wp/2026/09/1746614254530.webp',
      image4: '/images/wp/2026/09/1744450132598.webp',
    },
  ],
};

export const toyotaAuto2000Data: ExperienceCardProps = {
  title: 'Assistant Partman',
  company: 'TSO–Auto2000\nToyota Sales Operation\nPT Astra International Tbk',
  companyUrl:
    'https://drive.google.com/file/d/1WnY9lj2eNExOMzY-hYszUR9plnWXxuiJ/view?usp=sharing',
  location: 'Auto2000 Pasteur – Jl. Djunjunan No. 192, Kota Bandung, Jawa Barat',
  period: '7 Oktober 2024 s.d. 5 Januari 2025',
  periodEn: 'October 7, 2024 – January 5, 2025',
  employmentType: 'Magang (Internship)',
  employmentTypeEn: 'Internship',
  description: 'Pergudangan; Persediaan; Suku Cadang; Otomotif; Dealer',
  companyLogo: '/images/wp/2026/08/image.webp',
  tagColor: '#D32F2F',
  achievements: [
    'Mengoptimalkan penataan rak penyimpanan suku cadang berdasarkan kode standar agar alur kerja gudang jadi lebih rapi dan efisien.',
    'Mengelola keakuratan data stok di gudang lewat stock opname berkala dan langsung memperbarui datanya di sistem Warehouse Management System (WMS).',
    'Mengelola proses inbound dan outbound suku cadang, mulai dari pencocokan Goods Received Note (GRN) dengan Purchase Order (PO), hingga proses picking, packing, labeling, dan distribusi ke area bengkel.',
    'Melakukan rekonsiliasi data Special Service Tools (SST) dan suku cadang pada sistem, serta memantau pergerakan utilisasi alat oleh teknisi untuk meminimalisir risiko kehilangan sesuai standar operasional.',
    'Berkoordinasi aktif dengan kasir, teknisi, dan Service Advisor (SA) di bawah arahan Partman utama untuk menjaga standar operasional dan layanan serta kepatuhan aturan kebersihan dan keselamatan dealer.',
  ],
  achievementsEn: [
    'Optimized the arrangement of spare parts storage racks based on standard codes so that the warehouse workflow became neater and more efficient.',
    'Managed the accuracy of stock data in the warehouse through regular stock opname and directly updated the data in the Warehouse Management System (WMS).',
    'Managed the inbound and outbound processes of spare parts, starting from matching the Goods Received Note (GRN) with the Purchase Order (PO), to the picking, packing, labeling, and distribution processes to the workshop area.',
    'Reconciled Special Service Tools (SST) and spare parts data in the system, and monitored the movement of tool utilization by technicians to minimize the risk of loss according to operational standards.',
    'Coordinated actively with cashiers, technicians, and Service Advisors (SA) under the direction of the main Partman to maintain operational and service standards as well as compliance with dealer cleanliness and safety rules.',
  ],
  image: '/images/wp/2026/09/1728603552444.webp',
  images: [
    '/images/wp/2026/09/1728603552444.webp',
    '/images/wp/2026/09/1728603594941.webp',
    '/images/wp/2026/09/1728603683013.webp',
    '/images/wp/2026/09/1728603726158.webp',
    '/images/wp/2026/09/1733974386362.webp',
  ],
};
