import auditoriumImg from '../../assets/images/auditorium_bhakti_pos_ghibli_1795580178114.jpg';
import campusRektoratAngleImg from '../../assets/images/campus_rektorat_angle_hd.jpg';
import campusRektoratFrontImg from '../../assets/images/campus_rektorat_front_hd.jpg';
import campusStimlogWingImg from '../../assets/images/campus_stimlog_wing_hd.jpg';
import centerTechImg from '../../assets/images/center_of_technology_ghibli_v2_hd.jpg';
import gedungPendidikanImg from '../../assets/images/gedung_pendidikan_ghibli_signed_hd.jpg';
import heroPoltekposImg from '../../assets/images/poltekpos_hero_ghibli_road_1795584114457.jpg';
import stimlogBuildingImg from '../../assets/images/stimlog_building_ghibli_official_hd.jpg';
import studentCenterImg from '../../assets/images/student_center_ghibli_clean_1795579894758.jpg';
import climbingWallImg from '../../assets/images/ulbi_climbing_wall_ghibli_clean_1795580405096.jpg';
import courtyardImg from '../../assets/images/ulbi_courtyard_ghibli_clean_1795580401808.jpg';
import pendopoImg from '../../assets/images/ulbi_pendopo_pavilion_ghibli_clean_1795580405460.jpg';
import ypbpiBuildingImg from '../../assets/images/ypbpi_building_ghibli_official_hd.jpg';

export type { CourseRecord } from './courseRecords';
export { COURSE_RECORDS } from './courseRecords';

export interface GalleryItem {
  id: string;
  src: string;
  filename: string;
  title: string;
  caption: string;
  alt: string;
  group: 'ghibli' | 'campus-logistics';
  objectPosition?: 'center' | 'top';
  dateLabel?: string;
}

export interface ServQualDimension {
  id: string;
  nameId: string;
  nameEn: string;
  performance: string;
  performanceNum: number;
  expectation: string;
  expectationNum: number;
  gap: string;
  tki: string;
  tkiNum: number;
}

export interface QuadrantAPriority {
  attributeNo: number;
  dimension: string;
  statement: string;
  gap: string;
  importance: string;
  performance: string;
  tki: string;
  recommendation: string;
}

export interface OtherQuadrantSummary {
  quadrant: 'Kuadran B' | 'Kuadran C' | 'Kuadran D';
  label: string;
  attributes: number[];
  recommendation: string;
}

export const HERO_ILLUSTRATION_SRC = courtyardImg;

export const ACADEMIC_PROFILE = {
  fullName: 'Dhia Najmi Athallah, S.Tr.Log.',
  shortName: 'Dhia Najmi Athallah',
  monogram: 'DA',
  degreeTitle: 'Sarjana Terapan Logistik (S.Tr.Log.)',
  program: 'D4 Logistik Bisnis',
  institution: 'Universitas Logistik & Bisnis Internasional (ULBI)',
  campusLocation: 'Bandung, Jawa Barat',
  gpa: '3,26',
  gpaScale: '4,00',
  creditsCompleted: 149,
  totalCoursesExpected: 54,
  predicate: 'Sangat Memuaskan',
  graduationDate: '29 Agustus 2025',
  intakePeriod: '2022/2023 Ganjil',
  email: 'dhnajth@gmail.com',
  officialProgramUrl: 'https://ulbi.ac.id/program/d4-logistik-bisnis/',
  legalDecree: 'SK Mendikbudristek RI No. 334/E/O/2022',
  legalDecreeDate: '24 Mei 2022',
  pdfTranscriptAvailable: false,
  pdfThesisAvailable: false,
  institutionalSummary:
    'Program studi D4 Logistik Bisnis (Sarjana Terapan Logistik / S.Tr.Log.) diselenggarakan oleh Universitas Logistik & Bisnis Internasional (ULBI) di Bandung, Jawa Barat — perguruan tinggi hasil penggabungan Politeknik Pos Indonesia (Poltekpos) dan Sekolah Tinggi Manajemen Logistik Indonesia (STIMLOG) di bawah naungan Yayasan Pendidikan Bhakti Pos Indonesia (YPBPI) berdasarkan SK Mendikbudristek RI No. 334/E/O/2022 tanggal 24 Mei 2022.',
};

