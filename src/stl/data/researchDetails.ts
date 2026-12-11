export interface IPAAttribute {
  id: string;
  no: number;
  dimension: 'Tangibles' | 'Reliability' | 'Responsiveness' | 'Assurance' | 'Empathy';
  statement: string;
  quadrant: 'A' | 'B' | 'C' | 'D';
  quadrantLabel: string;
  importance: number;
  performance: number;
  sumImportance: number;
  sumPerformance: number;
  expectationDistribution: [number, number, number, number, number];
  performanceDistribution: [number, number, number, number, number];
  expectationValidityR: number;
  performanceValidityR: number;
  gap: number;
  suitabilityRate: number;
  weightFactor: number;
  weightScore: number;
  recommendation: string;
}

export interface RespondentGroup {
  category: string;
  items: { label: string; count: number; percent: number }[];
}

export interface CompetencyPillar {
  id: string;
  number: string;
  name: string;
  description: string;
  industryApplication: string;
}

export const IPA_ATTRIBUTES: IPAAttribute[] = [
  {
    "id": "1",
    "no": 1,
    "dimension": "Tangibles",
    "statement": "Fasilitas fisik kantor (meja, kursi, ruang tunggu) bersih dan nyaman.",
    "quadrant": "A",
    "quadrantLabel": "Prioritas Utama (Concentrate These)",
    "importance": 4.82,
    "performance": 4.66,
    "sumImportance": 241,
    "sumPerformance": 233,
    "expectationDistribution": [
      0,
      0,
      1,
      7,
      42
    ],
    "performanceDistribution": [
      0,
      0,
      2,
      13,
      35
    ],
    "expectationValidityR": 0.47759,
    "performanceValidityR": 0.75819,
    "gap": -0.16,
    "suitabilityRate": 96.68,
    "weightFactor": 5.01,
    "weightScore": 23.36,
    "recommendation": "Perbaikan fasilitas bertahap (kebersihan, kenyamanan ruang tunggu, pencahayaan, tata letak, kelengkapan sarana penunjang) dan jadwal pemeliharaan rutin."
  },
  {
    "id": "2",
    "no": 2,
    "dimension": "Tangibles",
    "statement": "Peralatan pelayanan (komputer, printer, timbangan) modern dan berfungsi dengan baik.",
    "quadrant": "B",
    "quadrantLabel": "Pertahankan Prestasi (Keep Up The Good Work)",
    "importance": 4.86,
    "performance": 4.84,
    "sumImportance": 243,
    "sumPerformance": 242,
    "expectationDistribution": [
      0,
      0,
      2,
      3,
      45
    ],
    "performanceDistribution": [
      0,
      0,
      2,
      4,
      44
    ],
    "expectationValidityR": 0.54382,
    "performanceValidityR": 0.77975,
    "gap": -0.02,
    "suitabilityRate": 99.59,
    "weightFactor": 5.06,
    "weightScore": 24.47,
    "recommendation": "Pertahankan performa peralatan pelayanan loket (komputer, printer, timbangan) melalui pengecekan dan kalibrasi berkala."
  },
  {
    "id": "3",
    "no": 3,
    "dimension": "Tangibles",
    "statement": "Penampilan pegawai (seragam, kebersihan diri) terlihat rapi dan profesional.",
    "quadrant": "C",
    "quadrantLabel": "Prioritas Rendah (Low Priority)",
    "importance": 4.8,
    "performance": 4.72,
    "sumImportance": 240,
    "sumPerformance": 236,
    "expectationDistribution": [
      0,
      1,
      0,
      7,
      42
    ],
    "performanceDistribution": [
      0,
      0,
      2,
      10,
      38
    ],
    "expectationValidityR": 0.55695,
    "performanceValidityR": 0.77556,
    "gap": -0.08,
    "suitabilityRate": 98.33,
    "weightFactor": 4.99,
    "weightScore": 23.57,
    "recommendation": "Pantau konsistensi standar seragam dan atribut profesionalisme pegawai untuk mengantisipasi perubahan preferensi pelanggan."
  },
  {
    "id": "4",
    "no": 4,
    "dimension": "Tangibles",
    "statement": "Tata letak ruangan memudahkan pelanggan dalam mendapatkan layanan.",
    "quadrant": "B",
    "quadrantLabel": "Pertahankan Prestasi (Keep Up The Good Work)",
    "importance": 4.84,
    "performance": 4.84,
    "sumImportance": 242,
    "sumPerformance": 242,
    "expectationDistribution": [
      0,
      1,
      0,
      5,
      44
    ],
    "performanceDistribution": [
      0,
      0,
      1,
      6,
      43
    ],
    "expectationValidityR": 0.68779,
    "performanceValidityR": 0.73719,
    "gap": 0.0,
    "suitabilityRate": 100.0,
    "weightFactor": 5.03,
    "weightScore": 24.37,
    "recommendation": "Pertahankan tata letak ruangan yang telah mencapai kesesuaian 100% (Gap 0,00) melalui pembaruan SOP dan evaluasi berkala."
  },
  {
    "id": "5",
    "no": 5,
    "dimension": "Reliability",
    "statement": "Layanan diberikan sesuai dengan janji yang disampaikan.",
    "quadrant": "B",
    "quadrantLabel": "Pertahankan Prestasi (Keep Up The Good Work)",
    "importance": 4.82,
    "performance": 4.8,
    "sumImportance": 241,
    "sumPerformance": 240,
    "expectationDistribution": [
      0,
      0,
      2,
      5,
      43
    ],
    "performanceDistribution": [
      0,
      0,
      1,
      8,
      41
    ],
    "expectationValidityR": 0.76734,
    "performanceValidityR": 0.52953,
    "gap": -0.02,
    "suitabilityRate": 99.59,
    "weightFactor": 5.01,
    "weightScore": 24.06,
    "recommendation": "Jaga konsistensi standar layanan sesuai janji kepada pelanggan melalui audit SOP berkala."
  },
  {
    "id": "6",
    "no": 6,
    "dimension": "Reliability",
    "statement": "Pegawai memberikan layanan dengan benar sejak pertama kali.",
    "quadrant": "B",
    "quadrantLabel": "Pertahankan Prestasi (Keep Up The Good Work)",
    "importance": 4.82,
    "performance": 4.8,
    "sumImportance": 241,
    "sumPerformance": 240,
    "expectationDistribution": [
      0,
      0,
      2,
      5,
      43
    ],
    "performanceDistribution": [
      0,
      0,
      2,
      6,
      42
    ],
    "expectationValidityR": 0.64955,
    "performanceValidityR": 0.83744,
    "gap": -0.02,
    "suitabilityRate": 99.59,
    "weightFactor": 5.01,
    "weightScore": 24.06,
    "recommendation": "Pertahankan akurasi pelayanan sejak pertama kali (right-first-time) melalui prosedur verifikasi resi loket."
  },
  {
    "id": "7",
    "no": 7,
    "dimension": "Reliability",
    "statement": "Pengiriman barang dilakukan tepat waktu.",
    "quadrant": "C",
    "quadrantLabel": "Prioritas Rendah (Low Priority)",
    "importance": 4.72,
    "performance": 4.6,
    "sumImportance": 236,
    "sumPerformance": 230,
    "expectationDistribution": [
      0,
      0,
      3,
      8,
      39
    ],
    "performanceDistribution": [
      1,
      0,
      1,
      14,
      34
    ],
    "expectationValidityR": 0.79802,
    "performanceValidityR": 0.72415,
    "gap": -0.12,
    "suitabilityRate": 97.46,
    "weightFactor": 4.91,
    "weightScore": 22.58,
    "recommendation": "Pantau ketepatan waktu pengiriman (termasuk Paket Kilat Khusus) dan kurangi kasus keterlambatan maupun pengantaran ulang."
  },
  {
    "id": "8",
    "no": 8,
    "dimension": "Reliability",
    "statement": "Pegawai dapat menyelesaikan masalah pelanggan dengan akurat.",
    "quadrant": "B",
    "quadrantLabel": "Pertahankan Prestasi (Keep Up The Good Work)",
    "importance": 4.84,
    "performance": 4.78,
    "sumImportance": 242,
    "sumPerformance": 239,
    "expectationDistribution": [
      0,
      0,
      2,
      4,
      44
    ],
    "performanceDistribution": [
      1,
      0,
      0,
      7,
      42
    ],
    "expectationValidityR": 0.8436,
    "performanceValidityR": 0.80399,
    "gap": -0.06,
    "suitabilityRate": 98.76,
    "weightFactor": 5.03,
    "weightScore": 24.06,
    "recommendation": "Pertahankan ketepatan koordinasi Customer Service dan SPV Operasi Kurir dalam menuntaskan kendala pengiriman."
  },
  {
    "id": "9",
    "no": 9,
    "dimension": "Responsiveness",
    "statement": "Pegawai cepat dalam merespons permintaan pelanggan.",
    "quadrant": "A",
    "quadrantLabel": "Prioritas Utama (Concentrate These)",
    "importance": 4.88,
    "performance": 4.72,
    "sumImportance": 244,
    "sumPerformance": 236,
    "expectationDistribution": [
      0,
      0,
      1,
      4,
      45
    ],
    "performanceDistribution": [
      1,
      0,
      2,
      6,
      41
    ],
    "expectationValidityR": 0.7105,
    "performanceValidityR": 0.89326,
    "gap": -0.16,
    "suitabilityRate": 96.72,
    "weightFactor": 5.08,
    "weightScore": 23.96,
    "recommendation": "Tinjau ulang alur kerja pelayanan, pangkas prosedur tidak efisien, dan terapkan sistem monitoring berbasis target waktu penyelesaian."
  },
  {
    "id": "10",
    "no": 10,
    "dimension": "Responsiveness",
    "statement": "Keluhan pelanggan ditangani dengan cepat dan tepat.",
    "quadrant": "B",
    "quadrantLabel": "Pertahankan Prestasi (Keep Up The Good Work)",
    "importance": 4.86,
    "performance": 4.76,
    "sumImportance": 243,
    "sumPerformance": 238,
    "expectationDistribution": [
      0,
      0,
      1,
      5,
      44
    ],
    "performanceDistribution": [
      1,
      0,
      0,
      8,
      41
    ],
    "expectationValidityR": 0.89628,
    "performanceValidityR": 0.85286,
    "gap": -0.1,
    "suitabilityRate": 97.94,
    "weightFactor": 5.06,
    "weightScore": 24.06,
    "recommendation": "Pertahankan standar penyelesaian keluhan di sistem Customer Complaint Handling (CCH) serta tekan kasus follow-up berulang."
  },
  {
    "id": "11",
    "no": 11,
    "dimension": "Responsiveness",
    "statement": "Waktu tunggu pelanggan untuk dilayani cukup singkat.",
    "quadrant": "C",
    "quadrantLabel": "Prioritas Rendah (Low Priority)",
    "importance": 4.64,
    "performance": 4.6,
    "sumImportance": 232,
    "sumPerformance": 230,
    "expectationDistribution": [
      1,
      0,
      3,
      8,
      38
    ],
    "performanceDistribution": [
      1,
      0,
      3,
      10,
      36
    ],
    "expectationValidityR": 0.28246,
    "performanceValidityR": 0.49501,
    "gap": -0.04,
    "suitabilityRate": 99.14,
    "weightFactor": 4.83,
    "weightScore": 22.2,
    "recommendation": "Pantau waktu tunggu antrean loket agar tetap responsif apabila volume pengiriman mengalami lonjakan musiman."
  },
  {
    "id": "12",
    "no": 12,
    "dimension": "Responsiveness",
    "statement": "Pegawai menjelaskan proses layanan dengan jelas.",
    "quadrant": "B",
    "quadrantLabel": "Pertahankan Prestasi (Keep Up The Good Work)",
    "importance": 4.84,
    "performance": 4.8,
    "sumImportance": 242,
    "sumPerformance": 240,
    "expectationDistribution": [
      0,
      0,
      2,
      4,
      44
    ],
    "performanceDistribution": [
      0,
      0,
      2,
      6,
      42
    ],
    "expectationValidityR": 0.73573,
    "performanceValidityR": 0.75247,
    "gap": -0.04,
    "suitabilityRate": 99.17,
    "weightFactor": 5.03,
    "weightScore": 24.16,
    "recommendation": "Pertahankan kejelasan penyampaian prosedur layanan melalui pelatihan komunikasi efektif dan evaluasi berkala."
  },
  {
    "id": "13",
    "no": 13,
    "dimension": "Assurance",
    "statement": "Pegawai memiliki pengetahuan dan kemampuan teknis yang baik.",
    "quadrant": "A",
    "quadrantLabel": "Prioritas Utama (Concentrate These)",
    "importance": 4.88,
    "performance": 4.7,
    "sumImportance": 244,
    "sumPerformance": 235,
    "expectationDistribution": [
      0,
      0,
      1,
      4,
      45
    ],
    "performanceDistribution": [
      1,
      0,
      1,
      9,
      39
    ],
    "expectationValidityR": 0.67777,
    "performanceValidityR": 0.8973,
    "gap": -0.18,
    "suitabilityRate": 96.31,
    "weightFactor": 5.08,
    "weightScore": 23.86,
    "recommendation": "Prioritas tertinggi (Gap terbesar -0,18): selenggarakan pelatihan kompetensi teknis operasional, penguasaan teknologi layanan, dan pembekalan SOP penanganan masalah."
  },
  {
    "id": "14",
    "no": 14,
    "dimension": "Assurance",
    "statement": "Saya merasa aman saat bertransaksi di kantor pos ini.",
    "quadrant": "B",
    "quadrantLabel": "Pertahankan Prestasi (Keep Up The Good Work)",
    "importance": 4.84,
    "performance": 4.74,
    "sumImportance": 242,
    "sumPerformance": 237,
    "expectationDistribution": [
      0,
      0,
      1,
      6,
      43
    ],
    "performanceDistribution": [
      0,
      0,
      2,
      9,
      39
    ],
    "expectationValidityR": 0.84565,
    "performanceValidityR": 0.90091,
    "gap": -0.1,
    "suitabilityRate": 97.93,
    "weightFactor": 5.03,
    "weightScore": 23.86,
    "recommendation": "Pertahankan jaminan keamanan transaksi keuangan/kurir, keamanan area parkir, dan kerahasiaan data pelanggan."
  },
  {
    "id": "15",
    "no": 15,
    "dimension": "Assurance",
    "statement": "Pegawai melayani dengan sopan dan penuh rasa hormat.",
    "quadrant": "B",
    "quadrantLabel": "Pertahankan Prestasi (Keep Up The Good Work)",
    "importance": 4.82,
    "performance": 4.78,
    "sumImportance": 241,
    "sumPerformance": 239,
    "expectationDistribution": [
      0,
      0,
      2,
      5,
      43
    ],
    "performanceDistribution": [
      0,
      0,
      2,
      7,
      41
    ],
    "expectationValidityR": 0.79352,
    "performanceValidityR": 0.85774,
    "gap": -0.04,
    "suitabilityRate": 99.17,
    "weightFactor": 5.01,
    "weightScore": 23.96,
    "recommendation": "Pertahankan sikap sopan santun dan keramahan pegawai dalam melayani setiap pelanggan melalui evaluasi berkala."
  },
  {
    "id": "16",
    "no": 16,
    "dimension": "Assurance",
    "statement": "Pegawai dapat dipercaya dalam menyelesaikan permasalahan.",
    "quadrant": "A",
    "quadrantLabel": "Prioritas Utama (Concentrate These)",
    "importance": 4.84,
    "performance": 4.7,
    "sumImportance": 242,
    "sumPerformance": 235,
    "expectationDistribution": [
      0,
      0,
      1,
      6,
      43
    ],
    "performanceDistribution": [
      0,
      0,
      2,
      11,
      37
    ],
    "expectationValidityR": 0.84565,
    "performanceValidityR": 0.89153,
    "gap": -0.14,
    "suitabilityRate": 97.11,
    "weightFactor": 5.03,
    "weightScore": 23.66,
    "recommendation": "Tingkatkan reliabilitas penyelesaian komplain (informasi kiriman & berita acara) dengan monitoring SLA target penyelesaian."
  },
  {
    "id": "17",
    "no": 17,
    "dimension": "Empathy",
    "statement": "Pegawai memberikan perhatian kepada kebutuhan pribadi pelanggan.",
    "quadrant": "C",
    "quadrantLabel": "Prioritas Rendah (Low Priority)",
    "importance": 4.72,
    "performance": 4.64,
    "sumImportance": 236,
    "sumPerformance": 232,
    "expectationDistribution": [
      0,
      0,
      3,
      8,
      39
    ],
    "performanceDistribution": [
      0,
      0,
      3,
      12,
      35
    ],
    "expectationValidityR": 0.56681,
    "performanceValidityR": 0.59196,
    "gap": -0.08,
    "suitabilityRate": 98.31,
    "weightFactor": 4.91,
    "weightScore": 22.78,
    "recommendation": "Pantau kebutuhan layanan personal pelanggan KPRK Sintang untuk mengantisipasi perubahan preferensi di masa mendatang."
  },
  {
    "id": "18",
    "no": 18,
    "dimension": "Empathy",
    "statement": "Pegawai menunjukkan kepedulian dan empati dalam melayani pelanggan.",
    "quadrant": "D",
    "quadrantLabel": "Berlebihan (Possible Overkill)",
    "importance": 4.8,
    "performance": 4.76,
    "sumImportance": 240,
    "sumPerformance": 238,
    "expectationDistribution": [
      0,
      0,
      1,
      8,
      41
    ],
    "performanceDistribution": [
      0,
      0,
      1,
      10,
      39
    ],
    "expectationValidityR": 0.77767,
    "performanceValidityR": 0.75363,
    "gap": -0.04,
    "suitabilityRate": 99.17,
    "weightFactor": 4.99,
    "weightScore": 23.77,
    "recommendation": "Evaluasi efisiensi pengalokasian sumber daya agar fokus pelayanan lebih terarah ke atribut prioritas Kuadran A tanpa mengurangi kualitas interaksi."
  },
  {
    "id": "19",
    "no": 19,
    "dimension": "Empathy",
    "statement": "Jam operasional kantor pos sesuai dengan kebutuhan pelanggan.",
    "quadrant": "C",
    "quadrantLabel": "Prioritas Rendah (Low Priority)",
    "importance": 4.66,
    "performance": 4.6,
    "sumImportance": 233,
    "sumPerformance": 230,
    "expectationDistribution": [
      0,
      1,
      2,
      10,
      37
    ],
    "performanceDistribution": [
      0,
      1,
      5,
      7,
      37
    ],
    "expectationValidityR": 0.59606,
    "performanceValidityR": 0.62982,
    "gap": -0.06,
    "suitabilityRate": 98.71,
    "weightFactor": 4.85,
    "weightScore": 22.3,
    "recommendation": "Pantau kesesuaian jam layanan operasional KPRK Sintang terhadap dinamika aktivitas pengirim lokal."
  },
  {
    "id": "20",
    "no": 20,
    "dimension": "Empathy",
    "statement": "Pegawai bersedia mendengarkan keluhan atau masukan pelanggan.",
    "quadrant": "B",
    "quadrantLabel": "Pertahankan Prestasi (Keep Up The Good Work)",
    "importance": 4.84,
    "performance": 4.8,
    "sumImportance": 242,
    "sumPerformance": 240,
    "expectationDistribution": [
      0,
      0,
      0,
      8,
      42
    ],
    "performanceDistribution": [
      0,
      0,
      1,
      8,
      41
    ],
    "expectationValidityR": 0.56306,
    "performanceValidityR": 0.73121,
    "gap": -0.04,
    "suitabilityRate": 99.17,
    "weightFactor": 5.03,
    "weightScore": 24.16,
    "recommendation": "Pertahankan keterbukaan pegawai dalam mendengarkan kritik, saran, dan masukan konstruktif dari pelanggan."
  }
];

