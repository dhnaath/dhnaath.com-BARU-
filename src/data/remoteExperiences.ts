import type { ExperienceCardProps } from './internshipExperiences';

// 1. TISCE
export const tisceData: ExperienceCardProps = {
  title: 'Import – Export',
  company: 'TISCE – Ever Trust Tools\nHuachuang Singapore Pte. Ltd.',
  location: 'Singapore (Remote)',
  period: 'November 2024 s.d. Februari 2025',
  periodEn: 'November 2024 – February 2025',
  employmentType: 'Mandiri, Berbasis Komisi, Tanpa Gaji Pokok (Freelancer)',
  employmentTypeEn:
    'Independent, Commission-Based, No Basic Salary (Freelancer)',
  description: 'Sourcing Platform; Global Partnership; RFQ; B2B; Freelance',
  companyLogo: '/images/wp/2026/08/4-1.webp',
  companyLogoDark: '/images/tisce-logo-dark.webp',
  tagColor: '#1976D2',
  achievements: [
    'Mencari dan menjaring calon pembeli lokal yang membutuhkan pasokan barang atau mesin industri dari China.',
    'Mengumpulkan dan memverifikasi spesifikasi kebutuhan barang serta detail kontak pembeli guna menyusun dokumen Request for Quotation (RFQ) yang akurat sebelum diajukan ke platform.',
    'Memantau respons dari pemasok dan menindaklanjuti penawaran kepada calon pembeli sesuai standar yang berlaku untuk mendukung kelancaran proses pengadaan.',
  ],
  achievementsEn: [
    'Search for and network with local prospective buyers who need the supply of industrial goods or machinery from China.',
    'Collect and verify goods specification needs and buyer contact details to compile accurate Request for Quotation (RFQ) documents before submitting them to the platform.',
    'Monitor responses from suppliers and follow up on offers to prospective buyers according to applicable standards to support the smooth procurement process.',
  ],
  image: '/images/wp/2026/09/Screenshot-2026-07-02-031752.webp',
  images: [
    '/images/wp/2026/09/Screenshot-2026-07-02-031752.webp',
    '/images/wp/2026/09/Screenshot-2026-07-02-031954.webp',
    '/images/wp/2026/09/Screenshot-2026-07-02-032435.webp',
    '/images/wp/2026/09/Screenshot-2026-07-02-032517.webp',
  ],
};

// 2. GOVOKASi
export const govokasiData: ExperienceCardProps = {
  title: 'Project Assistant',
  company: 'GOVOKASi Indonesia',
  location: 'Remote',
  period: 'September 2024',
  periodEn: 'September 2024',
  employmentType: 'Magang Daring Tidak Berbayar (Internship)',
  employmentTypeEn: 'Unpaid Remote Internship',
  description: 'Mentorship; Pelatihan; Pengembangan; Rancang Program',
  companyLogo: '/images/wp/2026/08/6-1.webp',
  tagColor: '#1976D2',
  achievements: [
    'Melakukan riset pasar dan audiens untuk mendukung posisi perusahaan, penyampaian pesan dan tujuan, dan pemilihan program kegiatan.',
    'Mengembangkan strategi pemasaran untuk rencana kegiatan program berdasarkan temuan riset dan hasil diskusi tim.',
    'Mendukung koordinasi tim yang beranggotakan mahasiswa dari kampus lain pada fase awal program, termasuk pembagian tugas dan penjadwalan presentasi di hadapan para mentor dan tim lain.',
  ],
  achievementsEn: [
    "Conducted market and audience research to support the company's position, message delivery and goals, and the selection of activity programs.",
    'Developed marketing strategies for program activity plans based on research findings and team discussion results.',
    'Supported the coordination of a team of students from other campuses in the early phases of the program, including dividing tasks and scheduling presentations before mentors and other teams.',
  ],
  images: [
    '/images/wp/2026/09/Project-Based-INTERNSHIP-by-GOVOKASi-Batch-54Acceler_070.webp',
    '/images/wp/2026/09/Project-Based-INTERNSHIP-by-GOVOKASi-Batch-54Acceler.webp',
    '/images/wp/2026/09/Project-Based-INTERNSHIP-by-GOVOKASi-Batch-54Acceler-1.webp',
  ],
};

// 3. GAO Tek
export const gaoTekData: ExperienceCardProps = {
  title: 'Human Resources',
  company: 'GAO Tek Inc. & GAO RFID Inc.\nGlobal Advanced Operations',
  location: 'Remote',
  period: 'Agustus 2024',
  periodEn: 'August 2024',
  employmentType: 'Magang Daring Tidak Berbayar (Internship)',
  employmentTypeEn: 'Unpaid Remote Internship',
  description: 'Pelatihan; Promosi; Penjualan; Unpaid Internship; Remote',
  companyLogo: '/images/wp/2026/08/3-1.webp',
  companyLogoDark: '/images/gao-logo-dark.webp',
  tagColor: '#1976D2',
  achievements: [
    'Melakukan screening awal terhadap resume pelamar, menyaring kandidat potensial (shortlisting), serta mengelola proses tindak lanjut hasil seleksi.',
    'Mengoptimalkan publikasi lowongan kerja (job posting) dan materi promosi rekrutmen secara berkala di berbagai platform profesional seperti LinkedIn dan Glints.',
    'Mengatur jadwal pertemuan, mengirimkan undangan atau pengingat, serta menyiapkan agenda diskusi dengan kandidat.',
    'Menangani seluruh jalur komunikasi internal maupun eksternal melalui MS Teams, Outlook, Skype, dan LinkedIn untuk memastikan penyampaian informasi berjalan jelas dan tepat waktu.',
    'Bekerja sama dengan rekan tim dan Squad Leader (SL) dan Assistant Squad Leader (ASL) dalam memastikan akurasi dan pelaksanaan tugas.',
  ],
  achievementsEn: [
    'Conducted initial screening of applicant resumes, filtered potential candidates (shortlisting), and managed the follow-up process of selection results.',
    'Optimized the publication of job vacancies (job posting) and recruitment promotion materials periodically on various professional platforms such as LinkedIn and Glints.',
    'Arranged meeting schedules, sent invitations or reminders, and prepared discussion agendas with candidates.',
    'Handled all internal and external communication channels through MS Teams, Outlook, Skype, and LinkedIn to ensure the delivery of information ran clearly and on time.',
    'Collaborated with team members and Squad Leaders (SL) and Assistant Squad Leaders (ASL) to ensure accuracy and task execution.',
  ],
  image: '/images/wp/2026/09/1728602581675-1.webp',
  images: [
    '/images/wp/2026/09/Screenshot-2026-07-02-013901.webp',
    '/images/wp/2026/09/Screenshot-2026-07-02-013545.webp',
    '/images/wp/2026/09/1728602581675-1.webp',
    '/images/wp/2026/09/1728602597549.webp',
  ],
};

export const remoteExperiences: ExperienceCardProps[] = [
  tisceData,
  govokasiData,
  gaoTekData,
];
