---
id: "finsight"
title: "FinSight: Customer Segmentation and Transaction Monitoring"
category: "Financial Analytics"
period: "2026"
formulaBadge: "ETL and clustering"
tags: ["ETL", "K-means", "Streamlit", "Python", "UMAP", "Customer segmentation"]
demoUrl: "https://finsight-dashboard-monitoring.streamlit.app"

artifacts:
  paper: "Finsight - Project Brief .pdf"
  r_report: ""
  poster: ""
  slides: "FinSight-Presentation.pdf"
  notebooks: []
  datasets: []
  cover_image: "Thumbnail DBS Finsight.png"
  extra:
    - label: "User Guide"
      file: "FinSight - Product User Guide.pdf"

gallery:
  - "/artifacts/finsight/Dashboard docum finsight-dashboard-monitoring.streamlit.app.png"
  - "/artifacts/finsight/Thumbnail DBS Finsight.png"

portfolio: {"spotlightOrder": 3, "status": {"en": "Team capstone", "id": "Proyek akhir tim"}, "summary": {"en": "Three spending patterns across 500 customer profiles", "id": "Tiga pola pengeluaran dari 500 profil nasabah"}, "competencyIds": ["etl", "bi", "ml"], "contribution": {"en": "I cleaned the financial data, built the ETL pipeline, and worked on clustering and dashboard development.", "id": "Saya membersihkan data keuangan, membangun pipeline ETL, serta mengerjakan clustering dan pengembangan dashboard."}, "teamContribution": {"en": "Other team members worked on the web application, AI components, and additional analyses.", "id": "Anggota tim lainnya mengerjakan aplikasi web, komponen AI, dan analisis tambahan."}, "problem": {"en": "A total transaction value can hide differences between customers. The team needed a consistent transaction history for each profile before comparing spending patterns.", "id": "Total nilai transaksi dapat menyamarkan perbedaan antarnasabah. Tim perlu menyusun riwayat transaksi yang konsisten untuk tiap profil sebelum membandingkan pola pengeluaran."}, "methodology": {"en": "The team used K-means to group similar customer profiles. A two-dimensional UMAP projection shows how the groups overlap. The Streamlit dashboard puts the segment distribution alongside transaction totals.", "id": "Tim menggunakan K-means untuk mengelompokkan profil nasabah yang serupa. Proyeksi UMAP dua dimensi memperlihatkan seberapa jauh kelompok saling tumpang tindih. Dashboard Streamlit menyandingkan distribusi segmen dengan total transaksi."}, "results": {"en": "The dashboard summarizes 150,273 transactions across 500 customer profiles and displays three spending segments.", "id": "Dashboard merangkum 150.273 transaksi dari 500 profil nasabah dan menampilkan tiga segmen pengeluaran."}, "limitations": {"en": "We did not evaluate how the dashboard would perform in day-to-day financial operations.", "id": "Kami belum mengevaluasi penggunaan dashboard dalam kegiatan operasional sehari-hari."}, "image": "/images/project-covers/finsight.webp", "interpretation": {"en": "The selected clustering run had a silhouette score of 0.6122. This statistic compares how closely each profile resembles its own group versus the nearest alternative. The plot helps inspect separation, while the dashboard shows the relative size of each group.", "id": "Hasil pengelompokan terpilih memiliki skor silhouette 0,6122. Skor ini membandingkan kedekatan setiap profil dengan kelompoknya sendiri dan kelompok alternatif terdekat. Grafik membantu menilai pemisahan kelompok, sedangkan dashboard menunjukkan proporsi tiap segmen."}, "figures": [{"file": "figure-1.webp", "en": "FinSight admin dashboard", "id": "Dashboard administrator FinSight"}, {"file": "figure-2.webp", "en": "Customer groups projected with UMAP", "id": "Proyeksi kelompok nasabah dengan UMAP"}, {"file": "gallery-2.jpg", "en": "Distribution of customer and transaction features", "id": "Distribusi fitur nasabah dan transaksi"}]}
---

# FinSight: Financial Risk & KPI Intelligence Platform
> *Platform Intelijen Finansial, Manajemen Risiko Likuiditas, dan Pemantauan KPI Interaktif*

---

## 🇬🇧 English Version

### 📌 Executive Summary
- **Objective**: Develop an enterprise-grade financial risk monitoring and KPI intelligence platform designed for corporate treasurers, SMEs, and financial analysts.
- **Methodology**: Engineered automated financial data ingestion pipelines, dynamic volatility estimation, Sharpe ratio risk grading, and multi-scenario liquidity stress-testing in Streamlit.
- **Key Outcome**: Delivered a multi-page interactive executive analytics dashboard with automated early-warning alerts for working capital distress and investment portfolio variance.
- **Deliverables**: Live web platform, executive presentation slide deck, comprehensive product user guide, and project technical brief.

### 1. Background & Problem Statement
Small-to-medium enterprises (SMEs) and financial analysts frequently rely on static, fragmented spreadsheets for cash flow forecasting and risk assessment. These legacy workflows lack real-time risk grading, dynamic liquidity sensitivity analysis, and automated KPI alert mechanisms, increasing vulnerability to market shocks and working capital insolvency.

### 2. Urgency
Rapid macroeconomic interest rate shifts and supply chain volatility demand proactive risk monitoring. Businesses without automated financial intelligence risk delayed decision-making during liquidity crunches.

### 3. Data Collection & Source