export const RESPONDENT_PROFILE: RespondentGroup[] = [
  {
    "category": "Frekuensi Penggunaan Jasa/Produk",
    "items": [
      {
        "label": "1–2 kali",
        "count": 27,
        "percent": 54
      },
      {
        "label": ">5 kali",
        "count": 20,
        "percent": 40
      },
      {
        "label": "3–5 kali",
        "count": 3,
        "percent": 6
      }
    ]
  },
  {
    "category": "Jenis Kelamin",
    "items": [
      {
        "label": "Perempuan",
        "count": 28,
        "percent": 56
      },
      {
        "label": "Laki-laki",
        "count": 22,
        "percent": 44
      }
    ]
  },
  {
    "category": "Usia Responden",
    "items": [
      {
        "label": "18–25 tahun",
        "count": 37,
        "percent": 74
      },
      {
        "label": "26–33 tahun",
        "count": 7,
        "percent": 14
      },
      {
        "label": ">33 tahun",
        "count": 6,
        "percent": 12
      }
    ]
  },
  {
    "category": "Pendidikan Terakhir",
    "items": [
      {
        "label": "SMA/SMK",
        "count": 29,
        "percent": 58
      },
      {
        "label": "D4/S1",
        "count": 18,
        "percent": 36
      },
      {
        "label": "Lainnya (D3: 2, SMP: 1)",
        "count": 3,
        "percent": 6
      }
    ]
  },
  {
    "category": "Pekerjaan",
    "items": [
      {
        "label": "Swasta/Karyawan",
        "count": 18,
        "percent": 36
      },
      {
        "label": "Pelajar/Mahasiswa",
        "count": 14,
        "percent": 28
      },
      {
        "label": "Lainnya",
        "count": 8,
        "percent": 16
      },
      {
        "label": "Wirausaha/Pengusaha",
        "count": 7,
        "percent": 14
      },
      {
        "label": "PNS/PPPK & BUMN",
        "count": 3,
        "percent": 6
      }
    ]
  }
];