/**
 * 12 gambar galeri (seluruh aset selain courtyard hero):
 * - 9 ilustrasi bergaya Ghibli ditampilkan paling awal
 * - 3 dokumentasi kampus ditampilkan setelahnya
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  // 9 Ilustrasi Bergaya Ghibli (Urutan 1–9)
  {
    id: 'ghibli-ypbpi',
    src: ypbpiBuildingImg,
    filename: 'ypbpi_building_ghibli_official_hd.jpg',
    title: 'Yayasan Pendidikan Bhakti Pos Indonesia (YPBPI)',
    dateLabel: '16 Februari 2000',
    caption:
      'Ilustrasi bergaya Ghibli gedung Yayasan Pendidikan Bhakti Pos Indonesia (YPBPI) dengan logo resmi dan fasad kisi-kisi oranye.',
    alt: 'Ilustrasi bergaya Ghibli gedung Yayasan Pendidikan Bhakti Pos Indonesia dengan logo resmi YPBPI dan tulisan fasad oranye di bawah langit cerah',
    group: 'ghibli',
  },
  {
    id: 'ghibli-poltekpos',
    src: heroPoltekposImg,
    filename: 'poltekpos_hero_ghibli_road_1795584114457.jpg',
    title: 'Politeknik Pos Indonesia (Poltekpos)',
    dateLabel: '05 Juli 2001',
    caption:
      'Ilustrasi bergaya Ghibli gedung utama Politeknik Pos Indonesia lengkap dengan lisplang YPBPI dan halaman depan kampus.',
    alt: 'Ilustrasi bergaya Ghibli gedung Politeknik Pos Indonesia dengan tulisan Yayasan Pendidikan Bhakti Pos Indonesia di lisplang oranye atas dan logo Poltekpos di fasad tengah',
    group: 'ghibli',
    objectPosition: 'top',
  },
  {
    id: 'ghibli-stimlog',
    src: stimlogBuildingImg,
    filename: 'stimlog_building_ghibli_official_hd.jpg',
    title: 'Sekolah Tinggi Manajemen Logistik Indonesia (STIMLOG)',
    dateLabel: '22 Juli 2013',
    caption:
      'Ilustrasi bergaya Ghibli gedung STIMLOG dengan logo resmi heksagonal oranye-biru dan selasar kanopi Manajemen Logistik & Transportasi.',
    alt: 'Ilustrasi bergaya Ghibli gedung STIMLOG tiga lantai dengan logo resmi STIMLOG, tulisan Manajemen Logistik dan Manajemen Transportasi, serta dinding batu kampus',
    group: 'ghibli',
  },
  {
    id: 'ghibli-pendidikan',
    src: gedungPendidikanImg,
    filename: 'gedung_pendidikan_ghibli_signed_hd.jpg',
    title: 'Gedung Pendidikan ULBI',
    caption:
      'Ilustrasi bergaya Ghibli Gedung Pendidikan dengan fasad batu travertine, huruf timbul biru tua, dan koridor kanopi oranye.',
    alt: 'Ilustrasi bergaya Ghibli Gedung Pendidikan ULBI dengan tulisan Gedung Pendidikan di dinding batu, selasar oranye, dan halaman rumput hijau',
    group: 'ghibli',
  },
  {
    id: 'ghibli-student-center',
    src: studentCenterImg,
    filename: 'student_center_ghibli_clean_1795579894758.jpg',
    title: 'Student Center ULBI',
    caption:
      'Ilustrasi bergaya Ghibli bangunan Student Center dengan pilar sudut oranye dan koridor kegiatan mahasiswa.',
    alt: 'Ilustrasi bergaya Ghibli paviliun Student Center ULBI berdinding krem dengan pilar sudut oranye dan pepohonan hijau kampus',
    group: 'ghibli',
  },
  {
    id: 'ghibli-center-tech',
    src: centerTechImg,
    filename: 'center_of_technology_ghibli_v2_hd.jpg',
    title: 'Center of Technology ULBI',
    caption:
      'Ilustrasi bergaya Ghibli paviliun kaca dan panel oranye Center of Technology (PEDP Grants) di lingkungan kampus ULBI.',
    alt: 'Ilustrasi bergaya Ghibli Center of Technology ULBI berfasad oranye dan kaca dengan tulisan Polytechnic Education Development Project PEDP Grants',
    group: 'ghibli',
  },
  {
    id: 'ghibli-auditorium',
    src: auditoriumImg,
    filename: 'auditorium_bhakti_pos_ghibli_1795580178114.jpg',
    title: 'Auditorium Bhakti Pos Indonesia',
    caption:
      'Ilustrasi bergaya Ghibli Auditorium Bhakti Pos Indonesia dengan kanopi oranye cerah dan halaman terbuka kampus.',
    alt: 'Ilustrasi bergaya Ghibli Auditorium Bhakti Pos Indonesia dengan tulisan di kanopi oranye, fasad putih, dan taman pepohonan hijau',
    group: 'ghibli',
  },
  {
    id: 'ghibli-climbing-wall',
    src: climbingWallImg,
    filename: 'ulbi_climbing_wall_ghibli_clean_1795580405096.jpg',
    title: 'Area Panjat Tebing Kampus ULBI',
    caption:
      'Ilustrasi bergaya Ghibli menara panjat tebing berwarna oranye-biru yang dikelilingi pepohonan teduh kampus.',
    alt: 'Ilustrasi bergaya Ghibli menara panjat tebing outdoor kampus ULBI bermotif geometris oranye dan biru di antara pepohonan rindang',
    group: 'ghibli',
  },
  {
    id: 'ghibli-pendopo',
    src: pendopoImg,
    filename: 'ulbi_pendopo_pavilion_ghibli_clean_1795580405460.jpg',
    title: 'Pendopo Kampus ULBI',
    caption:
      'Ilustrasi bergaya Ghibli pendopo beratap joglo dengan pagar oranye yang berdiri di atas aliran air taman kampus.',
    alt: 'Ilustrasi bergaya Ghibli pendopo joglo kampus ULBI berpagar oranye di atas kolam taman yang dikelilingi tanaman hijau',
    group: 'ghibli',
  },

  // 3 Dokumentasi Kampus (Urutan 10–12)
  {
    id: 'campus-rektorat-front',
    src: campusRektoratFrontImg,
    filename: 'campus_rektorat_front_hd.jpg',
    title: 'Fasad Depan Gedung Rektorat ULBI',
    caption:
      'Dokumentasi foto tampak depan gedung administrasi tiga lantai Universitas Logistik & Bisnis Internasional Bandung.',
    alt: 'Foto tampak depan Gedung Rektorat Universitas Logistik dan Bisnis Internasional Bandung berwarna oranye dan putih',
    group: 'campus-logistics',
  },
  {
    id: 'campus-rektorat-angle',
    src: campusRektoratAngleImg,
    filename: 'campus_rektorat_angle_hd.jpg',
    title: 'Perspektif Halaman Rektorat ULBI',
    caption:
      'Sudut pandang arsitektur halaman depan Gedung Rektorat ULBI di Jalan Sariasih No. 54, Bandung.',
    alt: 'Foto perspektif sudut halaman Gedung Rektorat ULBI Bandung dengan kanopi dan taman depan',
    group: 'campus-logistics',
  },
  {
    id: 'campus-stimlog-wing',
    src: campusStimlogWingImg,
    filename: 'campus_stimlog_wing_hd.jpg',
    title: 'Gedung Sayap Akademik STIMLOG',
    caption:
      'Dokumentasi foto bangunan perkuliahan sayap STIMLOG di lingkungan kampus Sariasih ULBI Bandung.',
    alt: 'Foto gedung sayap akademik STIMLOG Universitas Logistik dan Bisnis Internasional di Bandung',
    group: 'campus-logistics',
  },
];


export const THESIS_DATA = {
  title:
    'Analisis Kualitas Pelayanan PT. Pos Indonesia (Persero) Cabang KPRK Sintang 78600 untuk Meningkatkan Kepuasan Pelanggan dengan Integrasi ServQual, IPA, dan CSI',
  partner: 'PT. Pos Indonesia (Persero) Cabang KPRK Sintang 78600',
  location: 'Kabupaten Sintang, Kapuas Hulu, dan Melawi, Kalimantan Barat',
  methods: [
    'Service Quality (ServQual)',
    'Importance Performance Analysis (IPA)',
    'Customer Satisfaction Index (CSI)',
  ],
  sampleSize: 50,
  attributeCount: 20,
  dimensionCount: 5,
  summaryMetrics: {
    csi: '94,65%',
    csiCategory: 'Excellent',
    avgPerformance: '4,732',
    avgExpectation: '4,807',
    avgGap: '−0,075',
    suitabilityRate: '98,44%',
    cronbachPerformance: '0,9574',
    cronbachExpectation: '0,9288',
  },
  dimensions: [
    {
      id: 'tangibles',
      nameId: 'Bukti fisik',
      nameEn: 'Tangibles',
      performance: '4,765',
      performanceNum: 4.765,
      expectation: '4,830',
      expectationNum: 4.83,
      gap: '−0,065',
      tki: '98,65%',
      tkiNum: 98.65,
    },
    {
      id: 'reliability',
      nameId: 'Keandalan',
      nameEn: 'Reliability',
      performance: '4,745',
      performanceNum: 4.745,
      expectation: '4,800',
      expectationNum: 4.8,
      gap: '−0,055',
      tki: '98,85%',
      tkiNum: 98.85,
    },
    {
      id: 'responsiveness',
      nameId: 'Daya tanggap',
      nameEn: 'Responsiveness',
      performance: '4,720',
      performanceNum: 4.72,
      expectation: '4,805',
      expectationNum: 4.805,
      gap: '−0,085',
      tki: '98,23%',
      tkiNum: 98.23,
    },
    {
      id: 'assurance',
      nameId: 'Jaminan',
      nameEn: 'Assurance',
      performance: '4,730',
      performanceNum: 4.73,
      expectation: '4,845',
      expectationNum: 4.845,
      gap: '−0,115',
      tki: '97,63%',
      tkiNum: 97.63,
    },
    {
      id: 'empathy',
      nameId: 'Empati',
      nameEn: 'Empathy',
      performance: '4,700',
      performanceNum: 4.7,
      expectation: '4,755',
      expectationNum: 4.755,
      gap: '−0,055',
      tki: '98,84%',
      tkiNum: 98.84,
    },
  ] satisfies ServQualDimension[],
  quadrantAPriorities: [
    {
      attributeNo: 1,
      dimension: 'Bukti fisik',
      statement: 'Fasilitas kantor (meja, kursi, ruang tunggu) bersih dan nyaman.',
      gap: '−0,16',
      importance: '4,82',
      performance: '4,66',
      tki: '96,68%',
      recommendation:
        'Perbaikan kebersihan dan kenyamanan ruang tunggu, pencahayaan, tata letak, kelengkapan sarana, serta pemeliharaan rutin.',
    },
    {
      attributeNo: 9,
      dimension: 'Daya tanggap',
      statement: 'Pegawai cepat merespons permintaan pelanggan.',
      gap: '−0,16',
      importance: '4,88',
      performance: '4,72',
      tki: '96,72%',
      recommendation:
        'Tinjau alur kerja, pangkas prosedur tidak efisien, dan pantau target waktu penyelesaian layanan.',
    },
    {
      attributeNo: 13,
      dimension: 'Jaminan',
      statement: 'Pegawai memiliki pengetahuan dan kemampuan teknis yang baik.',
      gap: '−0,18',
      importance: '4,88',
      performance: '4,70',
      tki: '96,31%',
      recommendation:
        'Pelatihan teknis operasional, penguasaan teknologi layanan, dan pembekalan SOP penanganan masalah.',
    },
    {
      attributeNo: 16,
      dimension: 'Jaminan',
      statement: 'Pegawai dapat dipercaya dalam menyelesaikan permasalahan.',
      gap: '−0,14',
      importance: '4,84',
      performance: '4,70',
      tki: '97,11%',
      recommendation:
        'Tingkatkan penyelesaian keluhan terkait informasi kiriman dan berita acara dengan pemantauan SLA.',
    },
  ] satisfies QuadrantAPriority[],
  otherQuadrants: [
    {
      quadrant: 'Kuadran B',
      label: 'Pertahankan Atribut Unggulan',
      attributes: [2, 4, 5, 6, 8, 10, 12, 14, 15, 20],
      recommendation:
        'Usulan penelitian: pertahankan konsistensi kinerja pada 10 atribut unggulan yang sudah memiliki tingkat kepentingan dan kinerja tinggi.',
    },
    {
      quadrant: 'Kuadran C',
      label: 'Pantau Prioritas Rendah',
      attributes: [3, 7, 11, 17, 19],
      recommendation:
        'Usulan penelitian: lakukan pemantauan berkala terhadap 5 atribut prioritas rendah agar kualitas tidak menurun.',
    },
    {
      quadrant: 'Kuadran D',
      label: 'Evaluasi Efisiensi',
      attributes: [18],
      recommendation:
        'Usulan penelitian: evaluasi efisiensi alokasi sumber daya pada atribut 18 agar dapat difokuskan ke atribut prioritas Kuadran A.',
    },
  ] satisfies OtherQuadrantSummary[],
  editorialNote:
    'Catatan editorial: Abstrak skripsi menyebut lima atribut pada Kuadran A (termasuk aspek “kesopanan pelayanan”), sedangkan tabel rincian hasil IPA dan kesimpulan Bab V menetapkan empat atribut prioritas (Atribut 1, 9, 13, dan 16). Ringkasan di atas menggunakan empat atribut yang didukung tabel hasil IPA dan kesimpulan Bab V. Seluruh rekomendasi ditampilkan sebagai usulan penelitian dan tidak diklaim sudah diterapkan.',
};
