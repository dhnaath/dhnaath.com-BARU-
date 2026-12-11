export type CourseGrade = 'A' | 'AB' | 'B' | 'BC' | 'C' | 'D' | 'E';

export type CourseCategory =
  | 'SCM & Sistem Informasi'
  | 'Pergudangan & Persediaan'
  | 'Transportasi & Freight'
  | 'Kepabeanan & Ekspor Impor'
  | 'Teknologi & ERP'
  | 'Magang & Tugas Akhir'
  | 'Manajemen & Kualitas'
  | 'Dasar & Penunjang';

export type VocationalTag =
  | 'Praktikum & Laboratorium'
  | 'Kuantitatif & Analitika'
  | 'Sistem & TI'
  | 'Operasional Lapangan'
  | 'Magang & Riset Industri';

export interface CourseRecord {
  no: number;
  nameId: string;
  nameEn: string;
  semester: number;
  credits: number;
  grade: CourseGrade;
  gradePoint: number;
  category: CourseCategory;
  description: string;
  vocationalTag: VocationalTag;
  highlight?: boolean;
}

export const COURSE_RECORDS: CourseRecord[] = [
  {
    "no": 1,
    "nameId": "PENGANTAR LOGISTIK",
    "nameEn": "Introduction to Logistics",
    "semester": 1,
    "credits": 2,
    "grade": "C",
    "gradePoint": 2.0,
    "category": "SCM & Sistem Informasi",
    "description": "Prinsip dasar aliran barang, arus informasi, dan pergerakan material dalam ekosistem logistik modern.",
    "vocationalTag": "Operasional Lapangan"
  },
  {
    "no": 2,
    "nameId": "PENGANTAR MANAJEMEN",
    "nameEn": "Introduction to Management",
    "semester": 1,
    "credits": 2,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "Manajemen & Kualitas",
    "description": "Fungsi POAC (Planning, Organizing, Actuating, Controlling) dalam organisasi bisnis dan logistik.",
    "vocationalTag": "Operasional Lapangan",
    "highlight": true
  },
  {
    "no": 3,
    "nameId": "LITERASI TEKNOLOGI 1 + PRAKTIKUM",
    "nameEn": "Technology Literation 1 + Practice",
    "semester": 1,
    "credits": 2,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "Teknologi & ERP",
    "description": "Penguasaan perangkat komputasi, analitika spreadsheet tingkat lanjut, dan automasi digital kantor.",
    "vocationalTag": "Sistem & TI",
    "highlight": true
  },
  {
    "no": 4,
    "nameId": "MATEMATIKA BISNIS + PRAKTIKUM",
    "nameEn": "Business Mathematics + Practice",
    "semester": 1,
    "credits": 2,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "Dasar & Penunjang",
    "description": "Matematika keuangan, fungsi linear, diferensiasi dan kalkulasi optimasi biaya operasional.",
    "vocationalTag": "Kuantitatif & Analitika"
  },
  {
    "no": 5,
    "nameId": "PENGANTAR EKONOMI",
    "nameEn": "Introduction to Economics",
    "semester": 1,
    "credits": 2,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "Dasar & Penunjang",
    "description": "Teori mikroekonomi supply-demand, elastisitas harga, dan indikator makroekonomi perdagangan.",
    "vocationalTag": "Kuantitatif & Analitika",
    "highlight": true
  },
  {
    "no": 6,
    "nameId": "PENDIDIKAN AGAMA",
    "nameEn": "Religion Education",
    "semester": 1,
    "credits": 2,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "Dasar & Penunjang",
    "description": "Landasan spiritualitas dan etika moral dalam kehidupan bermasyarakat dan dunia profesional.",
    "vocationalTag": "Operasional Lapangan"
  },
  {
    "no": 7,
    "nameId": "PENDIDIKAN PANCASILA",
    "nameEn": "Pancasila Education",
    "semester": 1,
    "credits": 2,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "Dasar & Penunjang",
    "description": "Falsafah kebangsaan, integritas kepemimpinan, dan kesadaran hukum bernegara.",
    "vocationalTag": "Operasional Lapangan"
  },
  {
    "no": 8,
    "nameId": "BAHASA INDONESIA",
    "nameEn": "Indonesian Language",
    "semester": 1,
    "credits": 2,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "Dasar & Penunjang",
    "description": "Tata tulis karya ilmiah, penyusunan laporan teknis, dan komunikasi profesional resmi.",
    "vocationalTag": "Praktikum & Laboratorium"
  },
  {
    "no": 9,
    "nameId": "BAHASA INGGRIS 1 + PRAKTIKUM",
    "nameEn": "English 1",
    "semester": 1,
    "credits": 2,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "Dasar & Penunjang",
    "description": "English for Business Communication, korespondensi email logistik, dan pemahaman teks industri.",
    "vocationalTag": "Praktikum & Laboratorium"
  },
  {
    "no": 10,
    "nameId": "MANAJEMEN PEMBELIAN + PRAKTIKUM",
    "nameEn": "Purchasing Management + Practice",
    "semester": 1,
    "credits": 2,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "SCM & Sistem Informasi",
    "description": "Strategi procurement, seleksi dan audit vendor, Purchase Order (PO), tender, dan negosiasi rantai pasok.",
    "vocationalTag": "Praktikum & Laboratorium",
    "highlight": true
  },
  {
    "no": 11,
    "nameId": "PENGANTAR SCM",
    "nameEn": "Introduction to SCM",
    "semester": 2,
    "credits": 2,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "SCM & Sistem Informasi",
    "description": "Kerangka kerja Supply Chain Management terintegrasi dari hulu (upstream) hingga hilir (downstream).",
    "vocationalTag": "Operasional Lapangan",
    "highlight": true
  },
  {
    "no": 12,
    "nameId": "MANAJEMEN SDM",
    "nameEn": "Human Resource Management",
    "semester": 2,
    "credits": 2,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "Manajemen & Kualitas",
    "description": "Rekrutmen, pengembangan kompetensi staf gudang & kurir, KPI kinerja, dan keselamatan kerja (K3).",
    "vocationalTag": "Operasional Lapangan"
  },
  {
    "no": 13,
    "nameId": "LITERASI TEKNOLOGI 2 + PRAKTIKUM",
    "nameEn": "Technology Literation 2 + Practice",
    "semester": 2,
    "credits": 2,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "Teknologi & ERP",
    "description": "Database management, sistem informasi terdistribusi, dan automasi pemrosesan pesanan.",
    "vocationalTag": "Sistem & TI",
    "highlight": true
  },
  {
    "no": 14,
    "nameId": "STATISTIKA BISNIS + PRAKTIKUM",
    "nameEn": "Business Statistics + Practice",
    "semester": 2,
    "credits": 2,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "Dasar & Penunjang",
    "description": "Uji hipotesis, regresi korelasi, peramalan demand (forecasting), dan analisis varians.",
    "vocationalTag": "Kuantitatif & Analitika"
  },
  {
    "no": 15,
    "nameId": "PROYEK 1",
    "nameEn": "Project 1",
    "semester": 2,
    "credits": 2,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "Magang & Tugas Akhir",
    "description": "Proyek terapan pemecahan masalah operasional logistik tahap awal berstandar vokasi.",
    "vocationalTag": "Praktikum & Laboratorium",
    "highlight": true
  },
  {
    "no": 16,
    "nameId": "PENGANTAR AKUNTANSI & PERPAJAKAN + PRAKTIKUM",
    "nameEn": "Introduction to Accounting and Taxation + Practice",
    "semester": 2,
    "credits": 2,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "Manajemen & Kualitas",
    "description": "Jurnal keuangan, neraca saldo, PPh, PPN pada jasa logistik dan pelaporan fiskal perusahaan.",
    "vocationalTag": "Kuantitatif & Analitika",
    "highlight": true
  },
  {
    "no": 17,
    "nameId": "PKN",
    "nameEn": "Citizenship Education",
    "semester": 2,
    "credits": 2,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "Dasar & Penunjang",
    "description": "Wawasan nusantara, ketahanan nasional di sektor infrastruktur dan konektivitas logistik.",
    "vocationalTag": "Operasional Lapangan"
  },
  {
    "no": 18,
    "nameId": "BAHASA INGGRIS 2 + PRAKTIKUM",
    "nameEn": "English 2 + Practice",
    "semester": 2,
    "credits": 2,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "Dasar & Penunjang",
    "description": "Komunikasi teknis perkapalan, freight terms, dan presentasi bisnis dalam bahasa Inggris.",
    "vocationalTag": "Praktikum & Laboratorium"
  },
  {
    "no": 19,
    "nameId": "MANAJEMEN PERSEDIAAN + PRAKTIKUM",
    "nameEn": "Inventory Management + Practice",
    "semester": 2,
    "credits": 3,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "Pergudangan & Persediaan",
    "description": "Kalkulasi EOQ (Economic Order Quantity), Reorder Point (ROP), Safety Stock, klasifikasi ABC, dan pencegahan stockout.",
    "vocationalTag": "Kuantitatif & Analitika",
    "highlight": true
  },
  {
    "no": 20,
    "nameId": "MANAJEMEN DISTRIBUSI + PRAKTIKUM",
    "nameEn": "Distribution Management + Practice",
    "semester": 3,
    "credits": 3,
    "grade": "AB",
    "gradePoint": 3.5,
    "category": "Pergudangan & Persediaan",
    "description": "Rancang rute distribusi, Vehicle Routing Problem (VRP), Cross-docking, dan jaringan fulfillment.",
    "vocationalTag": "Operasional Lapangan",
    "highlight": true
  },
  {
    "no": 21,
    "nameId": "SISTEM DAN MANAJEMEN TRANSPORTASI + PRAKTIKUM",
    "nameEn": "Transportation System and Management + Practice",
    "semester": 3,
    "credits": 3,
    "grade": "C",
    "gradePoint": 2.0,
    "category": "Transportasi & Freight",
    "description": "Manajemen armada multimoda (darat, laut, udara, kereta api), utilitas armada, dan optimasi load factor.",
    "vocationalTag": "Operasional Lapangan"
  },
  {
    "no": 22,
    "nameId": "RISET OPERASI + PRAKTIKUM",
    "nameEn": "Operations Research + Practice",
    "semester": 3,
    "credits": 3,
    "grade": "C",
    "gradePoint": 2.0,
    "category": "SCM & Sistem Informasi",
    "description": "Linear programming, metode simpleks, model transportasi (North-West, Vogel), dan antrian queuing system.",
    "vocationalTag": "Kuantitatif & Analitika"
  },
  {
    "no": 23,
    "nameId": "SIM LOGISTIK + PRAKTIKUM",
    "nameEn": "Logistics Information System + Practice",
    "semester": 3,
    "credits": 2,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "SCM & Sistem Informasi",
    "description": "Sistem WMS, TMS, barcode/RFID tracking, Electronic Data Interchange (EDI), dan integrasi API tracking.",
    "vocationalTag": "Sistem & TI"
  },
  {
    "no": 24,
    "nameId": "PENGENDALIAN KUALITAS + PRAKTIKUM",
    "nameEn": "Quality Control + Practice",
    "semester": 3,
    "credits": 3,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "Manajemen & Kualitas",
    "description": "Statistical Process Control (SPC), 7 Tools of Quality, Kaizen, Six Sigma, dan audit kualitas layanan.",
    "vocationalTag": "Kuantitatif & Analitika"
  },
  {
    "no": 25,
    "nameId": "PROYEK 2",
    "nameEn": "Project 2",
    "semester": 3,
    "credits": 2,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "Magang & Tugas Akhir",
    "description": "Penerapan metodologi terintegrasi dalam mendiagnosis efisiensi pergudangan dan penanganan kargo.",
    "vocationalTag": "Praktikum & Laboratorium",
    "highlight": true
  },
  {
    "no": 26,
    "nameId": "BAHASA INGGRIS 3",
    "nameEn": "English 3",
    "semester": 3,
    "credits": 2,
    "grade": "C",
    "gradePoint": 2.0,
    "category": "Dasar & Penunjang",
    "description": "Latihan negosiasi kontrak logistik internasional dan dokumen pengapalan (Bill of Lading, Airway Bill).",
    "vocationalTag": "Praktikum & Laboratorium"
  },
  {
    "no": 27,
    "nameId": "MANAJEMEN FREIGHT + PRAKTIKUM",
    "nameEn": "Freight Management + Practice",
    "semester": 3,
    "credits": 3,
    "grade": "C",
    "gradePoint": 2.0,
    "category": "Transportasi & Freight",
    "description": "Perhitungan tarif freight forwarding laut/udara, konsolidasi muatan (LCL/FCL), dan rute multimodal.",
    "vocationalTag": "Operasional Lapangan"
  },
  {
    "no": 28,
    "nameId": "MANAJEMEN PERGUDANGAN + PRAKTIKUM",
    "nameEn": "Warehousing Management + Practice",
    "semester": 4,
    "credits": 3,
    "grade": "AB",
    "gradePoint": 3.5,
    "category": "Pergudangan & Persediaan",
    "description": "Tata letak layout gudang (racking, palleting, aisle), receiving, putaway, order picking (wave/batch), dan dispatching.",
    "vocationalTag": "Praktikum & Laboratorium",
    "highlight": true
  },
  {
    "no": 29,
    "nameId": "BARANG-BARANG BERBAHAYA + PRAKTIKUM",
    "nameEn": "Dangerous Goods + Practice",
    "semester": 4,
    "credits": 3,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "Kepabeanan & Ekspor Impor",
    "description": "Regulasi IATA DGR, IMDG Code, klasifikasi kelas 1-9 Dangerous Goods, penanganan MSDS, dan sertifikasi keselamatan.",
    "vocationalTag": "Operasional Lapangan",
    "highlight": true
  },
  {
    "no": 30,
    "nameId": "EKSPOR IMPOR + PRAKTIKUM",
    "nameEn": "Export - Import + Practice",
    "semester": 4,
    "credits": 3,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "Kepabeanan & Ekspor Impor",
    "description": "Incoterms 2020 (FOB, CIF, EXW, DDP), Letter of Credit (L/C), dokumen pabean PEB/PIB, dan karantina.",
    "vocationalTag": "Operasional Lapangan",
    "highlight": true
  },
  {
    "no": 31,
    "nameId": "GLOBAL & MARKETING LOGISTICS",
    "nameEn": "Global & Marketing Logistics",
    "semester": 4,
    "credits": 2,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "Manajemen & Kualitas",
    "description": "Strategi pemasaran layanan logistik 3PL/4PL, penentuan tarif kompetitif, dan ekspansi pasar regional.",
    "vocationalTag": "Operasional Lapangan",
    "highlight": true
  },
  {
    "no": 32,
    "nameId": "KEMASAN PELINDUNG & PENANGANAN MATERIAL + PRAKTIKUM",
    "nameEn": "Protective Covering and Material Handling + Practice",
    "semester": 4,
    "credits": 2,
    "grade": "BC",
    "gradePoint": 2.5,
    "category": "Pergudangan & Persediaan",
    "description": "Desain packaging pelindung, standardisasi pallet kayu/plastik, pengoperasian forklift, AGV, dan ergonomi material.",
    "vocationalTag": "Praktikum & Laboratorium"
  },
  {
    "no": 33,
    "nameId": "BAHASA INGGRIS 4 + PRAKTIKUM",
    "nameEn": "English 4 + Practice",
    "semester": 4,
    "credits": 2,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "Dasar & Penunjang",
    "description": "Penyusunan abstract ilmiah skripsi dan presentasi hasil penelitian internasional dalam bahasa Inggris.",
    "vocationalTag": "Praktikum & Laboratorium"
  },
  {
    "no": 34,
    "nameId": "ANALISIS KEPUTUSAN + PRAKTIKUM",
    "nameEn": "Decision Analysis + Practice",
    "semester": 4,
    "credits": 3,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "Manajemen & Kualitas",
    "description": "Multi-Criteria Decision Making (AHP, TOPSIS), pohon keputusan (decision trees), dan analisis skenario risiko.",
    "vocationalTag": "Kuantitatif & Analitika"
  },
  {
    "no": 35,
    "nameId": "ETIKA PROFESI",
    "nameEn": "Professional Ethics",
    "semester": 4,
    "credits": 2,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "Manajemen & Kualitas",
    "description": "Standar etika praktisi supply chain, kepatuhan anti-fraud, kerahasiaan data kargo, dan tata kelola GCG.",
    "vocationalTag": "Operasional Lapangan"
  },
  {
    "no": 36,
    "nameId": "KEPABEANAN + PRAKTIKUM",
    "nameEn": "Customs + Practice",
    "semester": 5,
    "credits": 2,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "Kepabeanan & Ekspor Impor",
    "description": "Klasifikasi tarif Harmonized System (HS Code), Bea Masuk, Kawasan Berikat, jalur hijau/merah pabean Indonesia.",
    "vocationalTag": "Operasional Lapangan",
    "highlight": true
  },
  {
    "no": 37,
    "nameId": "PROYEK 3",
    "nameEn": "Project 3",
    "semester": 5,
    "credits": 2,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "Magang & Tugas Akhir",
    "description": "Capstone project integratif perancangan model logistik dan studi kelayakan sistem rantai pasok.",
    "vocationalTag": "Praktikum & Laboratorium",
    "highlight": true
  },
  {
    "no": 38,
    "nameId": "AKUNTANSI BIAYA LOGISTIK + PRAKTIKUM",
    "nameEn": "Logistic Cost Accounting + Practice",
    "semester": 5,
    "credits": 2,
    "grade": "AB",
    "gradePoint": 3.5,
    "category": "Manajemen & Kualitas",
    "description": "Activity-Based Costing (ABC) dalam pergudangan, perhitungan Total Cost of Ownership (TCO), dan biaya freight per unit.",
    "vocationalTag": "Kuantitatif & Analitika",
    "highlight": true
  },
  {
    "no": 39,
    "nameId": "ASURANSI + PRAKTIKUM",
    "nameEn": "Insurance + Practice",
    "semester": 5,
    "credits": 2,
    "grade": "BC",
    "gradePoint": 2.5,
    "category": "Transportasi & Freight",
    "description": "Marine Cargo Insurance, Institute Cargo Clauses (ICC A, B, C), prosedur klaim kerusakan barang, dan mitigasi risiko.",
    "vocationalTag": "Operasional Lapangan"
  },
  {
    "no": 40,
    "nameId": "PROSES BISNIS LOGISTIK",
    "nameEn": "Logistics Business Process",
    "semester": 5,
    "credits": 2,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "SCM & Sistem Informasi",
    "description": "Pemetaan proses bisnis (BPMN), value stream mapping logistik, standard operating procedure (SOP), dan efisiensi alur.",
    "vocationalTag": "Sistem & TI"
  },
  {
    "no": 41,
    "nameId": "E-COMMERCE + PRAKTIKUM",
    "nameEn": "E-Commerce + Practice",
    "semester": 5,
    "credits": 2,
    "grade": "AB",
    "gradePoint": 3.5,
    "category": "Teknologi & ERP",
    "description": "Arsitektur e-fulfillment, omnichannel logistics, cash on delivery (COD), drop-shipping, dan last-mile delivery SLA.",
    "vocationalTag": "Sistem & TI",
    "highlight": true
  },
  {
    "no": 42,
    "nameId": "APLIKASI DASAR SAP (ERP) + PRAKTIKUM",
    "nameEn": "SAP Fundamental (ERP) + Practice",
    "semester": 5,
    "credits": 3,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "Teknologi & ERP",
    "description": "Master data SAP, modul Materials Management (MM), Sales & Distribution (SD), goods receipt, dan tracking transaksi.",
    "vocationalTag": "Sistem & TI",
    "highlight": true
  },
  {
    "no": 43,
    "nameId": "PELAYANAN PELANGGAN",
    "nameEn": "Customer Relationship Management",
    "semester": 5,
    "credits": 2,
    "grade": "BC",
    "gradePoint": 2.5,
    "category": "Manajemen & Kualitas",
    "description": "Manajemen komplain, Customer Lifetime Value (CLV), metrik kepuasan CSAT/NPS, dan retensi nasabah logistik.",
    "vocationalTag": "Operasional Lapangan"
  },
  {
    "no": 44,
    "nameId": "MANAJEMEN PROYEK + PRAKTIKUM",
    "nameEn": "Project Management + Practice",
    "semester": 5,
    "credits": 3,
    "grade": "C",
    "gradePoint": 2.0,
    "category": "Manajemen & Kualitas",
    "description": "WBS, Gantt Chart, Critical Path Method (CPM), alokasi sumber daya, dan pengawasan jadwal proyek infrastruktur.",
    "vocationalTag": "Kuantitatif & Analitika"
  },
  {
    "no": 45,
    "nameId": "KEWIRAUSAHAAN",
    "nameEn": "Entrepreneurship",
    "semester": 6,
    "credits": 2,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "Manajemen & Kualitas",
    "description": "Business Model Canvas (BMC), validasi pasar startup logistik kurir, dan rencana keuangan ventura bisnis.",
    "vocationalTag": "Operasional Lapangan",
    "highlight": true
  },
  {
    "no": 46,
    "nameId": "PEMODELAN DAN SIMULASI LOGISTIK & RANTAI PASOK + PRAKTIKUM",
    "nameEn": "Logistics & Supply Chain System Simulation + Practice",
    "semester": 6,
    "credits": 3,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "SCM & Sistem Informasi",
    "description": "Simulasi kejadian diskrit (Arena/FlexSim), bottle-neck analysis, simulasi antrian truk logistik, dan optimasi kapasitas.",
    "vocationalTag": "Kuantitatif & Analitika",
    "highlight": true
  },
  {
    "no": 47,
    "nameId": "KAPITA SELEKTA",
    "nameEn": "Capita Selecta",
    "semester": 6,
    "credits": 2,
    "grade": "AB",
    "gradePoint": 3.5,
    "category": "SCM & Sistem Informasi",
    "description": "Tren kontemporer smart logistics, otomasi AGV, cold-chain monitoring IoT, dan regulasi terkini industri pos.",
    "vocationalTag": "Sistem & TI"
  },
  {
    "no": 48,
    "nameId": "METODE PENELITIAN",
    "nameEn": "Research Methods",
    "semester": 6,
    "credits": 2,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "Magang & Tugas Akhir",
    "description": "Metodologi penelitian kuantitatif, teknik sampling, validitas reliabilitas kuesioner, dan kerangka analisis skripsi.",
    "vocationalTag": "Kuantitatif & Analitika",
    "highlight": true
  },
  {
    "no": 49,
    "nameId": "HUKUM KONTRAK DAN AGEN",
    "nameEn": "Contract and Agency Law",
    "semester": 6,
    "credits": 2,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "Manajemen & Kualitas",
    "description": "Hukum perikatan, klausul ganti rugi pengiriman, tanggung jawab ekspeditur, dan regulasi pos nasional.",
    "vocationalTag": "Operasional Lapangan"
  },
  {
    "no": 50,
    "nameId": "LOGISTIK HALAL",
    "nameEn": "Halal Logistics",
    "semester": 6,
    "credits": 2,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "Kepabeanan & Ekspor Impor",
    "description": "Standar Jaminan Produk Halal (SJPH), sertifikasi Halal Logistics (pergudangan, armada, kemasan khusus, pemisahan kontaminasi).",
    "vocationalTag": "Operasional Lapangan",
    "highlight": true
  },
  {
    "no": 51,
    "nameId": "KERJA PRAKTIK 1",
    "nameEn": "Internship Program 1",
    "semester": 7,
    "credits": 12,
    "grade": "B",
    "gradePoint": 3.0,
    "category": "Magang & Tugas Akhir",
    "description": "Magang kerja industri logistik semester penuh (12 SKS) untuk menyelami operasional logistik riil di lapangan.",
    "vocationalTag": "Magang & Riset Industri",
    "highlight": true
  },
  {
    "no": 52,
    "nameId": "LAPORAN AKHIR",
    "nameEn": "Final Report",
    "semester": 7,
    "credits": 6,
    "grade": "A",
    "gradePoint": 4.0,
    "category": "Magang & Tugas Akhir",
    "description": "Penyusunan laporan komprehensif implementasi solusi teknis berbasis hasil magang industri.",
    "vocationalTag": "Magang & Riset Industri",
    "highlight": true
  },
  {
    "no": 53,
    "nameId": "KERJA PRAKTIK 2",
    "nameEn": "Internship Program 2",
    "semester": 8,
    "credits": 12,
    "grade": "AB",
    "gradePoint": 3.5,
    "category": "Magang & Tugas Akhir",
    "description": "Magang lanjutan (12 SKS) fokus pada level analitis, optimasi sistem rantai pasok dan operasional perusahaan mitra.",
    "vocationalTag": "Magang & Riset Industri",
    "highlight": true
  },
  {
    "no": 54,
    "nameId": "SKRIPSI",
    "nameEn": "Thesis",
    "semester": 8,
    "credits": 6,
    "grade": "AB",
    "gradePoint": 3.5,
    "category": "Magang & Tugas Akhir",
    "description": "Tugas Akhir Sarjana Terapan: \"Analisis Kualitas Pelayanan PT. Pos Indonesia (Persero) Cabang KPRK Sintang 78600 dengan Integrasi ServQual, IPA, dan CSI\".",
    "vocationalTag": "Magang & Riset Industri",
    "highlight": true
  }
];
