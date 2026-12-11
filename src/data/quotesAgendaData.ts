import type { AgendaItem } from '../components/AgendaCarousel';
import type { AppLanguage } from './studioData';
import worksBookCoverImg from '../assets/images/works_book_cover_1796490687302.jpg';
import worksFilmStillImg from '../assets/images/works_film_still_1796490688094.jpg';
import worksObjectStudyImg from '../assets/images/works_object_study_1796490689099.jpg';
import projectFleetNetworkImg from '../assets/images/project_fleet_network_1795534585692.jpg';
import projectWmsWarehouseImg from '../assets/images/project_wms_warehouse_1795534585963.jpg';
import ulbiCourtyardImg from '../assets/images/ulbi_courtyard_ghibli_clean_1795580401808.jpg';

const QUOTES_CAROUSEL_DATA: Record<
  string,
  Record<AppLanguage, AgendaItem[]>
> = {
  'quotes-wisdom': {
    en: [
      {
        title: 'Wisdom · Restraint',
        description:
          '“Calmness is the cradle of power—quiet judgment consistently outlives hurried reactions.”',
        ctaLabel: 'Next Quote',
        href: '#',
        image: worksFilmStillImg,
        imageCredit: 'Commonplace Archive · Timber Reading Room',
        imageCreditUrl: '#',
      },
      {
        title: 'Wisdom · Perspective',
        description:
          '“What matters most is rarely the loudest item on the page, but the principle holding everything steady.”',
        ctaLabel: 'Next Quote',
        href: '#',
        image: ulbiCourtyardImg,
        imageCredit: 'Campus Courtyard Study',
        imageCreditUrl: '#',
      },
    ],
    id: [
      {
        title: 'Hikmah · Ketenangan',
        description:
          '“Ketenangan adalah sumber kejernihan pikir—keputusan yang matang selalu melampaui ketergesaan.”',
        ctaLabel: 'Kutipan Berikutnya',
        href: '#',
        image: worksFilmStillImg,
        imageCredit: 'Arsip Catatan · Ruang Baca Kayu',
        imageCreditUrl: '#',
      },
      {
        title: 'Hikmah · Sudut Pandang',
        description:
          '“Hal yang paling menentukan jarang sekali yang paling riuh di layar, melainkan prinsip tenang di baliknya.”',
        ctaLabel: 'Kutipan Berikutnya',
        href: '#',
        image: ulbiCourtyardImg,
        imageCredit: 'Studi Pelataran Kampus',
        imageCreditUrl: '#',
      },
    ],
  },

  'quotes-design': {
    en: [
      {
        title: 'Robert Bringhurst · Typography',
        description:
          '“Typography exists to honor content; when the reader notices spacing before ornament, the page has succeeded.”',
        ctaLabel: 'Discover',
        href: '#',
        image: worksBookCoverImg,
        imageCredit: 'Linen Monograph Reading Copy',
        imageCreditUrl: '#',
      },
      {
        title: 'John Maeda · Simplicity',
        description:
          '“Simplicity is about subtracting the obvious and adding the meaningful.”',
        ctaLabel: 'Next Quote',
        href: '#',
        image: worksObjectStudyImg,
        imageCredit: 'Minimalist Proportion & Measure Study',
        imageCreditUrl: '#',
      },
      {
        title: 'Dieter Rams · Clarity',
        description:
          '“Good design is as little design as possible. Less, because it concentrates on the essential aspects.”',
        ctaLabel: 'Next Quote',
        href: '#',
        image: projectWmsWarehouseImg,
        imageCredit: 'Functional Systems Layout',
        imageCreditUrl: '#',
      },
    ],
    id: [
      {
        title: 'Robert Bringhurst · Tipografi',
        description:
          '“Tipografi hadir untuk memuliakan isi bacaan; ketika pembaca lebih dulu merasakan ruang yang tenang daripada hiasan, halaman itu berhasil.”',
        ctaLabel: 'Jelajahi',
        href: '#',
        image: worksBookCoverImg,
        imageCredit: 'Salinan Monograf Linen',
        imageCreditUrl: '#',
      },
      {
        title: 'John Maeda · Kesederhanaan',
        description:
          '“Kesederhanaan adalah mengurangi hal yang terlalu gamblang dan menambahkan hal yang sungguh bermakna.”',
        ctaLabel: 'Kutipan Berikutnya',
        href: '#',
        image: worksObjectStudyImg,
        imageCredit: 'Studi Proporsi & Presisi',
        imageCreditUrl: '#',
      },
      {
        title: 'Dieter Rams · Kejernihan',
        description:
          '“Desain yang baik adalah desain sesedikit mungkin—berfokus penuh pada hal-hal yang paling esensial.”',
        ctaLabel: 'Kutipan Berikutnya',
        href: '#',
        image: projectWmsWarehouseImg,
        imageCredit: 'Tata Letak Sistem Fungsional',
        imageCreditUrl: '#',
      },
    ],
  },

  'quotes-strategy': {
    en: [
      {
        title: 'Michael E. Porter · Strategy',
        description:
          '“The essence of strategy is choosing what not to do—focus multiplies operational leverage.”',
        ctaLabel: 'Discover',
        href: '#',
        image: projectFleetNetworkImg,
        imageCredit: 'Distribution Network Flow Study',
        imageCreditUrl: '#',
      },
      {
        title: 'Donella Meadows · Systems',
        description:
          '“Before disturbing a system, watch how its feedback loops already behave over time.”',
        ctaLabel: 'Next Quote',
        href: '#',
        image: projectWmsWarehouseImg,
        imageCredit: 'Warehouse Operations & Flow',
        imageCreditUrl: '#',
      },
    ],
    id: [
      {
        title: 'Michael E. Porter · Strategi',
        description:
          '“Inti dari strategi adalah keberanian memilih hal-hal yang tidak perlu dikerjakan agar fokus tetap utuh.”',
        ctaLabel: 'Jelajahi',
        href: '#',
        image: projectFleetNetworkImg,
        imageCredit: 'Studi Alur Jaringan Distribusi',
        imageCreditUrl: '#',
      },
      {
        title: 'Donella Meadows · Sistem',
        description:
          '“Sebelum mengubah suatu sistem, amati lebih dulu bagaimana umpan baliknya bekerja sepanjang waktu.”',
        ctaLabel: 'Kutipan Berikutnya',
        href: '#',
        image: projectWmsWarehouseImg,
        imageCredit: 'Operasional & Arus Gudang',
        imageCreditUrl: '#',
      },
    ],
  },

  'quotes-craft': {
    en: [
      {
        title: 'Soetsu Yanagi · Craft',
        description:
          '“Good craft reveals patience in the quiet joints and corners nobody inspects closely.”',
        ctaLabel: 'Discover',
        href: '#',
        image: worksObjectStudyImg,
        imageCredit: 'Stoneware & Brass Caliper Study',
        imageCreditUrl: '#',
      },
      {
        title: 'Marshall McLuhan · Tools',
        description:
          '“We shape our tools, and thereafter our tools quietly shape how we think and build.”',
        ctaLabel: 'Next Quote',
        href: '#',
        image: worksBookCoverImg,
        imageCredit: 'Studio Desk Monograph',
        imageCreditUrl: '#',
      },
    ],
    id: [
      {
        title: 'Soetsu Yanagi · Kriya',
        description:
          '“Kriya yang baik terlihat dari kesabaran merapikan sambungan dan sudut tenang yang jarang dilihat orang.”',
        ctaLabel: 'Jelajahi',
        href: '#',
        image: worksObjectStudyImg,
        imageCredit: 'Studi Keramik & Jangka Kuningan',
        imageCreditUrl: '#',
      },
      {
        title: 'Marshall McLuhan · Perangkat',
        description:
          '“Kita membentuk perangkat kita, lalu perangkat tersebut perlahan membentuk cara kita berpikir dan berkarya.”',
        ctaLabel: 'Kutipan Berikutnya',
        href: '#',
        image: worksBookCoverImg,
        imageCredit: 'Monograf Meja Studio',
        imageCreditUrl: '#',
      },
    ],
  },

  'quotes-poetics': {
    en: [
      {
        title: 'Jun’ichirō Tanizaki · Shadows',
        description:
          '“We find beauty not in the object alone, but in the subtle meeting between soft light and shadow around it.”',
        ctaLabel: 'Discover',
        href: '#',
        image: worksFilmStillImg,
        imageCredit: 'Timber Corridor · Diffused Light',
        imageCreditUrl: '#',
      },
      {
        title: 'Yasujirō Ozu · Stillness',
        description:
          '“Quiet intervals between moments hold as much emotion as the conversation itself.”',
        ctaLabel: 'Next Quote',
        href: '#',
        image: ulbiCourtyardImg,
        imageCredit: 'Afternoon Shade Courtyard',
        imageCreditUrl: '#',
      },
    ],
    id: [
      {
        title: 'Jun’ichirō Tanizaki · Puitika',
        description:
          '“Keindahan tidak berdiri di benda itu sendiri, melainkan lahir pada pertemuan antara cahaya lembut dan bayangan di sekitarnya.”',
        ctaLabel: 'Jelajahi',
        href: '#',
        image: worksFilmStillImg,
        imageCredit: 'Koridor Kayu · Cahaya Teduh',
        imageCreditUrl: '#',
      },
      {
        title: 'Yasujirō Ozu · Kesunyian',
        description:
          '“Jeda hening di antara dua percakapan menyimpan bobot rasa yang sama dalamnya dengan dialog itu sendiri.”',
        ctaLabel: 'Kutipan Berikutnya',
        href: '#',
        image: ulbiCourtyardImg,
        imageCredit: 'Pelataran Teduh Sore',
        imageCreditUrl: '#',
      },
    ],
  },

  'quotes-notes': {
    en: [
      {
        title: 'Commonplace Ledger · Notes',
        description:
          '“Keep a notebook close enough that fleeting field observations mature into durable working principles.”',
        ctaLabel: 'Discover',
        href: '#',
        image: worksBookCoverImg,
        imageCredit: 'Studio Commonplace Archive',
        imageCreditUrl: '#',
      },
      {
        title: 'Field Margin · Reading',
        description:
          '“To underline a passage is to mark a conversation you intend to finish years later.”',
        ctaLabel: 'Next Quote',
        href: '#',
        image: worksObjectStudyImg,
        imageCredit: 'Brass Caliper & Linen Journal',
        imageCreditUrl: '#',
      },
    ],
    id: [
      {
        title: 'Buku Catatan Umum · Catatan',
        description:
          '“Dekatkan buku catatan agar pengamatan lapangan sepintas tumbuh menjadi prinsip kerja yang tahan waktu.”',
        ctaLabel: 'Jelajahi',
        href: '#',
        image: worksBookCoverImg,
        imageCredit: 'Arsip Catatan Studio',
        imageCreditUrl: '#',
      },
      {
        title: 'Garis Margin · Bacaan',
        description:
          '“Menggarisbawahi sebuah paragraf berarti menandai percakapan yang kelak ingin kita lanjutkan lagi.”',
        ctaLabel: 'Kutipan Berikutnya',
        href: '#',
        image: worksObjectStudyImg,
        imageCredit: 'Jurnal Linen & Alat Ukur Kuningan',
        imageCreditUrl: '#',
      },
    ],
  },
};

export function getQuotesAgendaItems(
  activeLevel2Id: string | null,
  language: AppLanguage
): AgendaItem[] {
  if (activeLevel2Id && QUOTES_CAROUSEL_DATA[activeLevel2Id]) {
    return QUOTES_CAROUSEL_DATA[activeLevel2Id][language];
  }

  // Quotes overview rotates representative entries from Wisdom, Design, Strategy, Craft, Poetics & Notes
  return [
    QUOTES_CAROUSEL_DATA['quotes-design'][language][0],
    QUOTES_CAROUSEL_DATA['quotes-wisdom'][language][0],
    QUOTES_CAROUSEL_DATA['quotes-strategy'][language][0],
    QUOTES_CAROUSEL_DATA['quotes-craft'][language][0],
    QUOTES_CAROUSEL_DATA['quotes-poetics'][language][0],
    QUOTES_CAROUSEL_DATA['quotes-notes'][language][0],
  ];
}
