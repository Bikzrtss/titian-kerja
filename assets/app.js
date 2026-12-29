/* TITIAN KERJA — Interactive 3D & Scenario-Based RKAS Decision Simulator */
(() => {
  "use strict";

  const url = new URL(location.href);
  const params = url.searchParams;
  let lang = params.get("lang") === "en" ? "en" : "id";
  let isLight = params.get("theme") === "light";
  const isCinema916 = params.get("cinema") === "1";

  if (isCinema916) {
    document.documentElement.classList.add("cinema-916");
  }

  /* ==========================================================================
     1. COMPLETE BILINGUAL DICTIONARY (ZERO // AND ZERO DECORATIVE DOTS)
     ========================================================================== */
  const I18N = {
    id: {
      title: "TITIAN KERJA — Simulator Anggaran SMK & Identifikasi Parsial",
      nav_alat: "Instrumen 3D",
      nav_rincian: "Komponen",
      nav_alur: "Alur Kerja",
      nav_demo: "Uji Skenario",
      nav_pasar: "Bukti & Pasar",
      nav_biaya: "Biaya RKAS",
      btn_tour: "Tur Panduan",
      theme_to_light: "Tema Terang",
      theme_to_dark: "Tema Gelap",
      hero_kicker: "Rote Ndao — Tata Kelola Vokasi 3T",
      hero_title: "Empat lulusan lagi bekerja, perluas anggaran?",
      hero_desc: "Delapan alumni per angkatan belum menjawab survei, dan penghematan uji bersama Rp4 juta bisa habis menjadi ongkos perjalanan keluarga. Uji ketahanan putusan RKAS sebelum membelanjakan dana publik.",
      hero_cta1: "Urai 12 Komponen 3D",
      hero_cta2: "Langsung ke Meja Uji",
      spec_m1_k: "Parameter Uji",
      spec_m2_k: "Bukti Pembalik",
      spec_m3_k: "Penanggung Jawab",
      spec_m4_k: "Risiko Dicegah",
      dock_explode: "Urai",
      dock_rotate: "Putar",
      dock_pause: "Jeda",
      dock_xray: "Lensa X-Ray",
      dock_reset: "Ulangi",
      honesty_strip: "Instrumen 3D konseptual berbasis aturan keputusan RKAS, Permendikdasmen Nomor 8 Tahun 2026, dan statistik BPS — menggunakan dua angkatan sintetis masing-masing 40 lulusan.",
      rincian_kicker: "01 — Anatomi Sistem Keputusan",
      rincian_title: "Dua belas lapisan yang menentukan layak tidaknya belanja SMK",
      rincian_desc: "Setiap komponen pada model 3D mewakili satu simpul verifikasi nyata dari ruang praktik hingga dermaga pembeli. Klik kartu mana pun untuk menyorot komponen tersebut pada panggung 3D.",
      alur_kicker: "02 — Mengapa Pembacaan Naif Menyesatkan",
      alur_title: "Angka responden tampak naik, tetapi arah angkatan bisa berbalik",
      alur_desc: "Di antara 32 responden yang mudah dihubungi, proporsi bekerja naik dari 62,5% menjadi 75,0%. Namun ketika 8 lulusan yang merantau atau kehilangan sinyal telepon diperhitungkan, 10 dari 81 kemungkinan justru menghasilkan penurunan.",
      alur_desc2: "Geser tirai pembanding untuk melihat perbedaan antara keputusan berbasis responden semata dan aturan identifikasi parsial Horowitz-Manski.",
      curtain_left_tag: "Pembacaan Naif (Hanya 32 Responden)",
      curtain_left_h: "Klaim Kenaikan +12,5 Poin",
      curtain_left_num: "62,5% → 75,0%",
      curtain_left_p: "Mengabaikan 8 nonresponden per angkatan dan langsung menyetujui perluasan Rp32 juta tanpa memeriksa beban ongkos keluarga.",
      curtain_right_tag: "TITIAN KERJA (Seluruh 40 Lulusan)",
      curtain_right_h: "Rentang Jujur −10 s.d. +30 Poin",
      curtain_right_num: "Δmin = −10,0 pp",
      curtain_right_p: "Menunda perluasan hingga minimal 6 verifikasi searah melampaui uji 1 salah catat (−2,5 poin) dan memastikan ongkos siswa aman.",
      flow_side_kicker: "ALUR KEPUTUSAN HITAM-PUTIH",
      flow_rule_lbl: "Aturan Tegas:",
      demo_kicker: "03 — Meja Uji Sensitivitas & Nonrespons",
      demo_title: "Uji apakah kesimpulan bertahan terhadap nonrespons dan salah catat",
      demo_desc: "Setiap angkatan memiliki 40 lulusan: angkatan awal mencatat 20 bekerja dan 8 belum terdata; angkatan uji coba mencatat 24 bekerja dan 8 belum terdata. Geser hasil verifikasi lanjutan atau buka matriks 81 kombinasi penuh.",
      pre_base: "Data Awal (80%)",
      pre_v5: "5 Verifikasi",
      pre_v6: "6 Verifikasi (Tahan Galat)",
      pre_v8: "8 Verifikasi (>5 pp)",
      pre_rev: "Kasus Berbalik (−10 pp)",
      tab_curve: "Kurva Respons",
      tab_matrix: "Matriks 81 Kasus",
      sl_old_no: "Angkatan awal: terverifikasi tidak bekerja",
      sl_new_yes: "Uji coba: terverifikasi bekerja",
      sl_old_yes: "Angkatan awal: terverifikasi bekerja",
      sl_new_no: "Uji coba: terverifikasi tidak bekerja",
      verdict_sub: "PUTUSAN RAPAT RKAS",
      sl_hurdle: "Ambang kenaikan pra-komitmen (poin)",
      hurdle_hint: "Tetapkan sebelum membuka data. Lolos penuh mensyaratkan Δmin − 2,5 poin lebih besar dari ambang ini.",
      row_cohort0: "Rentang Angkatan Awal",
      row_cohort1: "Rentang Angkatan Uji Coba",
      row_missing: "Sisa Belum Terlacak (Awal / Uji)",
      ms_1_t: "Masukan Terverifikasi",
      ms_1_d: "N = 40 lulusan per angkatan, jumlah bekerja berbayar B, belum terlacak U, serta struktur tarif RKAS dan ongkos perjalanan siswa.",
      ms_2_t: "Keluaran Keputusan",
      ms_2_d: "Selubung keterserapan [L, H], selisih [Δmin, Δmaks], margin tahan 1 salah catat (Δmin − 2,5 pp), dan putusan RKAS bersyarat.",
      ms_3_t: "Metode Identifikasi",
      ms_3_d: "Batas nonrespons tanpa asumsi distribusi (Horowitz & Manski, 1998) dipadukan dengan enumerasi deterministik 81 kombinasi.",
      ms_4_t: "Konteks Regulasi",
      ms_4_d: "UU APBN 2026, Perpres 68/2022 Pasal 17, dan Permendikdasmen 8/2026 Pasal 25–26 serta Pasal 42 (cadangan wajib buku 10%).",
      ms_5_t: "Uji Ketahanan Galat",
      ms_5_d: "Menguji apakah satu kesalahan klasifikasi status kerja (100/40 = 2,5 poin) membalikkan keputusan rapat anggaran sekolah.",
      ms_6_t: "Batas Inferensi Kausal",
      ms_6_d: "Melacak seluruh alumni menghilangkan bias nonrespons, tetapi evaluasi dampak murni tetap memerlukan pembanding sekolah bertahap.",
      pasar_kicker: "04 — Posisi Inovasi & Uji Kompetensi Niaga",
      pasar_title: "Perbandingan instrumen perencanaan dan simulasi keputusan pasar",
      pasar_desc: "TITIAN KERJA melengkapi Rapor Pendidikan, ARKAS, dan Tracer Vokasi dengan menambahkan batas nonrespons, uji salah catat, dan audit perpindahan biaya ke keluarga.",
      trade_kicker: "Latihan Kurikulum Lintas Komoditas",
      trade_title: "Harga per kilo lebih tinggi, mengapa penerimaan bersih lebih kecil?",
      trade_desc: "Pembeli A membeli seluruh 100 kg rumput laut kering seharga Rp18.000/kg (ongkos kirim Rp150.000). Pembeli B menawar Rp19.000/kg tetapi menyortir hanya 95 kg (ongkos Rp200.000). Uji nilai jual bersih 5 kg sisa sortiran.",
      sl_resale: "Harga jual bersih sisa 5 kg per kg",
      btn_unsold: "Sisa Belum Terjual (Rp0)",
      btn_breakeven: "Titik Impas (Rp9.000/kg)",
      btn_high: "Olahan Lokal (Rp15.000/kg)",
      tr_a: "Penerimaan Bersih Pembeli A",
      tr_a_val: "Rp1.650.000",
      tr_b: "Penerimaan Bersih Pembeli B (termasuk sisa)",
      tr_win: "Keputusan Pemasok",
      ev_kicker: "Sintesis Empiris & Grafik Naskah",
      ev_title: "Bukti riset yang membatasi asumsi rapat anggaran",
      fig_tab1: "Respons & Biaya",
      fig_tab2: "TPT SMK vs SMA",
      fig_tab3: "Nasional vs NTT",
      fig_cap1: "Selubung identifikasi parsial menurut tingkat respons dan kurva perpindahan beban biaya keluarga.",
      fig_cap2: "Perbandingan TPT lulusan SMK dan SMA Februari 2023–2026 berdasarkan Berita Resmi Statistik BPS.",
      fig_cap3: "Perbedaan arah perubahan TPT Nasional dan Provinsi NTT Februari 2023–2026 dengan skala titik nol.",
      biaya_kicker: "05 — Kalkulator Impas RKAS & Beban Keluarga",
      biaya_title: "Hemat bagi sekolah, atau pindah menjadi ongkos keluarga?",
      biaya_desc: "Pagu tambahan sekolah adalah Rp28 juta untuk 40 siswa, sementara rancangan awal membutuhkan Rp32 juta. Menurunkan tarif uji kompetensi menjadi Rp250.000 melalui uji bersama memang menghemat Rp4 juta di RKAS, tetapi seluruh penghematan itu habis bila tiap keluarga menanggung ongkos perjalanan Rp100.000.",
      cs_0: "Rancangan Awal",
      cs_1: "Uji Bersama",
      cs_2: "Beban Pindah",
      cs_3: "Kunjungan Naik",
      cs_4: "Tekanan Gabungan",
      sl_fee: "Tarif uji kompetensi per siswa (40 siswa)",
      sl_fare: "Tambahan ongkos perjalanan keluarga per siswa",
      sl_visit: "Biaya pemantauan PKL per kunjungan guru (8 kunjungan)",
      cost_card_h: "Neraca Sekolah & Rumah Tangga",
      c_fixed: "Biaya tetap (magang guru, bahan, pelacakan)",
      c_fixed_val: "Rp14.000.000",
      c_school: "Total Belanja Sekolah (Pagu Rp28.000.000)",
      c_family: "Tambahan Beban Perjalanan Keluarga",
      c_maxfee: "Batas Maksimum Tarif Uji agar Cukup Pagu",
      c_net: "Selisih Gabungan terhadap Rancangan Awal",
      joint_decision_lbl: "REKOMENDASI GABUNGAN (ALUMNI + BIAYA)",
      btn_download: "Unduh Lembar Keputusan RKAS",
      road_kicker: "06 — Peta Jalan Implementasi & Tata Kelola",
      road_title: "Siklus dua belas bulan dari verifikasi mitra hingga jawaban tertulis ke siswa",
      road_desc: "Dinas Pendidikan Provinsi NTT mengoordinasikan uji lintas sekolah, sementara BKK, guru kejuruan, komite, dan perwakilan siswa memverifikasi bukti di tingkat satuan pendidikan.",
      footer_sub: "Simulator Anggaran SMK Berbasis Uji Skenario untuk Menentukan Prioritas Belanja saat Data Pekerjaan Lulusan Belum Lengkap — Subtema 4 GOLDEN QUILL 2027.",
      footer_method: "Landasan Metodologi: Horowitz & Manski (1998, Journal of Econometrics) | Alfonsi et al. (2020, Econometrica) | Franklin (2018, The Economic Journal)",
      btn_top: "Kembali ke Atas",
      tour_prev: "Kembali",
      tour_next: "Lanjut",
      tour_exit: "Keluar"
    },
    en: {
      title: "TITIAN KERJA — Vocational Budget & Partial-Identification Simulator",
      nav_alat: "3D Instrument",
      nav_rincian: "Components",
      nav_alur: "System Flow",
      nav_demo: "Scenario Lab",
      nav_pasar: "Evidence & Trade",
      nav_biaya: "Budget & Costs",
      btn_tour: "Guided Tour",
      theme_to_light: "Light Theme",
      theme_to_dark: "Dark Theme",
      hero_kicker: "Rote Ndao — Remote Vocational Governance",
      hero_title: "Four more graduates working, expand the budget?",
      hero_desc: "Eight graduates per cohort have not replied, and a Rp4 million joint-testing saving disappears when each family pays Rp100,000 in extra travel. Stress-test school spending before committing public funds.",
      hero_cta1: "Explode 12 3D Layers",
      hero_cta2: "Open Scenario Workbench",
      spec_m1_k: "Test Parameter",
      spec_m2_k: "Reversal Trigger",
      spec_m3_k: "Decision Owner",
      spec_m4_k: "Failure Prevented",
      dock_explode: "Explode",
      dock_rotate: "Orbit",
      dock_pause: "Pause",
      dock_xray: "X-Ray Lens",
      dock_reset: "Reset",
      honesty_strip: "Conceptual 3D decision instrument grounded in RKAS budget rules, Ministerial Regulation 8/2026, and BPS statistics — tested on two synthetic 40-graduate cohorts.",
      rincian_kicker: "01 — Decision Architecture Anatomy",
      rincian_title: "Twelve physical and analytical layers governing vocational spending",
      rincian_desc: "Every sub-assembly in the 3D instrument maps one real verification gate from classroom grading to harbour buyers. Select any card to spotlight that component on the 3D stage.",
      alur_kicker: "02 — Why Naive Respondent Ratios Mislead",
      alur_title: "Respondent employment rises, yet full-cohort performance can reverse",
      alur_desc: "Among 32 reachable respondents per cohort, paid work rises from 62.5% to 75.0%. Once 8 untracked graduates who migrated or lost phone access are included, 10 of 81 possible outcomes show an actual decline.",
      alur_desc2: "Slide the comparison curtain to contrast respondent-only budgeting against Horowitz-Manski partial identification.",
      curtain_left_tag: "Naive Reading (32 Respondents Only)",
      curtain_left_h: "Apparent +12.5 pp Gain",
      curtain_left_num: "62.5% → 75.0%",
      curtain_left_p: "Ignores 8 missing graduates per cohort and approves a Rp32 million expansion without auditing household travel costs.",
      curtain_right_tag: "TITIAN KERJA (All 40 Graduates)",
      curtain_right_h: "Honest −10 to +30 pp Bounds",
      curtain_right_num: "Δmin = −10.0 pp",
      curtain_right_p: "Defers expansion until at least 6 directional verifications survive a 1-error test (−2.5 pp) and student travel remains protected.",
      flow_side_kicker: "MONOCHROME DECISION WORKFLOW",
      flow_rule_lbl: "Hard Gate Rule:",
      demo_kicker: "03 — Nonresponse & Sensitivity Workbench",
      demo_title: "Test whether budget conclusions survive missing data and recording errors",
      demo_desc: "Each cohort has 40 graduates: earlier cohort has 20 working and 8 unknown; pilot cohort has 24 working and 8 unknown. Sweep verified follow-ups or inspect the complete 81-case enumeration matrix.",
      pre_base: "Baseline (80%)",
      pre_v5: "5 Checks",
      pre_v6: "6 Checks (1-Error Safe)",
      pre_v8: "8 Checks (>5 pp)",
      pre_rev: "Adverse Reversal (−10 pp)",
      tab_curve: "Response Curve",
      tab_matrix: "81-Case Matrix",
      sl_old_no: "Earlier cohort: verified non-working",
      sl_new_yes: "Pilot cohort: verified working",
      sl_old_yes: "Earlier cohort: verified working",
      sl_new_no: "Pilot cohort: verified non-working",
      verdict_sub: "RKAS COMMITTEE VERDICT",
      sl_hurdle: "Pre-committed gain threshold (pp)",
      hurdle_hint: "Commit before inspecting results. Full approval requires Δmin − 2.5 pp to exceed this threshold.",
      row_cohort0: "Earlier Cohort Bounds",
      row_cohort1: "Pilot Cohort Bounds",
      row_missing: "Remaining Unknown (Earlier / Pilot)",
      ms_1_t: "Verified Inputs",
      ms_1_d: "N = 40 graduates per cohort, verified paid workers B, untracked graduates U, RKAS unit prices, and student travel fares.",
      ms_2_t: "Decision Outputs",
      ms_2_d: "Full-cohort bounds [L, H], gap [Δmin, Δmax], 1-error robustness margin (Δmin − 2.5 pp), and conditional RKAS verdict.",
      ms_3_t: "Identification Method",
      ms_3_d: "Distribution-free nonresponse bounds (Horowitz & Manski, 1998) paired with exact 81-combination enumeration.",
      ms_4_t: "Regulatory Anchor",
      ms_4_d: "2026 State Budget Law, Presidential Regulation 68/2022 Art. 17, and Ministerial Regulation 8/2026 Art. 25–26 & Art. 42.",
      ms_5_t: "Error Stress Test",
      ms_5_d: "Tests whether a single adverse misclassification (100/40 = 2.5 pp) reverses the school committee budget decision.",
      ms_6_t: "Causal Boundary",
      ms_6_d: "Complete follow-up removes nonresponse bias, while isolating programme impact requires staggered school comparison.",
      pasar_kicker: "04 — Innovation Benchmark & Trade Exercise",
      pasar_title: "Planning-tool benchmark and cross-commodity market simulation",
      pasar_desc: "TITIAN KERJA complements Rapor Pendidikan, ARKAS, and Tracer Vokasi by adding partial-identification bounds, 1-error stress tests, and household cost-transfer auditing.",
      trade_kicker: "Cross-Commodity Curriculum Exercise",
      trade_title: "Higher price per kilogram, why lower net receipts?",
      trade_desc: "Buyer A takes all 100 kg of dried seaweed at Rp18,000/kg (Rp150,000 freight). Buyer B offers Rp19,000/kg for 95 sorted kg (Rp200,000 freight). Test net resale value for the remaining 5 kg.",
      sl_resale: "Net resale value of remaining 5 kg per kg",
      btn_unsold: "Unsold Remainder (Rp0)",
      btn_breakeven: "Break-Even (Rp9,000/kg)",
      btn_high: "Local Processing (Rp15,000/kg)",
      tr_a: "Buyer A Net Receipts",
      tr_a_val: "Rp1,650,000",
      tr_b: "Buyer B Net Receipts (with resale)",
      tr_win: "Supplier Optimal Choice",
      ev_kicker: "Empirical Synthesis & Manuscript Figures",
      ev_title: "Research evidence constraining school budget assumptions",
      fig_tab1: "Bounds & Costs",
      fig_tab2: "Vocational Unemployment",
      fig_tab3: "National vs NTT",
      fig_cap1: "Partial-identification envelope across response rates and family cost-transfer break-even curve.",
      fig_cap2: "Indonesian vocational vs general upper-secondary unemployment rates, February 2023–2026 (BPS).",
      fig_cap3: "Diverging national vs East Nusa Tenggara unemployment trends with zero-baseline scaling.",
      biaya_kicker: "05 — RKAS & Household Cost-Transfer Calculator",
      biaya_title: "Real school savings, or shifted onto student families?",
      biaya_desc: "Available incremental school budget is Rp28 million for 40 students against a Rp32 million baseline plan. Lowering competency test fees to Rp250,000 via centralised joint testing saves Rp4 million on paper, yet the entire saving vanishes if each family pays Rp100,000 in extra travel.",
      cs_0: "Original Plan",
      cs_1: "Joint Testing",
      cs_2: "Family Cost Shift",
      cs_3: "Higher Visit Cost",
      cs_4: "Combined Pressure",
      sl_fee: "Competency test fee per student (40 students)",
      sl_fare: "Extra family travel fare per student",
      sl_visit: "Teacher internship supervision per visit (8 visits)",
      cost_card_h: "School & Household Balance Sheet",
      c_fixed: "Fixed items (teacher placement, supplies, survey)",
      c_fixed_val: "Rp14,000,000",
      c_school: "Total School Spend (Rp28,000,000 Ceiling)",
      c_family: "Extra Household Travel Burden",
      c_maxfee: "Max Feasible Test Fee Within Ceiling",
      c_net: "Combined Net Variance vs Original Plan",
      joint_decision_lbl: "INTEGRATED VERDICT (COHORT BOUNDS + COSTS)",
      btn_download: "Download RKAS Decision Worksheet",
      road_kicker: "06 — Twelve-Month Governance Roadmap",
      road_title: "Twelve-month cycle from buyer verification to written student accountability",
      road_desc: "East Nusa Tenggara Provincial Education Office coordinates multi-school pilots while BKK career units, teachers, committees, and student representatives verify evidence locally.",
      footer_sub: "Scenario-Based Vocational School Budget Simulator for Spending Prioritisation Under Incomplete Graduate Employment Data — Subtheme 4 GOLDEN QUILL 2027.",
      footer_method: "Methodological Anchors: Horowitz & Manski (1998, Journal of Econometrics) | Alfonsi et al. (2020, Econometrica) | Franklin (2018, The Economic Journal)",
      btn_top: "Back to Top",
      tour_prev: "Back",
      tour_next: "Next",
      tour_exit: "Close"
    }
  };

  /* 12 Detailed 3D Components Metadata */
  const PARTS_DATA = [
    {
      id: 0, code: "L01", side: "L", groupIdx: 3,
      explode: [-0.35, -2.55, 0.0], anchor: [-2.8, -0.25, 0.9],
      id_name: "Fondasi Pagu RKAS & BOSP", en_name: "RKAS Budget Plinth",
      id_cat: "TATA KELOLA", en_cat: "GOVERNANCE",
      id_desc: "Cincin dasar bergraduasi 96 titik yang mewakili pagu tambahan Rp28 juta setelah kewajiban rutin dan alokasi buku perpustakaan minimal 10% terpenuhi.",
      en_desc: "96-tick machined plinth representing the Rp28 million incremental ceiling after routine school operations and the mandatory 10% library book reserve.",
      id_param: "Pagu Rp28 Juta", en_param: "Rp28M Ceiling",
      id_rev: "Belanja > Rp28 Juta", en_rev: "Spend > Rp28M",
      id_owner: "Kepala Sekolah & Komite", en_owner: "Principal & Committee",
      id_risk: "Defisit Layanan Pokok", en_risk: "Core Service Deficit"
    },
    {
      id: 1, code: "L02", side: "R", groupIdx: 3,
      explode: [0.55, -2.25, 0.1], anchor: [2.2, 0.0, 0.8],
      id_name: "Inti Layanan Dasar Siswa", en_name: "Basic Services Shield Core",
      id_cat: "PERLINDUNGAN", en_cat: "SAFEGUARD",
      id_desc: "Lapisan pelindung operasional dasar sekolah kecil Daerah Khusus (dasar minimal 60 murid sesuai Pasal 25–26 Permendikdasmen 8/2026) agar tidak dipotong demi proyek spekulatif.",
      en_desc: "Protected operational core for remote Special-Region schools (60-student minimum funding floor under Art. 25–26) shielded from speculative budget cuts.",
      id_param: "Dasar 60 Murid + 10% Buku", en_param: "60-Student Floor + 10% Books",
      id_rev: "Pemotongan Operasional Rutin", en_rev: "Routine Ops Encroachment",
      id_owner: "Bendahara BOSP", en_owner: "BOSP Treasurer",
      id_risk: "Pengorbanan Hak Belajar", en_risk: "Erosion of Basic Learning"
    },
    {
      id: 2, code: "L03", side: "L", groupIdx: 1,
      explode: [-0.95, -1.50, 0.25], anchor: [-2.7, 0.28, 1.3],
      id_name: "Koridor Desa Terjauh & Ongkos", en_name: "Remote Village Travel Corridor",
      id_cat: "AKSES GEOGRAFIS", en_cat: "GEOGRAPHIC ACCESS",
      id_desc: "Jalur transportasi pesisir dengan angkutan siswa bergerak yang menguji apakah penghematan tarif uji Rp4 juta justru memindahkan Rp100.000/siswa ke keluarga.",
      en_desc: "Dual coastal transit corridor with moving student shuttles testing whether Rp4M in school exam savings shifts Rp100,000 per student onto remote households.",
      id_param: "Impas Rp100.000/siswa", en_param: "Rp100k/student Break-Even",
      id_rev: "Total Gabungan ≥ Rp32 Juta", en_rev: "Combined Cost ≥ Rp32M",
      id_owner: "Komite & Perwakilan Kelas", en_owner: "Committee & Student Reps",
      id_risk: "Putus Akses Siswa Terjauh", en_risk: "Remote Student Exclusion"
    },
    {
      id: 3, code: "L04", side: "R", groupIdx: 1,
      explode: [1.05, -1.55, 0.35], anchor: [0.65, 0.32, 1.05],
      id_name: "Dermaga Praktik Pesisir", en_name: "Coastal Practice Pier",
      id_cat: "AKSES PRAKTIK", en_cat: "FIELD ACCESS",
      id_desc: "Dermaga penghubung sekolah dengan sentra budi daya rumput laut dan tambak garam Desa Daiama untuk memverifikasi kelayakan waktu tempuh dan jadwal PKL.",
      en_desc: "Timber-and-piling pier linking classrooms to Daiama seaweed and salt sites to verify travel duration, seasonal schedules, and safe student access.",
      id_param: "40 Siswa dalam 4 Kelompok", en_param: "40 Students in 4 Groups",
      id_rev: "Lokasi Tak Terjangkau", en_rev: "Unreachable Practice Site",
      id_owner: "Koordinator PKL", en_owner: "Internship Coordinator",
      id_risk: "Absensi Akibat Kendala Jarak", en_risk: "Distance-Induced Dropout"
    },
    {
      id: 4, code: "L05", side: "L", groupIdx: 0,
      explode: [-1.15, -0.45, -0.15], anchor: [-1.55, 0.85, 0.15],
      id_name: "Bengkel Praktik SMK Rote Ndao", en_name: "Vocational Workshop Building",
      id_cat: "PEMBELAJARAN", en_cat: "INSTRUCTION",
      id_desc: "Ruang praktik konsentrasi keahlian tempat 2 guru hasil pemagangan (Rp6 juta) dan 40 paket bahan praktik (Rp6 juta) melatih pencatatan berat bersih lintas komoditas.",
      en_desc: "Vocational workshop where 2 industry-trained teachers (Rp6M) and 40 supply kits (Rp6M) train transferable net-weight and moisture auditing across commodities.",
      id_param: "Rp12 Juta Guru & Bahan", en_param: "Rp12M Teachers & Supplies",
      id_rev: "Antrean Alat Teratasi Jadwal", en_rev: "Queue Solved by Rescheduling",
      id_owner: "Ketua Program Keahlian", en_owner: "Department Head",
      id_risk: "Belanja Alat Mubazir", en_risk: "Redundant Tool Purchase"
    },
    {
      id: 5, code: "L06", side: "L", groupIdx: 0,
      explode: [-1.28, 0.55, 0.25], anchor: [-1.15, 0.55, 0.72],
      id_name: "Meja Uji Mutu Ganda", en_name: "Dual-Assessor Grading Bench",
      id_cat: "KALIBRASI RUBRIK", en_cat: "RUBRIC CALIBRATION",
      id_desc: "Meja pengujian sampel berkode buta tempat guru dan pembeli menilai sampel rumput laut yang sama secara terpisah sebelum sekolah membahas pembelian alat ukur baru.",
      en_desc: "Blind-coded sample bench where teacher and buyer independently grade identical seaweed batches to separate rubric disagreement from actual equipment failure.",
      id_param: "Uji Sampel Buta Ganda", en_param: "Blind Dual-Grading Test",
      id_rev: "Skor Beda karena Standar", en_rev: "Rubric Mismatch Found",
      id_owner: "Guru Kejuruan & Praktisi", en_owner: "Vocational Teacher & Buyer",
      id_risk: "Salah Diagnosis Masalah Mutu", en_risk: "Misdiagnosed Quality Gap"
    },
    {
      id: 6, code: "L07", side: "R", groupIdx: 2,
      explode: [1.15, -0.65, -0.65], anchor: [0.35, 0.25, -1.65],
      id_name: "Rak Rumput Laut & Petak Garam", en_name: "Seaweed Racks & Salt Plots",
      id_cat: "KURIKULUM LINTAS KOMODITAS", en_cat: "CROSS-COMMODITY",
      id_desc: "Modul praktik ganda rumput laut dan garam Desa Daiama agar lulusan menguasai penyortiran mutu, susut kadar air, dan ongkos kirim meski jadwal proyek industri bergeser.",
      en_desc: "Dual seaweed-drying and salt-grading modules ensuring graduates master sorting, moisture shrinkage, and freight math even when industrial hiring timelines shift.",
      id_param: "Impas Sisa Sortir Rp9.000/kg", en_param: "Rp9,000/kg Resale Break-Even",
      id_rev: "Keterampilan Terkunci 1 Mesin", en_rev: "Single-Machine Lock-In",
      id_owner: "Guru Matematika & Kejuruan", en_owner: "Math & Vocational Teachers",
      id_risk: "Lulusan Menganggur Saat Proyek Mundur", en_risk: "Stranded Narrow Specialisation"
    },
    {
      id: 7, code: "L08", side: "R", groupIdx: 2,
      explode: [1.35, 0.35, -0.2], anchor: [1.65, 1.15, -0.45],
      id_name: "Perahu Kargo & Kontrak Pembeli", en_name: "Buyer Vessel & Paid Order Hold",
      id_cat: "PERMINTAAN PASAR", en_cat: "PAID DEMAND",
      id_desc: "Perahu niaga pembeli yang memisahkan secara tertulis kuota belajar PKL (mis. 10 siswa) dari lowongan kerja berbayar nyata (mis. 1 pekerja tetap/musiman).",
      en_desc: "Buyer cargo vessel requiring written separation between unpaid internship capacity (e.g. 10 trainees) and verified paid job openings (e.g. 1 hired worker).",
      id_param: "Minimal 2 Mitra Independen", en_param: "Min 2 Independent Buyers",
      id_rev: "Nol Permintaan Kerja Berbayar", en_rev: "Zero Paid Hiring Demand",
      id_owner: "Bursa Kerja Khusus (BKK)", en_owner: "School Career Unit (BKK)",
      id_risk: "Menyamakan Magang dengan Kerja", en_risk: "Confusing Internships with Jobs"
    },
    {
      id: 8, code: "L09", side: "R", groupIdx: 1,
      explode: [1.18, 1.35, 0.2], anchor: [1.1, 0.65, 0.55],
      id_name: "Delapan Suar Kunjungan Guru", en_name: "Eight Teacher Supervision Beacons",
      id_cat: "KESELAMATAN PKL", en_cat: "INTERNSHIP SAFETY",
      id_desc: "Delapan titik pemantauan langsung guru pembimbing (8 × Rp500.000 = Rp4 juta) yang wajib dipertahankan untuk mengaudit keselamatan siswa dan saluran pengaduan di lapangan.",
      en_desc: "Eight on-site teacher supervision checkpoints (8 × Rp500k = Rp4M) protected against budget cuts to audit workplace safety, mentoring quality, and student grievances.",
      id_param: "8 Kunjungan (Rp4–6 Juta)", en_param: "8 Visits (Rp4M–Rp6M)",
      id_rev: "Kunjungan Dihapus Demi Pagu", en_rev: "Supervision Cut for Budget",
      id_owner: "Guru Pembimbing & BK", en_owner: "Supervising Teachers",
      id_risk: " Siswa PKL Tanpa Perlindungan", en_risk: "Unsupervised Student Placement"
    },
    {
      id: 9, code: "L10", side: "L", groupIdx: 0,
      explode: [-1.15, 1.60, -0.2], anchor: [-0.85, 0.95, -0.45],
      id_name: "Paviliun Uji Kompetensi Bersama", en_name: "Joint Competency Assessment Hub",
      id_cat: "EFISIENSI BIAYA", en_cat: "COST EFFICIENCY",
      id_desc: "Skema sertifikasi kolektif antarsekolah yang menekan porsi biaya terbesar (43,75% / Rp14 juta pada Rp350.000/siswa) menuju ambang Rp250.000 atau Rp200.000/siswa.",
      en_desc: "Inter-school assessment hub compressing the largest cost driver (43.75% / Rp14M at Rp350k/student) toward the Rp250k or Rp200k per-student feasibility threshold.",
      id_param: "Tarif Rp200k–Rp350k/siswa", en_param: "Rp200k–Rp350k/student Fee",
      id_rev: "Sertifikat Tak Dipakai Mitra", en_rev: "Unrecognised Certificate",
      id_owner: "Dinas Provinsi & LSP Mitra", en_owner: "Provincial Office & Assessor",
      id_risk: "Sertifikasi Mahal Tanpa Nilai", en_risk: "High-Cost Low-Value Testing"
    },
    {
      id: 10, code: "L11", side: "R", groupIdx: 3,
      explode: [0.82, 2.30, 0.1], anchor: [0.35, 1.45, 0.15],
      id_name: "Prisma Nonrespons Horowitz-Manski", en_name: "Horowitz-Manski Nonresponse Prism",
      id_cat: "IDENTIFIKASI PARSIAL", en_cat: "PARTIAL IDENTIFICATION",
      id_desc: "Inti analitik yang menghitung batas pasti L = 100(B/N) dan H = 100(B+U)/N atas 8 alumni belum terlacak per angkatan serta mengenumerasi seluruh 81 kombinasi hasil.",
      en_desc: "Analytical prism computing exact bounds L = 100(B/N) and H = 100(B+U)/N across 8 missing graduates per cohort and enumerating all 81 integer worker pairs.",
      id_param: "81 Kasus (−10 s.d. +30 pp)", en_param: "81 Cases (−10 to +30 pp)",
      id_rev: "Rentang Melintasi Nol / Ambang", en_rev: "Interval Crosses Zero / Hurdle",
      id_owner: "Petugas Tracer BKK", en_owner: "BKK Tracer Officer",
      id_risk: "Bias Seleksi Responden Mudah", en_risk: "Survivorship & Contact Bias"
    },
    {
      id: 11, code: "L12", side: "L", groupIdx: 3,
      explode: [-0.52, 2.05, 0.0], anchor: [-0.35, 1.75, 0.0],
      id_name: "Gerbang Bukti Pembalik & Akuntabilitas", en_name: "Reversal-Evidence & Accountability Gate",
      id_cat: "KEPUTUSAN BERSYARAT", en_cat: "CONDITIONAL VERDICT",
      id_desc: "Kanopi putusan tertinggi yang mengunci uji satu salah catat (−2,5 poin) dan mewajibkan jawaban tertulis kepada siswa tentang bukti pengubah, penanggung biaya, dan jadwal tinjau.",
      en_desc: "Top decision seal enforcing the 1-adverse-error margin (−2.5 pp) and requiring written disclosure to students on reversal evidence, cost incidence, and next review date.",
      id_param: "Uji Galat −2,5 Poin (1/40)", en_param: "−2.5 pp Error Margin (1/40)",
      id_rev: "Δmin − 2,5 ≤ Ambang", en_rev: "Δmin − 2.5 ≤ Threshold",
      id_owner: "Rapat Pleno RKAS & Siswa", en_owner: "RKAS Plenary & Student Forum",
      id_risk: "Keputusan Tanpa Akuntabilitas", en_risk: "Unaccountable Budget Inertia"
    }
  ];

  const GROUP_HEADERS = [
    {
      id_no: "KELOMPOK 01", en_no: "GROUP 01",
      id_t: "Mutu Praktik & Kalibrasi Kelas", en_t: "Workshop Quality & Rubric Calibration"
    },
    {
      id_no: "KELOMPOK 02", en_no: "GROUP 02",
      id_t: "Akses Geografis & Keselamatan PKL", en_t: "Geographic Access & Internship Safety"
    },
    {
      id_no: "KELOMPOK 03", en_no: "GROUP 03",
      id_t: "Permintaan Berbayar & Lintas Komoditas", en_t: "Paid Demand & Cross-Commodity Skills"
    },
    {
      id_no: "KELOMPOK 04", en_no: "GROUP 04",
      id_t: "Identifikasi Parsial & Tata Kelola RKAS", en_t: "Partial Identification & RKAS Governance"
    }
  ];

  const FLOW_GATES = [
    {
      id_t: "1. Pra-Komitmen Bukti Pembalik",
      en_t: "1. Pre-Commit Reversal Evidence",
      id_b: "Sebelum membuka hasil pelacakan alumni, tim RKAS mencatat dugaan hambatan utama, menetapkan ambang selisih minimum, dan menyepakati bukti yang dapat menggugurkan usulan.",
      en_b: "Before opening graduate survey figures, the RKAS team records the suspected barrier, locks a minimum gain threshold, and specifies exact evidence that cancels the proposal.",
      id_r: "Tanpa ambang dan bukti pembalik tertulis di muka, usulan belanja ditahan.",
      en_r: "Without written pre-committed reversal criteria, spending proposals cannot advance."
    },
    {
      id_t: "2. Saringan Tugas Berbayar, Akses & Dana",
      en_t: "2. Paid Task, Access & Funding Gate",
      id_b: "Memeriksa apakah pembeli benar-benar membayar tenaga tambahan, apakah guru dan mitra sudah memakai rubrik mutu yang sama, serta apakah cadangan buku 10% dan layanan dasar aman.",
      en_b: "Verifies whether buyers pay for extra labour, whether teacher and buyer share aligned grading rubrics, and whether the 10% library reserve and basic services remain intact.",
      id_r: "Jika penilaian mutu berbeda karena standar, selaraskan rubrik dahulu sebelum membeli alat.",
      en_r: "If assessors disagree due to rubric mismatch, align standards before purchasing tools."
    },
    {
      id_t: "3. Ketersediaan Data Dua Angkatan",
      en_t: "3. Two-Cohort Data Availability",
      id_b: "Memeriksa apakah program telah memiliki angkatan awal dan angkatan uji coba yang diukur pada bulan ke-6 dan ke-12 dengan definisi kerja berbayar yang konsisten.",
      en_b: "Checks whether baseline and pilot cohorts exist with consistent 6-month and 12-month paid-work definitions.",
      id_r: "Untuk usulan baru tanpa riwayat alumni, mulai dengan uji coba terbatas maksimal 40 siswa.",
      en_r: "For new proposals without graduate history, launch a bounded pilot of at most 40 students."
    },
    {
      id_t: "4. Hitung Selubung Horowitz-Manski",
      en_t: "4. Compute Horowitz-Manski Bounds",
      id_b: "Menghitung L = 100(B/N) dan H = 100(B+U)/N untuk seluruh angkatan (N = 40), lalu menguji batas terendah Δmin = L₁ − H₀ beserta koreksi satu salah catat (−2,5 poin).",
      en_b: "Computes L = 100(B/N) and H = 100(B+U)/N across all N = 40 graduates, testing Δmin = L₁ − H₀ alongside a single adverse recording error (−2.5 pp).",
      id_r: "Seluruh alumni belum terlacak wajib masuk penyebut N, bukan dihapus dari laporan.",
      en_r: "Every untracked graduate remains in denominator N rather than being dropped."
    },
    {
      id_t: "5. Uji Ketahanan Δmin − 2,5 > Ambang",
      en_t: "5. Stress-Test Δmin − 2.5 > Threshold",
      id_b: "Pada data awal (U = 8), Δmin = −10 poin (dan −12,5 poin setelah 1 salah catat). Diperlukan minimal 6 verifikasi searah agar Δmin − 2,5 bernilai positif (+2,5 poin).",
      en_b: "At baseline (U = 8), Δmin = −10 pp (−12.5 pp after 1 error). At least 6 directional verifications are required for Δmin − 2.5 to stay positive (+2.5 pp).",
      id_r: "Jika Δmin − 2,5 ≤ ambang, tunda perluasan dan lacak seluruh alumni dengan prosedur seragam.",
      en_r: "If Δmin − 2.5 ≤ threshold, defer expansion and trace missing alumni uniformly."
    },
    {
      id_t: "6. Audit Pagu Sekolah & Beban Keluarga",
      en_t: "6. Audit School Ceiling & Family Burden",
      id_b: "Membandingkan belanja sekolah terhadap pagu Rp28 juta sekaligus menghitung tambahan ongkos perjalanan keluarga (40 × f) agar penghematan sekolah tidak pindah ke rumah tangga.",
      en_b: "Audits school spend against the Rp28M ceiling while adding household travel fares (40 × f) so paper savings do not silently shift onto remote families.",
      id_r: "Jika ongkos siswa mencapai Rp100.000, penghematan uji bersama Rp4 juta dinyatakan gugur.",
      en_r: "At Rp100,000 extra fare per student, the Rp4M joint-testing saving is nullified."
    },
    {
      id_t: "7. Putusan Bersyarat & Jawaban ke Siswa",
      en_t: "7. Conditional Approval & Student Disclosure",
      id_b: "Mencatat penanggung jawab verifikasi, mengaudit kuitansi sekolah dan laporan keluarga, serta menyampaikan jawaban tertulis kepada perwakilan siswa beserta tanggal peninjauan ulang.",
      en_b: "Assigns verification owners, audits school receipts and household expenses, and delivers written answers to students with a binding next review date.",
      id_r: "Siswa berhak meninjau apa yang berubah karena bukti dan siapa yang menanggung biayanya.",
      en_r: "Students receive written disclosure of what evidence changed and who bears the cost."
    }
  ];

  const BENCHMARKS = [
    {
      kami: false, pct: 28,
      id_name: "Rasio Responden Naif", en_name: "Naive Respondent Ratio",
      id_note: "Hanya menghitung yang menjawab (62,5% → 75%); buta risiko pembalikan arah",
      en_note: "Counts respondents only (62.5% → 75%); blind to reversal risk"
    },
    {
      kami: false, pct: 52,
      id_name: "Tracer Vokasi Standar", en_name: "Standard Vocational Tracer",
      id_note: "Menghimpun status lulusan tetapi belum mengunci ambang pembalik RKAS",
      en_note: "Collects graduate outcomes without pre-committed RKAS reversal bounds"
    },
    {
      kami: false, pct: 64,
      id_name: "ARKAS & Perencanaan Berbasis Data", en_name: "ARKAS & Data-Informed Planning",
      id_note: "Mengatur kepatuhan komponen BOSP tetapi belum menghitung ongkos pindah ke keluarga",
      en_note: "Audits BOSP compliance without modelling household travel cost-shifting"
    },
    {
      kami: true, pct: 96,
      id_name: "TITIAN KERJA (Usulan Ini)", en_name: "TITIAN KERJA (Proposed System)",
      id_note: "Batas Horowitz-Manski + uji 1 salah catat (−2,5 pp) + audit beban keluarga + akuntabilitas siswa",
      en_note: "Horowitz-Manski bounds + 1-error test (−2.5 pp) + family cost audit + student disclosure"
    }
  ];

  const ROADMAP = [
    {
      id_w: "BULAN 1–2", en_w: "MONTHS 1–2",
      id_t: "Audit Dua Mitra & Pra-Komitmen", en_t: "Dual-Buyer Audit & Pre-Commitment",
      id_d: "BKK memverifikasi minimal dua pembeli independen di Rote Ndao, memisahkan kuota magang dari lowongan berbayar, dan mengunci lembar bukti pembalik sebelum rapat RKAS.",
      en_d: "BKK verifies at least two independent buyers in Rote Ndao, separates internship slots from paid openings, and locks reversal criteria ahead of the RKAS meeting."
    },
    {
      id_w: "BULAN 3–5", en_w: "MONTHS 3–5",
      id_t: "Kalibrasi Rubrik & Rencana Karier Ganda", en_t: "Rubric Alignment & Dual Career Plans",
      id_d: "Guru dan praktisi menguji sampel berkode secara terpisah, siswa melatih analisis bersih lintas komoditas (rumput laut & garam), dan guru pembimbing menjaga 8 kunjungan keselamatan.",
      en_d: "Teachers and buyers blind-grade identical samples, students run cross-commodity net-receipt audits, and supervisors complete all 8 safety visits."
    },
    {
      id_w: "BULAN KE-6", en_w: "MONTH 6",
      id_t: "Hitung Batas Keterserapan & Audit Ongkos", en_t: "Partial-ID Bounds & Household Cost Audit",
      id_d: "BKK melacak seluruh 40 lulusan dengan prosedur seragam, menghitung [Δmin, Δmaks] dan uji 1 salah catat, sementara komite memeriksa kuitansi sekolah serta ongkos desa terjauh.",
      en_d: "BKK traces all 40 graduates uniformly, computes [Δmin, Δmax] with the 1-error test, and the committee audits school receipts alongside remote-village travel costs."
    },
    {
      id_w: "BULAN KE-12", en_w: "MONTH 12",
      id_t: "Uji Keberlanjutan & Evaluasi Bertahap Provinsi", en_t: "Retention Check & Staggered Provincial Rollout",
      id_d: "Mengukur ketahanan kerja musiman selama setahun penuh, menyampaikan jawaban tertulis kepada siswa, dan membandingkan sekolah percontohan bertahap di tingkat Provinsi NTT.",
      en_d: "Evaluates full-year job retention across harvest seasons, publishes written responses to students, and compares staggered pilot schools across East Nusa Tenggara."
    }
  ];

  const TOUR_STEPS = [
    {
      sec: "#alat", exp: 0, part: -1, xray: true,
      id_t: "Instrumen Keputusan RKAS 3D", en_t: "3D RKAS Decision Instrument",
      id_d: "Lensa X-Ray memperlihatkan struktur analitik di balik diorama sekolah, jalur perjalanan pesisir, dan perahu pembeli di Rote Ndao.",
      en_d: "The live X-Ray portal reveals the analytical telemetry inside the school workshop, coastal travel corridor, and buyer vessel in Rote Ndao."
    },
    {
      sec: "#alat", exp: 100, part: 10, xray: false,
      id_t: "Urai Penuh 12 Lapisan Verifikasi", en_t: "100% Exploded 12-Layer Verification Stack",
      id_d: "Saat diurai 100%, ke-12 komponen memisah secara presisi lengkap dengan garis penunjuk ortogonal dan kartu spesifikasi bukti pembalik.",
      en_d: "At 100% explode, all 12 sub-assemblies separate cleanly with non-crossing orthogonal leader lines and reversal-evidence specifications."
    },
    {
      sec: "#alat", exp: 100, part: 5, xray: false,
      id_t: "Meja Uji Mutu Ganda Guru & Pembeli", en_t: "Dual-Assessor Blind Grading Bench",
      id_d: "Sebelum membeli alat baru, guru dan pembeli menilai sampel yang sama untuk memastikan masalahnya bukan sekadar perbedaan rubrik.",
      en_d: "Before buying equipment, teacher and buyer blind-grade the same sample to rule out grading-standard disagreement."
    },
    {
      sec: "#alur", exp: 0, part: -1, xray: true, flow: 4,
      id_t: "Tirai Pembanding & Alur Hitam-Putih", en_t: "Comparison Curtain & Monochrome Workflow",
      id_d: "Membandingkan klaim naif +12,5 poin pada responden dengan rentang jujur −10 s.d. +30 poin serta 7 gerbang keputusan hitam-putih.",
      en_d: "Contrasts the naive +12.5 pp respondent jump against the honest −10 to +30 pp full-cohort bounds and 7 monochrome decision gates."
    },
    {
      sec: "#demo", exp: 0, part: -1, xray: true, preset: "base", tab: "curve",
      id_t: "Kurva Respons Identifikasi Parsial", en_t: "Partial-Identification Response Envelope",
      id_d: "Pada respons 80% (U = 8), batas bawah berada di −10 poin (−12,5 poin setelah 1 salah catat), berada di Zona Tunda.",
      en_d: "At 80% response (U = 8), the lower bound sits at −10 pp (−12.5 pp under 1 recording error), firmly inside the Defer Zone."
    },
    {
      sec: "#demo", exp: 0, part: -1, xray: true, preset: "v6", tab: "matrix",
      id_t: "6 Verifikasi & Matriks 81 Kombinasi", en_t: "6 Verifications & 81-Case Matrix",
      id_d: "Dengan 6 konfirmasi searah, batas bawah naik ke +5,0 poin (+2,5 poin sesudah koreksi 1 galat). Matriks merinci ke-81 pasangan pekerja.",
      en_d: "With 6 directional checks, the lower bound reaches +5.0 pp (+2.5 pp after 1 adverse error). The matrix enumerates all 81 worker pairs."
    },
    {
      sec: "#pasar", exp: 0, part: -1, xray: true, resale: 9000,
      id_t: "Titik Impas Sortir Rumput Laut Rp9.000/kg", en_t: "Rp9,000/kg Seaweed Sorting Break-Even",
      id_d: "Siswa membuktikan bahwa tawaran Rp19.000/kg dengan sortir 95 kg kalah Rp45.000 kecuali 5 kg sisanya terjual bersih minimal Rp9.000/kg.",
      en_d: "Students prove that a Rp19,000/kg offer on 95 sorted kg loses by Rp45,000 unless the 5 kg remainder nets above Rp9,000/kg."
    },
    {
      sec: "#biaya", exp: 0, part: -1, xray: true, cidx: 2,
      id_t: "Audit Penghematan Semu Beban Keluarga", en_t: "Auditing Illusory Family Cost-Shifting",
      id_d: "Uji bersama menekan belanja sekolah ke Rp28 juta, namun tambahan ongkos Rp100.000/siswa mengembalikan total beban masyarakat ke Rp32 juta.",
      en_d: "Joint testing lowers school spend to Rp28M, yet Rp100,000 extra travel per student pushes total community cost right back to Rp32M."
    }
  ];

  /* ==========================================================================
     2. HELPER FORMATTING & STATE
     ========================================================================== */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const tStr = (key) => (I18N[lang] && I18N[lang][key]) || I18N.id[key] || key;

  function fmtNum(n, dec = 0) {
    return n.toLocaleString(lang === "en" ? "en-US" : "id-ID", {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec
    });
  }
  function fmtRp(n) {
    const sign = n < 0 ? "−" : "";
    return sign + "Rp" + fmtNum(Math.abs(Math.round(n)), 0);
  }
  function fmtPp(n) {
    const dec = Number.isInteger(n) ? 0 : 1;
    const sign = n > 0 ? "+" : n < 0 ? "−" : "";
    return sign + fmtNum(Math.abs(n), dec);
  }

  const state = {
    explode: 0,        // 0..100
    rotY: -0.36,
    rotX: 0.34,
    zoom: 1.0,
    autoRotate: false,
    xrayOn: true,
    lensX: 0.58,       // 0..1 fraction of stage3d width
    lensY: 0.47,       // 0..1 fraction of stage3d height
    lensR: 126,        // px
    activePart: -1,    // -1 or 0..11
    simTime: 0,        // deterministic seconds
    cinemaControlled: false,
    flowGate: 0,
    demoTab: "curve",
    matrixPick: 4,     // (x=4, y=0) -> 0 pp
    oldNo: 0,
    newYes: 0,
    oldYes: 0,
    newNo: 0,
    hurdle: 0,
    resale: 0,
    fee: 350000,
    fare: 0,
    visit: 500000,
    tourIdx: -1
  };

  /* ==========================================================================
     3. BUILD DYNAMIC DOM SECTIONS (BREAKDOWN, FLOWCHART, BENCHMARK, MATRIX, ROADMAP)
     ========================================================================== */
  function renderBreakdownCards() {
    const mount = $("#breakdownMount");
    mount.innerHTML = GROUP_HEADERS.map((g, gi) => {
      const items = PARTS_DATA.filter((p) => p.groupIdx === gi);
      return `
        <div class="kelompok-rincian">
          <div class="kategori-kiri">
            <span>${lang === "en" ? g.en_no : g.id_no}</span>
            <h3>${lang === "en" ? g.en_t : g.id_t}</h3>
          </div>
          <div class="grid-tiga">
            ${items.map((p) => `
              <article class="kartu-rinci" data-part="${p.id}" tabindex="0" role="button">
                <div class="nomor-kecil">${p.code} — ${lang === "en" ? p.en_cat : p.id_cat}</div>
                <h4>${lang === "en" ? p.en_name : p.id_name}</h4>
                <p>${lang === "en" ? p.en_desc : p.id_desc}</p>
              </article>
            `).join("")}
          </div>
        </div>
      `;
    }).join("");

    $$(".kartu-rinci").forEach((el) => {
      el.onclick = () => {
        const pid = Number(el.dataset.part);
        state.explode = 100;
        $("#sliderExplode").value = 100;
        selectPart(pid);
        $("#alat").scrollIntoView({ behavior: state.cinemaControlled ? "auto" : "smooth" });
      };
    });
  }

  function renderMonochromeFlowchart() {
    const g = state.flowGate;
    const isEn = lang === "en";
    const nodes = isEn
      ? [
          "START: Proposal Enters RKAS",
          "1. Lock Reversal Evidence",
          "2. Paid task & access valid?",
          "3. Two cohorts available?",
          "4. Compute [L, H] & Δmin",
          "5. Δmin − 2.5 > threshold?",
          "6. Family travel cost safe?",
          "7. Conditional RKAS Approval",
          "END: Written Student Notice"
        ]
      : [
          "MULAI: Usulan Masuk RKAS",
          "1. Kunci Bukti Pembalik",
          "2. Tugas, akses & dana sah?",
          "3. Data 2 angkatan ada?",
          "4. Hitung [L, H] & Δmin",
          "5. Δmin − 2,5 > ambang?",
          "6. Beban keluarga aman?",
          "7. Setujui Bersyarat RKAS",
          "SELESAI: Jawaban Tertulis Siswa"
        ];
    const sideLabels = isEn
      ? ["Align rubric / protect basics", "Bounded pilot (≤40 students)", "Defer & trace missing alumni", "Revise exam venue / scheme"]
      : ["Selaraskan rubrik / layanan dasar", "Uji terbatas (≤40 siswa)", "Tunda & lacak semua alumni", "Ubah skema / lokasi uji"];
    const yesLbl = isEn ? "Yes" : "Ya";
    const noLbls = isEn ? ["No", "Not yet", "No", "No"] : ["Tidak", "Belum", "Tidak", "Tidak"];

    // Gate mapping: g in 0..6 maps to main node index g+1
    const hi = (idx) => (idx === g + 1 ? 'fill="#000000" stroke="#000000"' : 'fill="#ffffff" stroke="#000000"');
    const hiTxt = (idx) => (idx === g + 1 ? "#ffffff" : "#000000");

    const svg = `
      <svg viewBox="0 0 640 610" role="img" aria-label="Black and white RKAS decision flowchart">
        <defs>
          <marker id="arrBW" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
          </marker>
        </defs>
        <!-- Start -->
        <rect x="65" y="12" width="250" height="36" rx="18" fill="#ffffff" stroke="#000000" stroke-width="1.6"/>
        <text x="190" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#000000">${nodes[0]}</text>
        <line x1="190" y1="48" x2="190" y2="68" stroke="#000000" stroke-width="1.5" marker-end="url(#arrBW)"/>

        <!-- Gate 1 -->
        <g class="fg-node" data-fg="0" style="cursor:pointer">
          <rect x="45" y="70" width="290" height="42" ${hi(1)} stroke-width="1.6"/>
          <text x="190" y="95" text-anchor="middle" font-size="12.5" font-weight="800" fill="${hiTxt(1)}">${nodes[1]}</text>
        </g>
        <line x1="190" y1="112" x2="190" y2="132" stroke="#000000" stroke-width="1.5" marker-end="url(#arrBW)"/>

        <!-- Gate 2 Diamond -->
        <g class="fg-node" data-fg="1" style="cursor:pointer">
          <polygon points="190,134 335,166 190,198 45,166" ${hi(2)} stroke-width="1.6"/>
          <text x="190" y="170" text-anchor="middle" font-size="12" font-weight="800" fill="${hiTxt(2)}">${nodes[2]}</text>
        </g>
        <line x1="335" y1="166" x2="392" y2="166" stroke="#000000" stroke-width="1.5" marker-end="url(#arrBW)"/>
        <text x="363" y="159" text-anchor="middle" font-size="11" font-style="italic" font-weight="700" fill="#000000">${noLbls[0]}</text>
        <rect x="395" y="145" width="210" height="42" fill="#ffffff" stroke="#000000" stroke-width="1.5"/>
        <text x="500" y="170" text-anchor="middle" font-size="11.5" fill="#000000">${sideLabels[0]}</text>

        <line x1="190" y1="198" x2="190" y2="220" stroke="#000000" stroke-width="1.5" marker-end="url(#arrBW)"/>
        <text x="204" y="213" font-size="11" font-style="italic" font-weight="700" fill="#000000">${yesLbl}</text>

        <!-- Gate 3 Diamond -->
        <g class="fg-node" data-fg="2" style="cursor:pointer">
          <polygon points="190,222 335,254 190,286 45,254" ${hi(3)} stroke-width="1.6"/>
          <text x="190" y="258" text-anchor="middle" font-size="12" font-weight="800" fill="${hiTxt(3)}">${nodes[3]}</text>
        </g>
        <line x1="335" y1="254" x2="392" y2="254" stroke="#000000" stroke-width="1.5" marker-end="url(#arrBW)"/>
        <text x="363" y="247" text-anchor="middle" font-size="11" font-style="italic" font-weight="700" fill="#000000">${noLbls[1]}</text>
        <rect x="395" y="233" width="210" height="42" fill="#ffffff" stroke="#000000" stroke-width="1.5"/>
        <text x="500" y="258" text-anchor="middle" font-size="11.5" fill="#000000">${sideLabels[1]}</text>

        <line x1="190" y1="286" x2="190" y2="308" stroke="#000000" stroke-width="1.5" marker-end="url(#arrBW)"/>
        <text x="204" y="301" font-size="11" font-style="italic" font-weight="700" fill="#000000">${yesLbl}</text>

        <!-- Gate 4 Box -->
        <g class="fg-node" data-fg="3" style="cursor:pointer">
          <rect x="45" y="310" width="290" height="44" ${hi(4)} stroke-width="1.6"/>
          <text x="190" y="336" text-anchor="middle" font-size="12.5" font-weight="800" fill="${hiTxt(4)}">${nodes[4]}</text>
        </g>
        <line x1="190" y1="354" x2="190" y2="374" stroke="#000000" stroke-width="1.5" marker-end="url(#arrBW)"/>

        <!-- Gate 5 Diamond -->
        <g class="fg-node" data-fg="4" style="cursor:pointer">
          <polygon points="190,376 335,408 190,440 45,408" ${hi(5)} stroke-width="1.6"/>
          <text x="190" y="412" text-anchor="middle" font-size="12" font-weight="800" fill="${hiTxt(5)}">${nodes[5]}</text>
        </g>
        <line x1="335" y1="408" x2="392" y2="408" stroke="#000000" stroke-width="1.5" marker-end="url(#arrBW)"/>
        <text x="363" y="401" text-anchor="middle" font-size="11" font-style="italic" font-weight="700" fill="#000000">${noLbls[2]}</text>
        <rect x="395" y="387" width="210" height="42" fill="#ffffff" stroke="#000000" stroke-width="1.5"/>
        <text x="500" y="412" text-anchor="middle" font-size="11.5" fill="#000000">${sideLabels[2]}</text>

        <line x1="190" y1="440" x2="190" y2="462" stroke="#000000" stroke-width="1.5" marker-end="url(#arrBW)"/>
        <text x="204" y="455" font-size="11" font-style="italic" font-weight="700" fill="#000000">${yesLbl}</text>

        <!-- Gate 6 Diamond -->
        <g class="fg-node" data-fg="5" style="cursor:pointer">
          <polygon points="190,464 335,496 190,528 45,496" ${hi(6)} stroke-width="1.6"/>
          <text x="190" y="500" text-anchor="middle" font-size="12" font-weight="800" fill="${hiTxt(6)}">${nodes[6]}</text>
        </g>
        <line x1="335" y1="496" x2="392" y2="496" stroke="#000000" stroke-width="1.5" marker-end="url(#arrBW)"/>
        <text x="363" y="489" text-anchor="middle" font-size="11" font-style="italic" font-weight="700" fill="#000000">${noLbls[3]}</text>
        <rect x="395" y="475" width="210" height="42" fill="#ffffff" stroke="#000000" stroke-width="1.5"/>
        <text x="500" y="500" text-anchor="middle" font-size="11.5" fill="#000000">${sideLabels[3]}</text>

        <line x1="190" y1="528" x2="190" y2="546" stroke="#000000" stroke-width="1.5" marker-end="url(#arrBW)"/>

        <!-- Gate 7 & End -->
        <g class="fg-node" data-fg="6" style="cursor:pointer">
          <rect x="45" y="548" width="290" height="44" rx="18" ${hi(7)} stroke-width="1.8"/>
          <text x="190" y="567" text-anchor="middle" font-size="12" font-weight="800" fill="${hiTxt(7)}">${nodes[7]}</text>
          <text x="190" y="583" text-anchor="middle" font-size="10.8" fill="${hiTxt(7)}">${nodes[8]}</text>
        </g>

        <!-- Right return rail -->
        <polyline points="605,166 626,166 626,570 338,570" fill="none" stroke="#000000" stroke-width="1.5" marker-end="url(#arrBW)"/>
        <line x1="605" y1="254" x2="626" y2="254" stroke="#000000" stroke-width="1.5"/>
        <line x1="605" y1="408" x2="626" y2="408" stroke="#000000" stroke-width="1.5"/>
        <line x1="605" y1="496" x2="626" y2="496" stroke="#000000" stroke-width="1.5"/>
      </svg>
    `;
    $("#bwFlowSvgMount").innerHTML = svg;

    const btnMount = $("#flowGateButtons");
    btnMount.innerHTML = FLOW_GATES.map((_, i) => `
      <button type="button" class="tombol-gerbang ${i === g ? "aktif" : ""}" data-fgb="${i}">G${i + 1}</button>
    `).join("");

    const cur = FLOW_GATES[g];
    $("#flowGateTitle").textContent = isEn ? cur.en_t : cur.id_t;
    $("#flowGateBody").textContent = isEn ? cur.en_b : cur.id_b;
    $("#flowGateRule").textContent = isEn ? cur.en_r : cur.id_r;

    $$(".fg-node").forEach((el) => {
      el.onclick = () => { state.flowGate = Number(el.dataset.fg); renderMonochromeFlowchart(); };
    });
    $$("[data-fgb]").forEach((el) => {
      el.onclick = () => { state.flowGate = Number(el.dataset.fgb); renderMonochromeFlowchart(); };
    });
  }

  function renderBenchmarks() {
    $("#benchmarkMount").innerHTML = BENCHMARKS.map((b) => `
      <div class="baris-adu ${b.kami ? "kami" : ""}">
        <div><strong>${lang === "en" ? b.en_name : b.id_name}</strong></div>
        <div class="rel-batang"><div class="isi-batang" style="--lebar-b:${b.pct}%"></div></div>
        <div style="font-size:0.86rem;opacity:0.92;">${lang === "en" ? b.en_note : b.id_note}</div>
      </div>
    `).join("");
  }

  function renderRoadmap() {
    $("#roadmapList").innerHTML = ROADMAP.map((r) => `
      <li>
        <span class="tahap-waktu">${lang === "en" ? r.en_w : r.id_w}</span>
        <h4 style="margin-bottom:8px;">${lang === "en" ? r.en_t : r.id_t}</h4>
        <p style="font-size:0.92rem;color:var(--redup);">${lang === "en" ? r.en_d : r.id_d}</p>
      </li>
    `).join("");
  }

  function buildMatrix81() {
    const grid = $("#matrixGrid");
    grid.innerHTML = "";
    let cellIdx = 0;
    for (let row = -1; row <= 8; row++) {
      for (let col = -1; col <= 8; col++) {
        if (row < 0 || col < 0) {
          const sp = document.createElement("span");
          sp.className = "kepala-sel";
          sp.textContent = row === col ? "y\\x" : String(Math.max(row, col));
          grid.appendChild(sp);
        } else {
          const gap = 2.5 * (4 + row - col);
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "sel-m" + (cellIdx === state.matrixPick ? " pilih" : "");
          const myIdx = cellIdx++;
          btn.style.background = gap > 0 ? "#7fe3c7" : gap === 0 ? "#ffd166" : "#ff9aa9";
          btn.textContent = fmtPp(gap);
          btn.onclick = () => {
            state.matrixPick = myIdx;
            updateMatrixSelection(col, row, gap);
            $$("#matrixGrid .sel-m").forEach((b, bi) => b.classList.toggle("pilih", bi === myIdx));
          };
          grid.appendChild(btn);
          if (myIdx === state.matrixPick) {
            updateMatrixSelection(col, row, gap);
          }
        }
      }
    }
    $("#matrixSummaryText").textContent = lang === "en"
      ? "Baseline enumeration: 66 gains, 5 ties, 10 declines (counts are not probabilities)"
      : "Enumerasi data awal: 66 kombinasi naik, 5 seri, 10 turun (bukan peluang statistik)";
  }

  function updateMatrixSelection(x, y, gap) {
    $("#matrixPickText").textContent = lang === "en"
      ? `Earlier ${20 + x}/40 working | Pilot ${24 + y}/40 working | Exact gap ${fmtPp(gap)} pp`
      : `Awal ${20 + x}/40 bekerja | Uji coba ${24 + y}/40 bekerja | Selisih ${fmtPp(gap)} pp`;
  }

  /* ==========================================================================
     4. INTERACTIVE PARTIAL-ID & BODE-BOUNDS WORKBENCH (#demo)
     ========================================================================== */
  function updateDemoWorkbench() {
    const slOldNo = $("#slOldNo"), slNewYes = $("#slNewYes"), slOldYes = $("#slOldYes"), slNewNo = $("#slNewNo");
    // Enforce cap U <= 8 per cohort
    if (state.oldNo + state.oldYes > 8) state.oldYes = 8 - state.oldNo;
    if (state.newYes + state.newNo > 8) state.newNo = 8 - state.newYes;

    slOldNo.value = state.oldNo;
    slNewYes.value = state.newYes;
    slOldYes.value = state.oldYes;
    slNewNo.value = state.newNo;
    $("#slHurdle").value = state.hurdle;

    $("#outOldNo").textContent = fmtNum(state.oldNo, Number.isInteger(state.oldNo) ? 0 : 1);
    $("#outNewYes").textContent = fmtNum(state.newYes, Number.isInteger(state.newYes) ? 0 : 1);
    $("#outOldYes").textContent = fmtNum(state.oldYes, Number.isInteger(state.oldYes) ? 0 : 1);
    $("#outNewNo").textContent = fmtNum(state.newNo, Number.isInteger(state.newNo) ? 0 : 1);
    $("#outHurdle").textContent = fmtNum(state.hurdle, Number.isInteger(state.hurdle) ? 0 : 1);

    const L0 = 50 + 2.5 * state.oldYes;
    const H0 = 70 - 2.5 * state.oldNo;
    const L1 = 60 + 2.5 * state.newYes;
    const H1 = 80 - 2.5 * state.newNo;
    const dMin = L1 - H0;
    const dMax = H1 - L0;
    const dErr = dMin - 2.5;
    const rem0 = Math.round((8 - state.oldNo - state.oldYes) * 10) / 10;
    const rem1 = Math.round((8 - state.newYes - state.newNo) * 10) / 10;

    $("#valRange0").textContent = `${fmtNum(L0, L0 % 1 ? 1 : 0)}% – ${fmtNum(H0, H0 % 1 ? 1 : 0)}%`;
    $("#valRange1").textContent = `${fmtNum(L1, L1 % 1 ? 1 : 0)}% – ${fmtNum(H1, H1 % 1 ? 1 : 0)}%`;
    $("#valMissing").textContent = `${fmtNum(rem0, rem0 % 1 ? 1 : 0)} / ${fmtNum(rem1, rem1 % 1 ? 1 : 0)}`;

    // Verdict classification
    const card = $("#verdictCard");
    card.classList.remove("tunda", "periksa", "lanjut");
    let statusMode = "tunda";
    if (dErr > state.hurdle) statusMode = "lanjut";
    else if (dMin > state.hurdle) statusMode = "periksa";
    card.classList.add(statusMode);

    const isEn = lang === "en";
    $("#verdictBounds").textContent = isEn
      ? `${fmtPp(dMin)} to ${fmtPp(dMax)} pp`
      : `${fmtPp(dMin)} s.d. ${fmtPp(dMax)} pp`;

    if (dMax < 0) {
      $("#verdictHeadline").textContent = isEn ? "Definite Decline — Review Design" : "Penurunan Pasti — Kaji Ulang";
      $("#verdictDetail").textContent = isEn
        ? `Every remaining scenario shows a drop. After 1 adverse error, lower bound is ${fmtPp(dErr)} pp.`
        : `Seluruh skenario menunjukkan penurunan. Setelah 1 salah catat, batas bawah ${fmtPp(dErr)} pp.`;
    } else if (statusMode === "lanjut") {
      $("#verdictHeadline").textContent = isEn ? "Robust Gain — Audit Family Costs" : "Lolos Uji Galat — Periksa Biaya";
      $("#verdictDetail").textContent = isEn
        ? `Lower bound (${fmtPp(dMin)} pp) exceeds the ${fmtNum(state.hurdle, 1)} pp threshold even after one adverse recording error (${fmtPp(dErr)} pp).`
        : `Batas bawah (${fmtPp(dMin)} pp) melampaui ambang ${fmtNum(state.hurdle, 1)} pp bahkan setelah uji satu salah catat (${fmtPp(dErr)} pp).`;
    } else if (statusMode === "periksa") {
      $("#verdictHeadline").textContent = isEn ? "Fragile Gain — Vulnerable to 1 Error" : "Rentan — Gugur oleh 1 Salah Catat";
      $("#verdictDetail").textContent = isEn
        ? `Passes nominal threshold (${fmtPp(dMin)} pp), but one adverse recording error drops it to ${fmtPp(dErr)} pp. Verify remaining alumni.`
        : `Melampaui ambang nominal (${fmtPp(dMin)} pp), tetapi satu salah catat menurunkannya ke ${fmtPp(dErr)} pp. Lanjutkan verifikasi.`;
    } else {
      $("#verdictHeadline").textContent = isEn ? "Defer Expansion — Reversal Possible" : "Tunda Perluasan — Bisa Berbalik";
      $("#verdictDetail").textContent = isEn
        ? `True cohort difference still spans below threshold. Under one adverse error, lower bound sits at ${fmtPp(dErr)} pp.`
        : `Selisih angkatan masih bisa berbalik di bawah ambang. Pada uji satu salah catat, batas bawah ${fmtPp(dErr)} pp.`;
    }

    const needlePct = Math.max(3, Math.min(97, ((dErr + 20) / 45) * 100));
    $("#verdictNeedle").style.setProperty("--pos-jarum", needlePct.toFixed(1) + "%");
    $("#needleLabel").textContent = `Δmin−2.5 = ${fmtPp(dErr)} pp`;

    renderBodeBoundsSvg(dMin, dMax, dErr, rem0, rem1);
    updateJointBanner(dErr);
  }

  function renderBodeBoundsSvg(dMin, dMax, dErr, rem0, rem1) {
    const svg = $("#svgBode");
    const isEn = lang === "en";
    const W = 820, H = 390;
    const padL = 62, padR = 26, padT = 34, padB = 52;
    const pw = W - padL - padR, ph = H - padT - padB;
    const xOf = (rPct) => padL + ((rPct - 60) / 40) * pw;
    const yOf = (pp) => padT + ((42 - pp) / 84) * ph;

    // Reference theoretical envelope from r=60%..100%
    const x60 = xOf(60), x100 = xOf(100);
    const yMin60 = yOf(-32.5), yMin100 = yOf(12.5);
    const yMax60 = yOf(47.5), yMax100 = yOf(12.5);
    const yErr60 = yOf(-35.0), yErr100 = yOf(10.0);
    const yZero = yOf(0);
    const yHurdle = yOf(state.hurdle);

    // Effective completeness rate across 80 total graduates
    const rEff = 100 * (80 - (rem0 + rem1)) / 80;
    const cx = xOf(Math.max(60, Math.min(100, rEff)));
    const cyMin = yOf(Math.max(-42, Math.min(42, dMin)));
    const cyMax = yOf(Math.max(-42, Math.min(42, dMax)));
    const cyErr = yOf(Math.max(-42, Math.min(42, dErr)));

    const rCrossErr = Math.min(100, (102.5 + state.hurdle) / 1.125);
    const xCross = xOf(Math.max(60, rCrossErr));

    const gridColor = isLight ? "#d4e0f7" : "#22325c";
    const txtColor = isLight ? "#324164" : "#b3c4ea";
    const strongTxt = isLight ? "#18223c" : "#f2f6ff";

    let grids = "";
    for (let r = 60; r <= 100; r += 5) {
      const gx = xOf(r).toFixed(1);
      grids += `<line x1="${gx}" y1="${padT}" x2="${gx}" y2="${padT + ph}" stroke="${gridColor}" stroke-width="1"/>`;
      grids += `<text x="${gx}" y="${padT + ph + 20}" text-anchor="middle" font-size="12" fill="${txtColor}">${r}%</text>`;
    }
    for (const pp of [-40, -20, 0, 20, 40]) {
      const gy = yOf(pp).toFixed(1);
      grids += `<line x1="${padL}" y1="${gy}" x2="${padL + pw}" y2="${gy}" stroke="${gridColor}" stroke-width="${pp === 0 ? 1.8 : 1}"/>`;
      grids += `<text x="${padL - 10}" y="${Number(gy) + 4}" text-anchor="end" font-size="12" fill="${txtColor}">${fmtPp(pp)}</text>`;
    }

    svg.innerHTML = `
      <!-- Pass / Hold Shaded Regions -->
      <rect x="${padL}" y="${padT}" width="${pw}" height="${Math.max(0, yHurdle - padT)}" fill="#12b89a" fill-opacity="0.08"/>
      <rect x="${padL}" y="${yHurdle}" width="${pw}" height="${Math.max(0, padT + ph - yHurdle)}" fill="#e2556b" fill-opacity="0.08"/>
      ${grids}

      <!-- Envelope Polygon -->
      <polygon points="${x60},${Math.max(padT, yMax60)} ${x100},${yMax100} ${x100},${yMin100} ${x60},${yMin60}"
               fill="#5389f5" fill-opacity="0.14"/>

      <!-- Upper Bound, Lower Bound & 1-Error Margin Curves -->
      <line x1="${x60}" y1="${Math.max(padT, yMax60)}" x2="${x100}" y2="${yMax100}" stroke="#5389f5" stroke-width="2.4"/>
      <line x1="${x60}" y1="${yMin60}" x2="${x100}" y2="${yMin100}" stroke="#12b89a" stroke-width="3"/>
      <line x1="${x60}" y1="${yErr60}" x2="${x100}" y2="${yErr100}" stroke="#12b89a" stroke-width="1.8" stroke-dasharray="7 5"/>

      <!-- Pre-Commitment Hurdle Line & Crossover Vertical -->
      <line x1="${padL}" y1="${yHurdle}" x2="${padL + pw}" y2="${yHurdle}" stroke="#fcc16f" stroke-width="2" stroke-dasharray="5 4"/>
      <line x1="${xCross}" y1="${padT}" x2="${xCross}" y2="${padT + ph}" stroke="#e2556b" stroke-width="1.5" stroke-dasharray="3 4"/>

      <!-- Live Current State Operating Bar -->
      <line x1="${cx}" y1="${padT}" x2="${cx}" y2="${padT + ph}" stroke="#fcc16f" stroke-opacity="0.35" stroke-width="1.5"/>
      <line x1="${cx}" y1="${cyMax}" x2="${cx}" y2="${cyMin}" stroke="#fcc16f" stroke-width="6" stroke-linecap="round"/>
      <rect x="${cx - 6}" y="${cyMax - 6}" width="12" height="12" rx="3" fill="#5389f5" stroke="#fff" stroke-width="1.8"/>
      <rect x="${cx - 6}" y="${cyMin - 6}" width="12" height="12" rx="3" fill="#12b89a" stroke="#fff" stroke-width="1.8"/>
      <rect x="${cx - 5}" y="${cyErr - 5}" width="10" height="10" rx="2" fill="#e2556b" stroke="#fff" stroke-width="1.5"/>

      <!-- Labels -->
      <text x="${padL + pw - 10}" y="${padT + 18}" text-anchor="end" font-size="12" font-weight="800" fill="#12b89a">${isEn ? "APPROVAL REGION (ABOVE THRESHOLD)" : "ZONA LANJUT (DI ATAS AMBANG)"}</text>
      <text x="${padL + 10}" y="${padT + ph - 10}" font-size="12" font-weight="800" fill="#e2556b">${isEn ? "DEFERRAL REGION (REVERSAL RISK)" : "ZONA TUNDA (RISIKO BERBALIK)"}</text>
      <text x="${Math.min(padL + pw - 145, cx + 14)}" y="${Math.max(padT + 34, Math.min(padT + ph - 26, (cyMin + cyMax) / 2))}" font-size="12.5" font-weight="800" fill="${strongTxt}">
        ${isEn ? `Tracked ${fmtNum(rEff, 1)}%` : `Terlacak ${fmtNum(rEff, 1)}%`} (${fmtPp(dMin)} / ${fmtPp(dMax)} pp)
      </text>
      <text x="${padL + pw / 2}" y="${H - 10}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${strongTxt}">
        ${isEn ? "Combined Alumni Follow-Up Completeness (%)" : "Tingkat Kelengkapan Pelacakan Alumni Gabungan (%)"}
      </text>
      <text x="18" y="${padT + ph / 2}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${strongTxt}" transform="rotate(-90 18 ${padT + ph / 2})">
        ${isEn ? "Employment Gap (pp)" : "Selisih Keterserapan (poin)"}
      </text>
    `;
  }

  /* ==========================================================================
     5. SEAWEED TRADE SIMULATOR (#pasar) & RKAS COST CALCULATOR (#biaya)
     ========================================================================== */
  function updateTradeSimulator() {
    $("#slResale").value = state.resale;
    $("#outResale").textContent = fmtRp(state.resale);
    const recA = 1650000;
    const recB = 1605000 + 5 * state.resale;
    const diff = recB - recA;
    $("#valBuyerB").textContent = fmtRp(recB);

    const isEn = lang === "en";
    if (diff > 0) {
      $("#valTradeWinner").textContent = isEn ? `Buyer B leads by ${fmtRp(diff)}` : `Pembeli B unggul ${fmtRp(diff)}`;
    } else if (diff < 0) {
      $("#valTradeWinner").textContent = isEn ? `Buyer A leads by ${fmtRp(-diff)}` : `Pembeli A unggul ${fmtRp(-diff)}`;
    } else {
      $("#valTradeWinner").textContent = isEn ? "Exact Break-Even (Rp1,650,000)" : "Impas Tepat (Rp1.650.000)";
    }

    // Render Trade Crossover SVG
    const W = 520, H = 190, padL = 66, padR = 22, padT = 22, padB = 36;
    const pw = W - padL - padR, ph = H - padT - padB;
    const xOf = (p) => padL + (p / 18000) * pw;
    const yOf = (r) => padT + ((1710000 - r) / (1710000 - 1590000)) * ph;
    const gx = xOf(state.resale), gyB = yOf(recB), gyA = yOf(recA), xEven = xOf(9000);
    const txtC = isLight ? "#202842" : "#dce6ff";
    const gridC = isLight ? "#d4e0f7" : "#243560";

    $("#svgTrade").innerHTML = `
      <line x1="${padL}" y1="${gyA}" x2="${padL + pw}" y2="${gyA}" stroke="#5389f5" stroke-width="2.4" stroke-dasharray="6 4"/>
      <line x1="${xOf(0)}" y1="${yOf(1605000)}" x2="${xOf(18000)}" y2="${yOf(1695000)}" stroke="#12b89a" stroke-width="2.8"/>
      <line x1="${xEven}" y1="${padT}" x2="${xEven}" y2="${padT + ph}" stroke="${gridC}" stroke-width="1.5" stroke-dasharray="3 3"/>
      <rect x="${gx - 6}" y="${gyB - 6}" width="12" height="12" rx="3" fill="#fcc16f" stroke="#11192e" stroke-width="2"/>
      <text x="${padL + 6}" y="${gyA - 7}" font-size="11.5" font-weight="700" fill="#5389f5">${isEn ? "Buyer A Rp1.65M" : "Pembeli A Rp1,65 Juta"}</text>
      <text x="${xEven + 6}" y="${padT + ph - 8}" font-size="11" fill="${txtC}">${isEn ? "Break-even Rp9k/kg" : "Impas Rp9.000/kg"}</text>
      <text x="${padL}" y="${H - 9}" font-size="11" fill="${txtC}">Rp0</text>
      <text x="${padL + pw}" y="${H - 9}" text-anchor="end" font-size="11" fill="${txtC}">Rp18k/kg</text>
    `;
  }

  const COST_PRESETS = [
    [350000, 0, 500000],
    [250000, 0, 500000],
    [250000, 100000, 500000],
    [350000, 0, 750000],
    [250000, 0, 750000]
  ];

  function updateCostCalculator() {
    $("#slFee").value = state.fee;
    $("#slFare").value = state.fare;
    $("#slVisit").value = state.visit;

    $("#outFee").textContent = fmtRp(state.fee);
    $("#outFare").textContent = fmtRp(state.fare);
    $("#outVisit").textContent = fmtRp(state.visit);

    const schoolSpend = 14000000 + 40 * state.fee + 8 * state.visit;
    const familySpend = 40 * state.fare;
    const combined = schoolSpend + familySpend;
    const maxFee = (28000000 - 14000000 - 8 * state.visit) / 40;
    const netSaving = 32000000 - combined;

    $("#bigCombinedCost").textContent = fmtRp(combined);
    $("#valSchoolSpend").textContent = fmtRp(schoolSpend);
    $("#valFamilySpend").textContent = fmtRp(familySpend);
    $("#valMaxFee").textContent = fmtRp(maxFee);

    const isEn = lang === "en";
    if (netSaving > 0) {
      $("#valNetSaving").textContent = isEn ? `Net saving ${fmtRp(netSaving)}` : `Hemat bersih ${fmtRp(netSaving)}`;
    } else if (netSaving < 0) {
      $("#valNetSaving").textContent = isEn ? `Overrun ${fmtRp(-netSaving)}` : `Lebih mahal ${fmtRp(-netSaving)}`;
    } else {
      $("#valNetSaving").textContent = isEn ? "Zero net saving (Rp32M)" : "Penghematan bersih nol (Rp32 Juta)";
    }

    const overSchool = schoolSpend - 28000000;
    if (overSchool > 0) {
      $("#costVerdictLine").textContent = isEn
        ? `Combined school & family cost — exceeds school ceiling by ${fmtRp(overSchool)}`
        : `Total gabungan sekolah & keluarga — melampaui pagu sekolah sebesar ${fmtRp(overSchool)}`;
    } else if (familySpend > 0) {
      $("#costVerdictLine").textContent = isEn
        ? `Within school ceiling, but shifts ${fmtRp(familySpend)} onto student households`
        : `Sesuai pagu sekolah, tetapi memindahkan beban ${fmtRp(familySpend)} ke keluarga siswa`;
    } else {
      $("#costVerdictLine").textContent = isEn
        ? "Within Rp28M school ceiling with zero added household travel burden"
        : "Memenuhi pagu sekolah Rp28 juta tanpa tambahan beban ongkos keluarga";
    }

    $$("#costScenarioBtns button").forEach((b, idx) => {
      const p = COST_PRESETS[idx];
      b.classList.toggle("aktif", p[0] === state.fee && p[1] === state.fare && p[2] === state.visit);
    });

    // Render Cost-Transfer SVG Curve
    const W = 460, H = 185, padL = 56, padR = 20, padT = 20, padB = 34;
    const pw = W - padL - padR, ph = H - padT - padB;
    const xOf = (f) => padL + (f / 250000) * pw;
    const yOf = (m) => padT + ((40 - m) / (40 - 24)) * ph;
    const schM = schoolSpend / 1e6;
    const combEndM = (schoolSpend + 40 * 250000) / 1e6;
    const curX = xOf(state.fare), curY = yOf(combined / 1e6);
    const txtC = isLight ? "#202842" : "#dce6ff";

    $("#svgCostCurve").innerHTML = `
      <line x1="${padL}" y1="${yOf(32)}" x2="${padL + pw}" y2="${yOf(32)}" stroke="#fcc16f" stroke-width="1.8" stroke-dasharray="6 4"/>
      <line x1="${padL}" y1="${yOf(28)}" x2="${padL + pw}" y2="${yOf(28)}" stroke="#5389f5" stroke-width="1.8" stroke-dasharray="3 3"/>
      <line x1="${xOf(0)}" y1="${yOf(schM)}" x2="${xOf(250000)}" y2="${yOf(combEndM)}" stroke="#e2556b" stroke-width="2.8"/>
      <rect x="${curX - 6}" y="${curY - 6}" width="12" height="12" rx="3" fill="#fcc16f" stroke="#11192e" stroke-width="2"/>
      <text x="${padL + 6}" y="${yOf(32) - 6}" font-size="11" font-weight="700" fill="#fcc16f">${isEn ? "Original Rp32M" : "Awal Rp32 Juta"}</text>
      <text x="${padL + 6}" y="${yOf(28) + 14}" font-size="11" font-weight="700" fill="#5389f5">${isEn ? "Ceiling Rp28M" : "Pagu Rp28 Juta"}</text>
      <text x="${padL}" y="${H - 8}" font-size="10.8" fill="${txtC}">Rp0</text>
      <text x="${xOf(100000)}" y="${H - 8}" text-anchor="middle" font-size="10.8" fill="${txtC}">Rp100k</text>
      <text x="${padL + pw}" y="${H - 8}" text-anchor="end" font-size="10.8" fill="${txtC}">Rp250k</text>
    `;

    const L0 = 50 + 2.5 * state.oldYes, H0 = 70 - 2.5 * state.oldNo;
    const L1 = 60 + 2.5 * state.newYes;
    updateJointBanner(L1 - H0 - 2.5);
  }

  function updateJointBanner(dErr) {
    const schoolSpend = 14000000 + 40 * state.fee + 8 * state.visit;
    const familySpend = 40 * state.fare;
    const isEn = lang === "en";
    const el = $("#jointFinalBanner");
    if (!el) return;
    if (dErr <= state.hurdle) {
      el.textContent = isEn ? "DEFER EXPANSION — Verify untracked alumni first" : "TUNDA PERLUASAN — Verifikasi alumni belum terlacak";
      el.style.color = "var(--tolak)";
    } else if (schoolSpend > 28000000) {
      el.textContent = isEn ? "HOLD — Revise test fee to fit Rp28M ceiling" : "TAHAN — Sesuaikan tarif uji agar masuk pagu Rp28 juta";
      el.style.color = "var(--periksa)";
    } else if (familySpend >= 4000000) {
      el.textContent = isEn ? "HOLD — Savings shifted onto remote student families" : "TAHAN — Penghematan berpindah membebani keluarga siswa";
      el.style.color = "var(--periksa)";
    } else {
      el.textContent = isEn ? "PROCEED CONDITIONALLY — Publish written review date" : "LANJUT BERSYARAT — Umumkan jadwal evaluasi tertulis ke siswa";
      el.style.color = "var(--terima)";
    }
  }

  /* ==========================================================================
     6. 12-LAYER 3D CAD/DIORAMA INSTRUMENT + DUAL-PASS X-RAY PORTAL + SVG CALLOUTS
     ========================================================================== */
  let engine3d = null;

  function init3DEngine() {
    const T3 = window.T3;
    if (!T3) return;

    const canvasSolid = $("#canvasSolid");
    const canvasXray = $("#canvasXray");
    const rendererSolid = new T3.WebGLRenderer({ canvas: canvasSolid, antialias: true, alpha: true, preserveDrawingBuffer: true });
    const rendererXray = new T3.WebGLRenderer({ canvas: canvasXray, antialias: true, alpha: true, preserveDrawingBuffer: true });
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    rendererSolid.setPixelRatio(dpr);
    rendererXray.setPixelRatio(dpr);

    const sceneSolid = new T3.Scene();
    const sceneXray = new T3.Scene();
    const camera = new T3.OrthographicCamera(-6, 6, 4.5, -4.5, 0.1, 100);
    camera.position.set(0, 0, 24);

    // Lighting for Solid Scene
    const hemi = new T3.HemisphereLight(0xf6f9ff, 0x26355c, 2.05);
    const keyLight = new T3.DirectionalLight(0xfff5e4, 2.35);
    keyLight.position.set(-5, 9, 7);
    const rimLight = new T3.DirectionalLight(0x7be0d6, 1.45);
    rimLight.position.set(6, 4, -7);
    sceneSolid.add(hemi, keyLight, rimLight);

    const xrayLight = new T3.HemisphereLight(0x7ef9ff, 0x102544, 2.2);
    sceneXray.add(xrayLight);

    const rootSolid = new T3.Group();
    const rootXray = new T3.Group();
    sceneSolid.add(rootSolid);
    sceneXray.add(rootXray);

    // Create 12 paired sub-assembly groups
    const groupsSolid = [];
    const groupsXray = [];
    for (let i = 0; i < 12; i++) {
      const gs = new T3.Group();
      const gx = new T3.Group();
      rootSolid.add(gs);
      rootXray.add(gx);
      groupsSolid.push(gs);
      groupsXray.push(gx);
    }

    function addPartMesh(layerIdx, geo, hexColor, x, y, z, rx = 0, ry = 0, rz = 0, xrayHex = 0x5ce1e6, solidOpacity = 1) {
      const matS = new T3.MeshStandardMaterial({
        color: hexColor,
        roughness: 0.42,
        metalness: 0.08,
        side: T3.DoubleSide,
        transparent: solidOpacity < 1,
        opacity: solidOpacity
      });
      const ms = new T3.Mesh(geo, matS);
      ms.position.set(x, y, z);
      ms.rotation.set(rx, ry, rz);
      ms.userData.baseOpacity = solidOpacity;
      groupsSolid[layerIdx].add(ms);

      const matX = new T3.MeshBasicMaterial({
        color: xrayHex,
        wireframe: true,
        transparent: true,
        opacity: 0.58
      });
      const mx = new T3.Mesh(geo, matX);
      mx.position.set(x, y, z);
      mx.rotation.set(rx, ry, rz);
      groupsXray[layerIdx].add(mx);
      return { ms, mx };
    }

    const box = (li, col, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0, xcol = 0x5ce1e6, op = 1) =>
      addPartMesh(li, new T3.BoxGeometry(w, h, d), col, x, y, z, rx, ry, rz, xcol, op);
    const cyl = (li, col, x, y, z, rt, rb, h, seg = 48, rx = 0, ry = 0, rz = 0, xcol = 0x5ce1e6, op = 1) =>
      addPartMesh(li, new T3.CylinderGeometry(rt, rb, h, seg), col, x, y, z, rx, ry, rz, xcol, op);
    const tor = (li, col, x, y, z, r, tube, rx = Math.PI / 2, xcol = 0xfcc16f) =>
      addPartMesh(li, new T3.TorusGeometry(r, tube, 12, 96), col, x, y, z, rx, 0, 0, xcol, 1);

    // L01 (idx 0): RKAS Budget Plinth (96-tick machined ring)
    cyl(0, 0x1d2b52, 0, -0.44, 0, 3.55, 3.65, 0.30, 72, 0, 0, 0, 0x5389f5);
    tor(0, 0xfcc16f, 0, -0.28, 0, 3.58, 0.045, Math.PI / 2, 0xfcc16f);
    for (let k = 0; k < 48; k++) {
      const a = (k / 48) * Math.PI * 2;
      const major = k % 6 === 0;
      box(0, major ? 0xfcc16f : 0x7a93c9, Math.sin(a) * 3.63, -0.42, Math.cos(a) * 3.63, major ? 0.07 : 0.03, 0.20, 0.04, 0, a, 0, 0xfcc16f);
    }

    // L02 (idx 1): Basic Services Shield Core
    cyl(1, 0x127868, 0, -0.14, 0, 3.30, 3.36, 0.18, 64, 0, 0, 0, 0x12b89a);
    cyl(1, 0xeef5ff, 0, -0.02, 0, 3.12, 3.12, 0.06, 64, 0, 0, 0, 0x5ce1e6);

    // L03 (idx 2): Remote Village Travel Corridor & Moving Shuttles
    tor(2, 0x3866c8, 0, 0.08, 0, 3.24, 0.055, Math.PI / 2, 0x5389f5);
    tor(2, 0xd96b27, 0, 0.08, 0, 2.96, 0.05, Math.PI / 2, 0xfcc16f);
    const shuttles = [];
    for (let s = 0; s < 2; s++) {
      const rad = s === 0 ? 3.24 : 2.96;
      const pivS = new T3.Group();
      const pivX = new T3.Group();
      groupsSolid[2].add(pivS);
      groupsXray[2].add(pivX);
      const bodyGeo = new T3.BoxGeometry(0.46, 0.22, 0.24);
      const roofGeo = new T3.BoxGeometry(0.32, 0.06, 0.21);
      const m1 = new T3.Mesh(bodyGeo, new T3.MeshStandardMaterial({ color: s ? 0x12b89a : 0xfcc16f, roughness: 0.35 }));
      const m2 = new T3.Mesh(roofGeo, new T3.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 }));
      m1.position.set(0, 0.22, rad);
      m2.position.set(0, 0.36, rad);
      pivS.add(m1, m2);
      const x1 = new T3.Mesh(bodyGeo, new T3.MeshBasicMaterial({ color: 0xfcc16f, wireframe: true }));
      x1.position.set(0, 0.22, rad);
      pivX.add(x1);
      shuttles.push({ pivS, pivX, dir: s ? -1 : 1, offset: s * 2.1 });
    }

    // L04 (idx 3): Coastal Practice Pier
    for (let p = 0; p < 11; p++) {
      const px = -0.75 + p * 0.21;
      box(3, p % 2 ? 0xd9a15b : 0xf0c98d, px, 0.22, 0.96, 0.18, 0.08, 0.78, 0, 0, 0, 0xfcc16f);
      if (p % 3 === 0) {
        cyl(3, 0x2a3b63, px, 0.10, 0.64, 0.05, 0.05, 0.38, 16);
        cyl(3, 0x2a3b63, px, 0.10, 1.28, 0.05, 0.05, 0.38, 16);
      }
    }

    // L05 (idx 4): SMK Vocational Workshop Building
    box(4, 0x283862, -1.42, 0.12, -0.35, 1.92, 0.12, 1.32);
    box(4, 0xf4f7ff, -1.42, 0.62, -0.35, 1.76, 0.92, 1.18);
    // Pitched tropical roof
    box(4, 0xd95f38, -1.42, 1.22, -0.68, 1.98, 0.11, 0.86, -0.46, 0, 0, 0xfcc16f);
    box(4, 0xd95f38, -1.42, 1.22, -0.02, 1.98, 0.11, 0.86, 0.46, 0, 0, 0xfcc16f);
    // Windows & door
    box(4, 0x1d2c54, -1.42, 0.46, 0.25, 0.38, 0.68, 0.05);
    for (const wx of [-1.96, -0.88]) {
      box(4, 0x5389f5, wx, 0.62, 0.25, 0.36, 0.38, 0.05, 0, 0, 0, 0x5ce1e6);
    }
    // Flagpole
    cyl(4, 0xd8e4ff, -2.42, 0.92, 0.32, 0.025, 0.025, 1.75, 12);
    box(4, 0xe2556b, -2.18, 1.66, 0.32, 0.44, 0.13, 0.03);
    box(4, 0xffffff, -2.18, 1.53, 0.32, 0.44, 0.13, 0.03);

    // L06 (idx 5): Dual-Assessor Blind Grading Bench
    box(5, 0x263868, -0.95, 0.34, 0.72, 0.92, 0.32, 0.48);
    box(5, 0xfcc16f, -0.95, 0.53, 0.72, 0.98, 0.06, 0.54, 0, 0, 0, 0xfcc16f);
    box(5, 0x12b89a, -1.16, 0.62, 0.72, 0.26, 0.12, 0.26, 0, 0, 0, 0x12b89a);
    box(5, 0x5389f5, -0.74, 0.62, 0.72, 0.26, 0.12, 0.26, 0, 0, 0, 0x5ce1e6);

    // L07 (idx 6): Seaweed Drying Racks & Daiama Salt Plots
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 3; c++) {
        box(6, r % 2 ? 0x12b89a : 0xdbe9ff, -0.45 + c * 0.52, 0.16, -1.45 - r * 0.22, 0.42, 0.08, 0.15, 0, 0, 0, 0x12b89a);
      }
    }

    // L08 (idx 7): Buyer Cargo Sailboat & Sorted Bales
    const boatS = new T3.Group();
    const boatX = new T3.Group();
    groupsSolid[7].add(boatS);
    groupsXray[7].add(boatX);
    const hullShape = new T3.Shape();
    hullShape.moveTo(-1.15, 0.48);
    hullShape.lineTo(-0.78, 0.10);
    hullShape.lineTo(0.82, 0.10);
    hullShape.lineTo(1.25, 0.48);
    hullShape.closePath();
    const hullGeo = new T3.ExtrudeGeometry(hullShape, { depth: 0.58, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
    const mHull = new T3.Mesh(hullGeo, new T3.MeshStandardMaterial({ color: 0x223666, roughness: 0.45 }));
    mHull.position.set(1.48, 0, -0.75);
    boatS.add(mHull);
    const xHull = new T3.Mesh(hullGeo, new T3.MeshBasicMaterial({ color: 0x5ce1e6, wireframe: true }));
    xHull.position.set(1.48, 0, -0.75);
    boatX.add(xHull);

    const mastGeo = new T3.CylinderGeometry(0.038, 0.042, 2.15, 16);
    const mMast = new T3.Mesh(mastGeo, new T3.MeshStandardMaterial({ color: 0xfcc16f }));
    mMast.position.set(1.48, 1.45, -0.46);
    boatS.add(mMast);
    const xMast = new T3.Mesh(mastGeo, new T3.MeshBasicMaterial({ color: 0xfcc16f, wireframe: true }));
    xMast.position.set(1.48, 1.45, -0.46);
    boatX.add(xMast);

    const sailShape = new T3.Shape();
    sailShape.moveTo(0.06, 2.38);
    sailShape.lineTo(0.06, 0.68);
    sailShape.lineTo(1.02, 0.68);
    sailShape.closePath();
    const sailGeo = new T3.ExtrudeGeometry(sailShape, { depth: 0.05, bevelEnabled: false });
    const mSail = new T3.Mesh(sailGeo, new T3.MeshStandardMaterial({ color: 0xfcc16f, roughness: 0.5 }));
    mSail.position.set(1.48, 0, -0.48);
    boatS.add(mSail);
    const xSail = new T3.Mesh(sailGeo, new T3.MeshBasicMaterial({ color: 0xfcc16f, wireframe: true }));
    xSail.position.set(1.48, 0, -0.48);
    boatX.add(xSail);

    // Sorted cargo bales on deck
    for (let b = 0; b < 3; b++) {
      box(7, 0xd96b27, 0.18 + b * 0.34, 0.42, 0.95, 0.28, 0.26, 0.38, 0, 0, 0, 0xfcc16f);
    }

    // L09 (idx 8): 8 Teacher PKL Supervision Beacons
    for (let k = 0; k < 8; k++) {
      const ang = -0.6 + k * 0.42;
      const bx = Math.cos(ang) * 2.15, bz = Math.sin(ang) * 1.85;
      cyl(8, 0x243663, bx, 0.36, bz, 0.045, 0.055, 0.46, 14);
      cyl(8, 0xfcc16f, bx, 0.66, bz, 0.11, 0.11, 0.14, 16, 0, 0, 0, 0xfcc16f);
    }

    // L10 (idx 9): Joint Competency Assessment Hub
    cyl(9, 0x3866c8, -0.82, 0.75, -0.78, 0.68, 0.72, 0.14, 6, 0, 0, 0, 0x5389f5);
    cyl(9, 0xf2f6ff, -0.82, 0.98, -0.78, 0.56, 0.56, 0.32, 6, 0, 0, 0, 0x5ce1e6);
    cyl(9, 0xfcc16f, -0.82, 1.24, -0.78, 0.08, 0.64, 0.24, 6, 0, 0, 0, 0xfcc16f);

    // L11 (idx 10): Horowitz-Manski Nonresponse Prism (Translucent Cyan/Amber Core)
    const prismS = cyl(10, 0x5ce1e6, 0.32, 1.42, 0.12, 0.02, 0.64, 0.62, 4, 0, Math.PI / 4, 0, 0x5ce1e6, 0.78);
    const prismB = cyl(10, 0x12b89a, 0.32, 0.80, 0.12, 0.64, 0.02, 0.62, 4, 0, Math.PI / 4, 0, 0x12b89a, 0.78);
    tor(10, 0xfcc16f, 0.32, 1.11, 0.12, 0.82, 0.032, Math.PI / 2, 0xfcc16f);

    // L12 (idx 11): Pre-Commitment Decision Gate & Audit Seal
    cyl(11, 0x1c2b52, -0.25, 1.82, 0.0, 1.18, 1.24, 0.14, 32, 0, 0, 0, 0xfcc16f);
    tor(11, 0xfcc16f, -0.25, 1.90, 0.0, 1.20, 0.04, Math.PI / 2, 0xfcc16f);
    box(11, 0x12b89a, -0.58, 1.96, 0.0, 0.26, 0.12, 0.26, 0, 0, 0, 0x12b89a);
    box(11, 0xeba33f, -0.25, 1.96, 0.0, 0.26, 0.12, 0.26, 0, 0, 0, 0xfcc16f);
    box(11, 0xe2556b, 0.08, 1.96, 0.0, 0.26, 0.12, 0.26, 0, 0, 0, 0xe2556b);

    // Build 12 Clickable Callout Pill Buttons in #calloutLayer
    const calloutLayer = $("#calloutLayer");
    const pillEls = PARTS_DATA.map((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pil-komponen";
      btn.dataset.pid = p.id;
      btn.textContent = `${p.code} ${lang === "en" ? p.en_name : p.id_name}`;
      btn.onclick = (ev) => {
        ev.stopPropagation();
        selectPart(state.activePart === p.id ? -1 : p.id);
      };
      calloutLayer.appendChild(btn);
      return btn;
    });

    const stageEl = $("#stage3d");
    let stageW = 1280, stageH = 800;

    function resize() {
      stageW = stageEl.clientWidth || 1080;
      stageH = stageEl.clientHeight || 800;
      rendererSolid.setSize(stageW, stageH, false);
      rendererXray.setSize(stageW, stageH, false);
      updateCameraFrustum();
    }

    function updateCameraFrustum() {
      const aspect = stageW / Math.max(1, stageH);
      const expFrac = state.explode / 100;
      const baseH = isCinema916
        ? (6.45 + 1.35 * expFrac)
        : (aspect < 1.0 ? (4.8 + 1.3 * expFrac) : (4.05 + 1.25 * expFrac));
      const halfH = baseH / Math.max(0.55, state.zoom);
      const halfW = halfH * aspect;
      camera.left = -halfW;
      camera.right = halfW;
      camera.top = halfH;
      camera.bottom = -halfH;
      camera.updateProjectionMatrix();
    }

    window.addEventListener("resize", resize);
    resize();

    // Pointer Drag Orbit + X-Ray Lens Follow
    let dragStart = null;
    stageEl.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, input, a, aside, .kendali-bawah")) return;
      dragStart = { x: e.clientX, y: e.clientY, ry: state.rotY, rx: state.rotX };
      stageEl.setPointerCapture(e.pointerId);
    });
    stageEl.addEventListener("pointermove", (e) => {
      const rect = stageEl.getBoundingClientRect();
      if (!state.cinemaControlled && rect.width > 0 && rect.height > 0) {
        state.lensX = Math.max(0.12, Math.min(0.88, (e.clientX - rect.left) / rect.width));
        state.lensY = Math.max(0.16, Math.min(0.82, (e.clientY - rect.top) / rect.height));
      }
      if (dragStart) {
        state.rotY = dragStart.ry + (e.clientX - dragStart.x) * 0.009;
        state.rotX = Math.max(0.08, Math.min(0.85, dragStart.rx + (e.clientY - dragStart.y) * 0.007));
      }
    });
    stageEl.addEventListener("pointerup", () => { dragStart = null; });
    stageEl.addEventListener("pointercancel", () => { dragStart = null; });

    const tmpVec = new T3.Vector3();

    function renderFrame() {
      updateCameraFrustum();
      const exp = state.explode / 100;
      stageEl.classList.toggle("terurai", state.explode >= 36);

      // Smoothly position assembly in both 16:9 desktop and 9:16 portrait cinema
      const heroShiftX = (1 - exp) * (stageW > 900 && !isCinema916 ? 1.28 : 0.0);
      const baseY = isCinema916
        ? (-1.45 * (1 - exp) + 0.85 * exp)
        : (-0.15 * (1 - exp) + (state.activePart >= 0 ? 0.42 * exp : 0.05 * exp));
      rootSolid.position.set(heroShiftX, baseY, 0);
      rootXray.position.copy(rootSolid.position);

      rootSolid.rotation.set(state.rotX, state.rotY, 0);
      rootXray.rotation.copy(rootSolid.rotation);

      // Living motion driven deterministically by state.simTime
      const t = state.simTime;
      const boatBob = Math.sin(t * 1.9) * 0.06;
      boatS.position.y = boatBob;
      boatX.position.y = boatBob;
      for (const sh of shuttles) {
        const ang = sh.dir * (t * 0.48 + sh.offset);
        sh.pivS.rotation.y = ang;
        sh.pivX.rotation.y = ang;
      }
      groupsSolid[10].children.forEach((c, ci) => {
        if (ci < 2) c.rotation.y = Math.PI / 4 + t * 0.65;
      });
      groupsXray[10].children.forEach((c, ci) => {
        if (ci < 2) c.rotation.y = Math.PI / 4 + t * 0.65;
      });

      // Apply 12-layer explode offsets & spotlight dimming
      for (let i = 0; i < 12; i++) {
        const ev = PARTS_DATA[i].explode;
        groupsSolid[i].position.set(ev[0] * exp, ev[1] * exp, ev[2] * exp);
        groupsXray[i].position.copy(groupsSolid[i].position);

        const dimmed = state.activePart >= 0 && state.activePart !== i;
        groupsSolid[i].traverse((obj) => {
          if (obj.material && obj.userData.baseOpacity !== undefined) {
            const targetOp = dimmed ? 0.22 : obj.userData.baseOpacity;
            if (Math.abs(obj.material.opacity - targetOp) > 0.01) {
              obj.material.transparent = targetOp < 0.999;
              obj.material.opacity = targetOp;
              obj.material.depthWrite = targetOp > 0.5;
              obj.material.needsUpdate = true;
            }
          }
        });
      }

      rendererSolid.render(sceneSolid, camera);
      rendererXray.render(sceneXray, camera);

      // Update X-Ray Portal Position & Closest Component Badge
      const lxPx = state.lensX * stageW;
      const lyPx = state.lensY * stageH;
      const showLens = state.xrayOn && state.explode < 85;
      const effR = showLens ? state.lensR : 0;
      const xrayLayer = $("#lapis-xray");
      const xrayRing = $("#xrayRing");
      xrayLayer.style.setProperty("--lx", `${lxPx.toFixed(1)}px`);
      xrayLayer.style.setProperty("--ly", `${lyPx.toFixed(1)}px`);
      xrayLayer.style.setProperty("--lr", `${effR}px`);
      xrayRing.style.setProperty("--lx", `${lxPx.toFixed(1)}px`);
      xrayRing.style.setProperty("--ly", `${lyPx.toFixed(1)}px`);
      xrayRing.style.setProperty("--lr", `${state.lensR}px`);
      xrayRing.classList.toggle("sembunyi", !showLens);

      // Project all 12 3D component anchor points to 2D screen coordinates
      rootSolid.updateMatrixWorld(true);
      const projected = PARTS_DATA.map((p, idx) => {
        const a = p.anchor;
        tmpVec.set(a[0], a[1], a[2]);
        groupsSolid[idx].localToWorld(tmpVec);
        tmpVec.project(camera);
        return {
          id: idx,
          side: p.side,
          sx: (tmpVec.x * 0.5 + 0.5) * stageW,
          sy: (-tmpVec.y * 0.5 + 0.5) * stageH
        };
      });

      if (showLens) {
        let bestId = 10, bestDist = Infinity;
        for (const pt of projected) {
          const d = Math.hypot(pt.sx - lxPx, pt.sy - lyPx);
          if (d < bestDist) { bestDist = d; bestId = pt.id; }
        }
        const bp = PARTS_DATA[bestId];
        $("#xrayBadge").textContent = `${bp.code} — ${lang === "en" ? bp.en_name : bp.id_name}`;
      }

      // Draw 12 Non-Crossing Orthogonal SVG Leader Lines when exploded
      const leaderSvg = $("#leaderSvg");
      leaderSvg.setAttribute("viewBox", `0 0 ${stageW} ${stageH}`);
      if (state.explode >= 36) {
        const leftPts = projected.filter((p) => p.side === "L").sort((a, b) => a.sy - b.sy);
        const rightPts = projected.filter((p) => p.side === "R").sort((a, b) => a.sy - b.sy);

        const topY = isCinema916 ? 132 : 112;
        const botY = isCinema916
          ? (state.activePart >= 0 ? stageH - 430 : stageH - 170)
          : (state.activePart >= 0 ? stageH - 275 : stageH - 115);
        const spanY = Math.max(220, botY - topY);
        const marginX = isCinema916 ? 26 : Math.max(22, Math.min(64, stageW * 0.038));

        let paths = "";
        const placeSide = (arr, isLeft) => {
          arr.forEach((pt, slotIdx) => {
            const py = topY + (spanY * slotIdx) / Math.max(1, arr.length - 1);
            const btn = pillEls[pt.id];
            btn.classList.toggle("aktif", state.activePart === pt.id);
            if (isLeft) {
              btn.style.left = `${marginX}px`;
              btn.style.right = "auto";
            } else {
              btn.style.right = `${marginX}px`;
              btn.style.left = "auto";
            }
            btn.style.top = `${py.toFixed(1)}px`;

            const pillW = btn.offsetWidth || 210;
            const startX = isLeft ? marginX + pillW + 6 : stageW - marginX - pillW - 6;
            const elbowX = isLeft
              ? Math.min(pt.sx - 18, startX + 34)
              : Math.max(pt.sx + 18, startX - 34);
            const isAct = state.activePart === pt.id;
            const stroke = isAct
              ? "#fcc16f"
              : (isLight ? "rgba(32,40,66,0.62)" : "rgba(191,208,242,0.62)");
            const sw = isAct ? 2.4 : 1.45;
            paths += `<path d="M ${startX.toFixed(1)} ${py.toFixed(1)} L ${elbowX.toFixed(1)} ${py.toFixed(1)} L ${pt.sx.toFixed(1)} ${pt.sy.toFixed(1)}" fill="none" stroke="${stroke}" stroke-width="${sw}"/>`;
            paths += `<rect x="${(pt.sx - 4.5).toFixed(1)}" y="${(pt.sy - 4.5).toFixed(1)}" width="9" height="9" rx="2" fill="#fcc16f" stroke="#10182b" stroke-width="1.6"/>`;
          });
        };

        placeSide(leftPts, true);
        placeSide(rightPts, false);
        leaderSvg.innerHTML = paths;
      } else {
        leaderSvg.innerHTML = "";
      }
    }

    let lastWall = performance.now();
    function loop(now) {
      requestAnimationFrame(loop);
      if (state.cinemaControlled) return;
      const dt = Math.min(0.05, (now - lastWall) / 1000);
      lastWall = now;
      state.simTime += dt;
      if (state.autoRotate) {
        state.rotY += dt * 0.42;
      }
      renderFrame();
    }
    requestAnimationFrame(loop);

    engine3d = { renderFrame, resize, pillEls };
  }

  function selectPart(pid) {
    state.activePart = pid;
    const card = $("#specCard");
    if (pid < 0 || pid >= PARTS_DATA.length) {
      card.hidden = true;
    } else {
      const p = PARTS_DATA[pid];
      const isEn = lang === "en";
      card.hidden = false;
      $("#specCode").textContent = `${p.code} — ${isEn ? p.en_cat : p.id_cat}`;
      $("#specTitle").textContent = isEn ? p.en_name : p.id_name;
      $("#specBody").textContent = isEn ? p.en_desc : p.id_desc;
      $("#specParam").textContent = isEn ? p.en_param : p.id_param;
      $("#specReverse").textContent = isEn ? p.en_rev : p.id_rev;
      $("#specOwner").textContent = isEn ? p.en_owner : p.id_owner;
      $("#specRisk").textContent = isEn ? p.en_risk : p.id_risk;
    }
    if (engine3d) engine3d.renderFrame();
  }

  /* ==========================================================================
     7. LANGUAGE, THEME, TOUR & EVENT WIRING
     ========================================================================== */
  function applyLanguageAndTheme() {
    document.documentElement.lang = lang;
    document.documentElement.classList.toggle("light", isLight);
    document.title = tStr("title");

    $$("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      el.textContent = tStr(k);
    });

    $("#btnLang").textContent = lang === "en" ? "ID" : "EN";
    $("#btnTheme").textContent = isLight ? tStr("theme_to_dark") : tStr("theme_to_light");
    $("#btnAutoRotate").textContent = state.autoRotate ? tStr("dock_pause") : tStr("dock_rotate");

    $("#footerTeam").innerHTML = lang === "en"
      ? "Putra Pangeran Jeremia (Education Administration) | Bimo Satrio (Computer Engineering) | Ivan Fadhila (Management)<br>Universitas Brawijaya — Malang, East Java"
      : "Putra Pangeran Jeremia (Ilmu Administrasi Pendidikan) | Bimo Satrio (Teknik Komputer) | Ivan Fadhila (Manajemen)<br>Universitas Brawijaya — Malang, Jawa Timur";

    if (engine3d) {
      engine3d.pillEls.forEach((btn, i) => {
        const p = PARTS_DATA[i];
        btn.textContent = `${p.code} ${lang === "en" ? p.en_name : p.id_name}`;
      });
    }

    renderBreakdownCards();
    renderMonochromeFlowchart();
    renderBenchmarks();
    renderRoadmap();
    buildMatrix81();
    selectPart(state.activePart);
    updateDemoWorkbench();
    updateTradeSimulator();
    updateCostCalculator();
    if (state.tourIdx >= 0) renderTourStep();
    if (engine3d) engine3d.renderFrame();
  }

  function renderTourStep() {
    const dock = $("#tourDock");
    if (state.tourIdx < 0 || state.tourIdx >= TOUR_STEPS.length) {
      dock.hidden = true;
      return;
    }
    dock.hidden = false;
    const st = TOUR_STEPS[state.tourIdx];
    const isEn = lang === "en";
    $("#tourCounter").textContent = `${state.tourIdx + 1} / ${TOUR_STEPS.length}`;
    $("#tourTitle").textContent = isEn ? st.en_t : st.id_t;
    $("#tourText").textContent = isEn ? st.en_d : st.id_d;
    $("#tourSegments").innerHTML = TOUR_STEPS.map((_, i) => `<i class="${i <= state.tourIdx ? "selesai" : ""}"></i>`).join("");

    if (st.exp !== undefined) {
      state.explode = st.exp;
      $("#sliderExplode").value = st.exp;
      $("#outExplode").textContent = st.exp + "%";
    }
    if (st.xray !== undefined) {
      state.xrayOn = st.xray;
      $("#btnToggleXray").classList.toggle("aktif", state.xrayOn);
    }
    if (st.part !== undefined) selectPart(st.part);
    if (st.flow !== undefined) { state.flowGate = st.flow; renderMonochromeFlowchart(); }
    if (st.tab) setDemoTab(st.tab);
    if (st.preset) applyDemoPreset(st.preset);
    if (st.resale !== undefined) { state.resale = st.resale; updateTradeSimulator(); }
    if (st.cidx !== undefined) {
      const cp = COST_PRESETS[st.cidx];
      state.fee = cp[0]; state.fare = cp[1]; state.visit = cp[2];
      updateCostCalculator();
    }
    const target = $(st.sec);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }

  function setDemoTab(tab) {
    state.demoTab = tab;
    const isCurve = tab === "curve";
    $("#bodeChartWrap").hidden = !isCurve;
    $("#matrix81Wrap").hidden = isCurve;
    $("#tabCurveBtn").classList.toggle("aktif", isCurve);
    $("#tabMatrixBtn").classList.toggle("aktif", !isCurve);
  }

  function applyDemoPreset(name) {
    $$("#demoPresets button").forEach((b) => b.classList.toggle("aktif", b.dataset.preset === name));
    if (name === "base") { state.oldNo = 0; state.newYes = 0; state.oldYes = 0; state.newNo = 0; state.hurdle = 0; }
    else if (name === "v5") { state.oldNo = 5; state.newYes = 0; state.oldYes = 0; state.newNo = 0; state.hurdle = 0; }
    else if (name === "v6") { state.oldNo = 6; state.newYes = 0; state.oldYes = 0; state.newNo = 0; state.hurdle = 0; }
    else if (name === "v8") { state.oldNo = 5; state.newYes = 3; state.oldYes = 0; state.newNo = 0; state.hurdle = 5; }
    else if (name === "rev") { state.oldNo = 0; state.newYes = 0; state.oldYes = 8; state.newNo = 8; state.hurdle = 0; }
    updateDemoWorkbench();
  }

  function wireControls() {
    $("#btnLang").onclick = () => {
      lang = lang === "en" ? "id" : "en";
      applyLanguageAndTheme();
    };
    $("#btnTheme").onclick = () => {
      isLight = !isLight;
      applyLanguageAndTheme();
    };

    $("#btnExplodeHero").onclick = () => {
      state.explode = 100;
      $("#sliderExplode").value = 100;
      $("#outExplode").textContent = "100%";
      selectPart(10);
    };
    $("#sliderExplode").oninput = (e) => {
      state.explode = Number(e.target.value);
      $("#outExplode").textContent = state.explode + "%";
      if (state.explode < 36 && state.activePart >= 0) selectPart(-1);
      if (engine3d) engine3d.renderFrame();
    };
    $("#btnAutoRotate").onclick = () => {
      state.autoRotate = !state.autoRotate;
      $("#btnAutoRotate").classList.toggle("aktif", state.autoRotate);
      $("#btnAutoRotate").textContent = state.autoRotate ? tStr("dock_pause") : tStr("dock_rotate");
    };
    $("#btnToggleXray").onclick = () => {
      state.xrayOn = !state.xrayOn;
      $("#btnToggleXray").classList.toggle("aktif", state.xrayOn);
      if (engine3d) engine3d.renderFrame();
    };
    $("#btnZoomIn").onclick = () => { state.zoom = Math.min(1.55, state.zoom + 0.12); if (engine3d) engine3d.renderFrame(); };
    $("#btnZoomOut").onclick = () => { state.zoom = Math.max(0.68, state.zoom - 0.12); if (engine3d) engine3d.renderFrame(); };
    $("#btnReset3d").onclick = () => {
      state.explode = 0; state.rotY = -0.36; state.rotX = 0.34; state.zoom = 1.0;
      state.autoRotate = false; state.xrayOn = true;
      $("#sliderExplode").value = 0;
      $("#outExplode").textContent = "0%";
      $("#btnAutoRotate").classList.remove("aktif");
      $("#btnAutoRotate").textContent = tStr("dock_rotate");
      $("#btnToggleXray").classList.add("aktif");
      selectPart(-1);
    };
    $("#btnCloseSpec").onclick = () => selectPart(-1);

    // Curtain slider
    $("#sliderCurtain").oninput = (e) => {
      $("#curtainBox").style.setProperty("--b", e.target.value + "%");
    };

    // Workbench presets & sliders
    $$("#demoPresets button").forEach((b) => {
      b.onclick = () => applyDemoPreset(b.dataset.preset);
    });
    $("#tabCurveBtn").onclick = () => setDemoTab("curve");
    $("#tabMatrixBtn").onclick = () => setDemoTab("matrix");

    for (const [id, key] of [["#slOldNo", "oldNo"], ["#slNewYes", "newYes"], ["#slOldYes", "oldYes"], ["#slNewNo", "newNo"], ["#slHurdle", "hurdle"]]) {
      $(id).oninput = (e) => {
        state[key] = Number(e.target.value);
        $$("#demoPresets button").forEach((b) => b.classList.remove("aktif"));
        updateDemoWorkbench();
      };
    }

    // Trade controls
    $("#slResale").oninput = (e) => { state.resale = Number(e.target.value); updateTradeSimulator(); };
    $("#btnTradeZero").onclick = () => { state.resale = 0; updateTradeSimulator(); };
    $("#btnTradeEven").onclick = () => { state.resale = 9000; updateTradeSimulator(); };
    $("#btnTradeHigh").onclick = () => { state.resale = 15000; updateTradeSimulator(); };

    // Publication figure tabs
    $$("#figTabs button").forEach((b, idx) => {
      b.onclick = () => {
        $$("#figTabs button").forEach((x) => x.classList.remove("aktif"));
        b.classList.add("aktif");
        $("#pubFigImg").src = "assets/" + b.dataset.fig;
        $("#pubFigCap").textContent = tStr("fig_cap" + (idx + 1));
      };
    });

    // Cost calculator controls
    $$("#costScenarioBtns button").forEach((b) => {
      b.onclick = () => {
        const cp = COST_PRESETS[Number(b.dataset.cidx)];
        state.fee = cp[0]; state.fare = cp[1]; state.visit = cp[2];
        updateCostCalculator();
      };
    });
    $("#slFee").oninput = (e) => { state.fee = Number(e.target.value); updateCostCalculator(); };
    $("#slFare").oninput = (e) => { state.fare = Number(e.target.value); updateCostCalculator(); };
    $("#slVisit").oninput = (e) => { state.visit = Number(e.target.value); updateCostCalculator(); };

    // Download RKAS Decision Worksheet
    $("#btnDownloadSheet").onclick = () => {
      const isEn = lang === "en";
      const lines = [
        isEn ? "TITIAN KERJA — RKAS Conditional Decision Worksheet" : "TITIAN KERJA — Lembar Keputusan Rapat RKAS",
        isEn ? "Synthetic simulation calibrated to Ministerial Regulation 8/2026" : "Simulasi skenario mengacu pada Permendikdasmen Nomor 8 Tahun 2026",
        "------------------------------------------------------------",
        `${isEn ? "Earlier Cohort Bounds" : "Rentang Angkatan Awal"}: ${$("#valRange0").textContent}`,
        `${isEn ? "Pilot Cohort Bounds" : "Rentang Angkatan Uji Coba"}: ${$("#valRange1").textContent}`,
        `${isEn ? "Full-Cohort Difference" : "Selisih Seluruh Lulusan"}: ${$("#verdictBounds").textContent}`,
        `${isEn ? "1-Error Margin" : "Uji Satu Salah Catat"}: ${$("#needleLabel").textContent}`,
        `${isEn ? "School Spend" : "Belanja Sekolah"}: ${$("#valSchoolSpend").textContent}`,
        `${isEn ? "Extra Household Travel" : "Tambahan Beban Keluarga"}: ${$("#valFamilySpend").textContent}`,
        `${isEn ? "Integrated Verdict" : "Putusan Rapat"}: ${$("#jointFinalBanner").textContent}`,
        "------------------------------------------------------------",
        isEn ? "Suspected barrier: ___________________________" : "Dugaan hambatan utama: _______________________",
        isEn ? "Pre-committed reversal evidence: _____________" : "Bukti pembalik yang disepakati: ______________",
        isEn ? "Verification owner & review date: ____________" : "Penanggung jawab & tanggal tinjau: ___________"
      ];
      const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "Titian-Kerja-RKAS-Decision.txt";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    };

    // Tour controls
    $("#btnStartTour").onclick = () => { state.tourIdx = 0; renderTourStep(); };
    $("#tourPrev").onclick = () => { state.tourIdx = Math.max(0, state.tourIdx - 1); renderTourStep(); };
    $("#tourNext").onclick = () => {
      if (state.tourIdx < TOUR_STEPS.length - 1) { state.tourIdx++; renderTourStep(); }
      else { state.tourIdx = -1; renderTourStep(); }
    };
    $("#tourExit").onclick = () => { state.tourIdx = -1; renderTourStep(); };

    // Scroll progress & active nav pill
    const sections = ["#alat", "#rincian", "#alur", "#demo", "#pasar", "#biaya"];
    window.addEventListener("scroll", () => {
      const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      document.documentElement.style.setProperty("--gulir", (window.scrollY / maxS).toFixed(4));
      let bestId = "#alat";
      for (const sid of sections) {
        const el = $(sid);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) bestId = sid;
      }
      $$("#mainNav a").forEach((a) => a.classList.toggle("aktif", a.getAttribute("href") === bestId));
    }, { passive: true });
  }

  /* ==========================================================================
     8. DETERMINISTIC FRAME-EXACT CINEMA API FOR 60 FPS VIDEO RENDERING
     ========================================================================== */
  window.TITIAN_CINEMA = {
    enable() {
      state.cinemaControlled = true;
    },
    setFrame(cfg) {
      state.cinemaControlled = true;
      document.documentElement.classList.add("cinema-controlled");
      if (cfg.simTime !== undefined) state.simTime = cfg.simTime;
      if (cfg.rotY !== undefined) state.rotY = cfg.rotY;
      if (cfg.rotX !== undefined) state.rotX = cfg.rotX;
      if (cfg.zoom !== undefined) state.zoom = cfg.zoom;
      if (cfg.explode !== undefined) {
        state.explode = cfg.explode;
        $("#sliderExplode").value = Math.round(cfg.explode);
        $("#outExplode").textContent = Math.round(cfg.explode) + "%";
      }
      if (cfg.xrayOn !== undefined) {
        state.xrayOn = cfg.xrayOn;
        $("#btnToggleXray").classList.toggle("aktif", state.xrayOn);
      }
      if (cfg.lensX !== undefined) state.lensX = cfg.lensX;
      if (cfg.lensY !== undefined) state.lensY = cfg.lensY;
      if (cfg.lensR !== undefined) state.lensR = cfg.lensR;
      if (cfg.activePart !== undefined && cfg.activePart !== state.activePart) {
        selectPart(cfg.activePart);
      }
      if (cfg.curtain !== undefined) {
        $("#sliderCurtain").value = cfg.curtain;
        $("#curtainBox").style.setProperty("--b", cfg.curtain.toFixed(1) + "%");
      }
      if (cfg.flowGate !== undefined && cfg.flowGate !== state.flowGate) {
        state.flowGate = cfg.flowGate;
        renderMonochromeFlowchart();
      }
      if (cfg.demoTab && cfg.demoTab !== state.demoTab) {
        setDemoTab(cfg.demoTab);
      }
      if (cfg.demo) {
        state.oldNo = cfg.demo.oldNo ?? state.oldNo;
        state.newYes = cfg.demo.newYes ?? state.newYes;
        state.oldYes = cfg.demo.oldYes ?? state.oldYes;
        state.newNo = cfg.demo.newNo ?? state.newNo;
        state.hurdle = cfg.demo.hurdle ?? state.hurdle;
        updateDemoWorkbench();
      }
      if (cfg.matrixPick !== undefined && cfg.matrixPick !== state.matrixPick) {
        const btns = $$("#matrixGrid .sel-m");
        if (btns[cfg.matrixPick]) btns[cfg.matrixPick].click();
      }
      if (cfg.resale !== undefined) {
        state.resale = cfg.resale;
        updateTradeSimulator();
      }
      if (cfg.cost) {
        state.fee = cfg.cost.fee ?? state.fee;
        state.fare = cfg.cost.fare ?? state.fare;
        state.visit = cfg.cost.visit ?? state.visit;
        updateCostCalculator();
      }
      if (cfg.scrollY !== undefined) {
        window.scrollTo(0, cfg.scrollY);
        const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        document.documentElement.style.setProperty("--gulir", (cfg.scrollY / maxS).toFixed(4));
      }
      if (engine3d) engine3d.renderFrame();
    },
    getSectionTops() {
      const ids = ["alat", "rincian", "alur", "demo", "pasar", "biaya", "langkah"];
      const out = {};
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) out[id] = el.offsetTop;
      }
      out.maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      return out;
    }
  };

  /* Boot */
  wireControls();
  init3DEngine();
  applyLanguageAndTheme();
})();