export const THESIS_METHODOLOGY = {
  "sampling": "50 pelanggan perorangan dipilih dengan purposive sampling; perhitungan Bernoulli pada sumber menetapkan kebutuhan minimum sekitar 43 responden.",
  "practicum": "Kerja Praktik II selama 91 hari: 38 hari di KCP Lanjak 78766 dan 53 hari di KPRK Sintang 78600.",
  "validityReliability": "Seluruh 20 item dinyatakan valid (r-hitung > 0,279). Cronbach’s Alpha: 0,9574 untuk kinerja dan 0,9288 untuk harapan.",
  "meanPerformance": 4.732,
  "meanExpectation": 4.807,
  "meanGap": -0.075,
  "overallSuitability": 98.44
};

export const COMPETENCY_PILLARS: CompetencyPillar[] = [
  {
    "id": "scm",
    "number": "01",
    "name": "Supply Chain & Procurement",
    "description": "Perancangan rantai pasok terintegrasi dari hulu ke hilir, audit vendor, peramalan permintaan, dan strategi tender logistik.",
    "industryApplication": "Penyelarasan supply–demand, pengendalian bullwhip effect, dan perancangan kontrak pengadaan B2B."
  },
  {
    "id": "warehouse",
    "number": "02",
    "name": "Warehouse & Inventory Engineering",
    "description": "Tata letak gudang modern, sistem slotting, kalkulasi EOQ dan ROP, klasifikasi ABC, serta material handling.",
    "industryApplication": "Optimasi kapasitas gudang kargo, perancangan picking wave, dan pengendalian safety stock."
  },
  {
    "id": "freight",
    "number": "03",
    "name": "Multimodal Transport & Freight",
    "description": "Transportasi darat, laut, udara, dan kereta api; penentuan tarif freight forwarding; serta konsolidasi LCL/FCL.",
    "industryApplication": "Perencanaan rute distribusi, negosiasi tarif kargo, dan mitigasi risiko asuransi pengiriman."
  },
  {
    "id": "customs",
    "number": "04",
    "name": "Customs & Ekspor–Impor",
    "description": "Kepabeanan, klasifikasi HS Code, bea masuk, dokumen PEB/PIB, dan Incoterms 2020.",
    "industryApplication": "Custom clearance pelabuhan/bandara, kepatuhan kawasan berikat, dan dokumen L/C."
  },
  {
    "id": "specialized",
    "number": "05",
    "name": "Dangerous Goods & Halal Logistics",
    "description": "Penanganan kargo berisiko dengan rujukan IATA DGR/IMDG Code serta prinsip Sistem Jaminan Produk Halal.",
    "industryApplication": "Kepatuhan rantai pasok produk halal dan penanganan dokumen keselamatan barang."
  },
  {
    "id": "erp",
    "number": "06",
    "name": "Enterprise Systems & SAP ERP",
    "description": "SAP Materials Management (MM) dan Sales & Distribution (SD), WMS barcode, serta analitika rantai pasok.",
    "industryApplication": "Pencatatan transaksi, pelacakan pengiriman, dan automasi proses fulfillment."
  }
];
