import React from 'react';
import type { ExperienceCardProps } from './internshipExperiences';

// 1. Grab / Shopee / Maxim
export const grabShopeeMaximData: ExperienceCardProps = {
  title: 'Driver & Courier',
  company: (
    <>
      Grab Teknologi Indonesia (Grab)
      <br />
      Shopee Internasional Indonesia (Shopee)
      <br />
      Teknologi Perdana Indonesia (Maxim)
    </>
  ),
  location: 'Pontianak',
  period: 'Feb 2026 s.d. Sekarang',
  periodEn: 'Feb 2026 – Present',
  employmentType:
    'Mandiri, Tanpa Jam Operasional dan Wilayah Tetap (Freelancer)',
  employmentTypeEn:
    'Independent, No Fixed Operating Hours and Area (Freelancer)',
  description: 'Transportasi; Jasa Layanan; Kurir–Ojek; Pesan–Antar; Aplikasi',
  tagColor: '#00B14F',
  achievements: [
    'Melayani transportasi penumpang serta distribusi makanan dan paket barang dengan memastikan keamanan, kebersihan, dan ketepatan waktu hingga ke lokasi tujuan.',
    'Berkoordinasi secara aktif dengan pelanggan, mitra restoran, dan pihak keamanan/parkir demi kelancaran proses ambil-antar pesanan.',
    'Mengatur rute perjalanan secara mandiri dan mengelola waktu secara efisien untuk memaksimalkan performa akun serta mencapai target harian.',
    'Mematuhi standar operasional dengan menggunakan atribut resmi serta merawat kondisi kendaraan secara rutin guna meminimalisir kendala teknis di jalan.',
  ],
  achievementsEn: [
    'Served passenger transportation and the distribution of food and goods packages by ensuring safety, cleanliness, and punctuality to the destination.',
    'Coordinated actively with customers, restaurant partners, and security/parking parties for the smooth pick-up and delivery process of orders.',
    'Arranged travel routes independently and managed time efficiently to maximize account performance and achieve daily targets.',
    'Complied with operational standards by using official attributes and maintaining vehicle conditions regularly to minimize technical obstacles on the road.',
  ],
  image: '/images/eksternal/grab-1.webp',
  images: [
    '/images/eksternal/grab-2.webp',
    '/images/eksternal/grab-3.webp',
    '/images/eksternal/grab-4.webp',
    '/images/eksternal/grab-5.webp',
  ],
};

// 2. Mandiri Utama Finance - MUF
export const mufData: ExperienceCardProps = {
  title: 'Mitra MUF Dana',
  company: 'MUF\nPT Mandiri Utama Finance',
  location: 'Pontianak, Kalimantan Barat',
  period: 'Mar 2026 s.d. Sekarang',
  periodEn: 'Mar 2026 – Present',
  employmentType:
    'Mandiri, Berbasis Komisi, Tanpa Gaji, Tanpa Absensi (Freelancer)',
  employmentTypeEn:
    'Independent, Commission-Based, No Salary, No Attendance (Freelancer)',
  description: 'BUMN; Keuangan; Leasing; Pembiayaan Kendaraan; Sales',
  companyLogo: '/images/wp/2026/08/image-1.webp',
  tagColor: '#003366',
  achievements: [
    'Memasarkan produk pinjaman dana tunai dengan jaminan BPKB kendaraan, baik untuk roda dua (motor) maupun roda empat (mobil).',
    'Menyesuaikan produk pembiayaan yang akan diajukan agar sejalan dengan kebutuhan serta kemampuan finansial calon klien.',
    'Mendampingi klien dalam proses pengajuan, mulai dari melengkapi berkas dokumen hingga dana berhasil dicairkan.',
    'Berkoordinasi secara aktif dengan tim MUF untuk memastikan proses administrasi dan pengajuan berjalan sesuai standar operasional yang berlaku.',
  ],
  achievementsEn: [
    'Marketed cash loan products with vehicle BPKB collateral, both for two-wheelers (motorcycles) and four-wheelers (cars).',
    'Adjusted the financing products to be proposed to align with the needs and financial capabilities of prospective clients.',
    'Assisted clients in the application process, starting from completing document files until the funds were successfully disbursed.',
    'Coordinated actively with the MUF team to ensure the administrative and application processes ran according to applicable operational standards.',
  ],
  image: '/images/wp/2026/08/unnamed.png',
};