Financial records prepared for the FinSight capstone dashboard.

### 4. Methodology
1. **Financial Health Scoring**: Developed rule-based and ratio-based algorithmic scoring to classify liquidity risk into actionable tiers (Low, Moderate, High Risk).
2. **Dynamic Volatility & Portfolio Risk**: Modeled rolling Sharpe ratios and asset drawdowns for investment portfolio oversight.
3. **Interactive Scenario Modeling**: Implemented parametric sensitivity sliders enabling users to stress-test revenue shocks against fixed cost obligations.
4. **Streamlit Multi-Page UI**: Architected dedicated modules for Financial Summary, Cash Flow Analytics, Risk Grade Classification, and Executive KPI Reporting.

### 5. Results & Business Impact
- **Decision Speed**: Enabled instantaneous financial ratio diagnosis and risk categorization without manual spreadsheet formula maintenance.
- **Executive Clarity**: Provided non-technical C-suite stakeholders with intuitive visual risk radars and exportable presentation-ready reporting suites.

### 6. Artifacts & Deliverables
- 🚀 **Live Monitoring Platform**: [https://finsight-dashboard-monitoring.streamlit.app](https://finsight-dashboard-monitoring.streamlit.app)
- 📑 **Executive Presentation (PDF)**: `FinSight-Presentation.pdf`
- 📄 **Project Technical Brief (PDF)**: `Finsight - Project Brief .pdf`
- 📘 **Product User Guide (PDF)**: `FinSight - Product User Guide.pdf`

---

## 🇮🇩 Versi Bahasa Indonesia

### 📌 Ringkasan Eksekutif
- **Tujuan**: Membangun platform intelijen finansial dan pemantauan risiko likuiditas tingkat *enterprise* untuk analis keuangan, manajemen perusahaan, dan UMKM.
- **Metodologi**: Mengembangkan *pipeline* otomatisasi data keuangan, estimasi volatilitas dinamis, klasifikasi risiko berbasis Sharpe Ratio, serta simulasi *stress-testing* likuiditas interaktif di Streamlit.
- **Hasil Utama**: Menghasilkan dasbor eksekutif multi-halaman dengan sistem peringatan dini otomatis untuk potensi krisis modal kerja dan deviasi portofolio investasi.
- **Luaran Proyek**: Aplikasi dasbor *live*, dokumen presentasi eksekutif, panduan pengguna (*user guide*), dan ringkasan teknis proyek.

### 1. Latar Belakang & Masalah
Banyak perusahaan dan pelaku usaha masih mengandalkan file Excel statis yang terpisah-pisah untuk memproyeksikan arus kas dan menilai risiko keuangan. Alur kerja manual ini tidak memiliki penilaian risiko *real-time*, analisis sensitivitas likuiditas dinamis, dan sistem peringatan KPI otomatis, sehingga rentan terhadap guncangan pasar dan kebangkrutan modal kerja.

### 2. Urgensi
Perubahan suku bunga makroekonomi dan volatilitas pasar menuntut pemantauan risiko yang proaktif. Organisasi tanpa sistem intelijen keuangan otomatis berisiko terlambat mengambil keputusan krusial saat terjadi krisis likuiditas.

### 3. Pengumpulan Data & Sumber
- **Sumber Data**: Laporan posisi keuangan (neraca), laporan laba rugi, arus kas perusahaan, serta data historis pasar.
- **Metrik Keuangan**: Rasio Lancar (*Current Ratio*), Rasio Cepat (*Quick Ratio*), *Debt-to-Equity* (D/E), margin arus kas operasional, *Value at Risk* (VaR), dan *Sharpe Ratio*.
- **Pemrosesan Data**: *Pipeline* Python untuk standarisasi, validasi data, dan agregasi deret waktu finansial.

### 4. Metodologi
1. **Skoring Kesehatan Finansial**: Membangun algoritma penentuan tingkat risiko likuiditas ke dalam kategori terukur (*Low*, *Moderate*, *High Risk*).
2. **Volatilitas Dinamis & Risiko Portofolio**: Memodelkan rasio Sharpe bergulir dan *maximum drawdown* untuk pemantauan aset investasi.
3. **Simulasi Skenario Interaktif**: Fitur *stress-test* parameter dinamis untuk menguji ketahanan kas terhadap penurunan pendapatan vs beban tetap.
4. **Arsitektur Dasbor Streamlit**: Modul terstruktur mencakup *Executive Summary*, *Cash Flow Breakdown*, *Risk Radar*, dan *Interactive KPI Forecasting*.

### 5. Hasil & Dampak Bisnis
- **Kecepatan Analisis**: Memungkinkan diagnosis kesehatan rasio keuangan dan klasifikasi risiko secara instan tanpa pengelolaan rumus manual di Excel.
- **Komunikasi Eksekutif**: Menyajikan visualisasi intuitif bagi pengambil keputusan dan manajemen puncak melalui laporan interaktif yang siap dipresentasikan.

### 6. Luaran Proyek & Artefak
- 🚀 **Link Aplikasi Live**: [https://finsight-dashboard-monitoring.streamlit.app](https://finsight-dashboard-monitoring.streamlit.app)
- 📑 **Presentasi Proyek (PDF)**: `FinSight-Presentation.pdf`
- 📄 **Ringkasan Teknis (PDF)**: `Finsight - Project Brief .pdf`
- 📘 **Buku Panduan Pengguna (PDF)**: `FinSight - Product User Guide.pdf`

---
