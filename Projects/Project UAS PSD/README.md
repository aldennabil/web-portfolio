---
id: "susenas"
title: "Predicting Dissatisfaction with Public Service Wait Times"
category: "BI and Analytics"
period: "May 2025"
formulaBadge: "Random forest and SHAP"
tags: ["Survey analysis", "Random forest", "SHAP", "SMOTE", "Data visualization"]

artifacts:
  paper: ""
  r_report: ""
  poster: "Poster.pdf"
  slides: ""
  notebooks: []
  datasets:
    - "Data UAS Fixed.csv"
  cover_image: "Team.jpeg"

gallery:
  - "/artifacts/susenas/Poster.pdf"
  - "/artifacts/susenas/Team 2.jpeg"
  - "/artifacts/susenas/Team.jpeg"

portfolio: {"status": {"en": "Survey analysis", "id": "Analisis survei"}, "summary": {"en": "Among 2,337 residents surveyed, clear information about completion times helped predict satisfaction across service types.", "id": "Dalam survei terhadap 2.337 warga, kejelasan waktu penyelesaian membantu memprediksi kepuasan pada berbagai jenis layanan."}, "competencyIds": ["bi", "etl"], "results": {"en": "Clear information about completion times consistently helped predict dissatisfaction. The strongest additional signals varied by service type.", "id": "Kejelasan informasi waktu penyelesaian secara konsisten membantu memprediksi ketidakpuasan. Faktor penting lainnya berbeda menurut jenis layanan."}, "limitations": {"en": "The survey reflects the experiences of respondents in the city studied. Priorities may differ in other cities.", "id": "Survei mencerminkan pengalaman responden di kota yang diteliti. Prioritas layanan di kota lain bisa berbeda."}, "problem": {"en": "The survey asked residents how important each aspect of a service was and how satisfied they were with it. The challenge was to identify the largest gaps.", "id": "Survei meminta warga menilai tingkat kepentingan dan kepuasan untuk setiap aspek layanan. Analisis ini menelusuri aspek dengan kesenjangan terbesar."}, "methodology": {"en": "The team compared service segments, used SMOTE to balance classes for a random forest model, and examined feature contributions with SHAP.\n\nThe 2024 survey covered 2,337 respondents in 11 districts. Respondents rated 31 aspects of service. Separate models for each segment allowed the analysis to compare the drivers of dissatisfaction across service types.", "id": "Tim membandingkan kelompok layanan, menggunakan SMOTE untuk menyeimbangkan kelas pada model random forest, lalu menelaah kontribusi tiap variabel dengan SHAP.\n\nSurvei tahun 2024 mencakup 2.337 responden di 11 kecamatan. Warga menilai 31 aspek pelayanan. Model terpisah untuk tiap kelompok layanan membantu membandingkan faktor yang berkaitan dengan ketidakpuasan warga."}, "interpretation": {"en": "In administration and licensing, the model achieved 91.66% recall for the minority class. For infrastructure and the environment, recall was 55.55%. This difference matters because high overall accuracy can hide cases where the model misses dissatisfied residents.", "id": "Pada layanan administrasi dan perizinan, recall kelas minoritas mencapai 91,66%. Pada layanan infrastruktur dan lingkungan, angkanya 55,55%. Perbedaan ini penting karena akurasi keseluruhan yang tinggi bisa menyamarkan banyaknya warga tidak puas yang luput dari prediksi."}, "image": "/images/project-covers/susenas.webp", "figures": [{"file": "figure-1.webp", "en": "Public service survey and segment priorities", "id": "Hasil survei dan prioritas kelompok layanan"}, {"file": "figure-2.webp", "en": "Random forest metrics and SHAP results", "id": "Metrik random forest dan hasil analisis SHAP"}]}
---

# West Java Food Spending & Nutrition Dashboard
> *Analitik Pengeluaran Pangan dan Gizi Rumah Tangga Jawa Barat dari Data SUSENAS Besar*

---

## 🇬🇧 English Version

### 📌 Executive Summary
- **Objective**: Clean, structure, and visualize 125,000+ West Java household records from SUSENAS 2023 into an analytics dashboard for regional food spending and nutritional vulnerability assessment.
- **Methodology**: Performed large-scale ETL on the SUSENAS survey master dataset — standardized variable coding, resolved schema inconsistencies, and structured a star-schema Fact & Dimension model for drill-down KPI analysis.
- **Key Outcome**: Delivered an interactive analytics dashboard with district-level breakdowns of food expenditure shares, nutritional intake proxies, and socio-economic household segmentation.
- **Deliverables**: Cleaned survey dataset (`Data UAS Fixed.csv`) and research poster (PDF).

### 1. Background & Problem Statement
West Java's SUSENAS 2023 survey data contains rich household-level spending, consumption, and socio-economic variables across 125,000+ respondents. However, raw SUSENAS output requires extensive recoding, variable harmonization, and schema design before it can support policy-relevant analytics on food insecurity or nutritional vulnerability.

### 2. Urgency
Regional nutrition and food insecurity patterns are invisible without standardized, analyzable data infrastructure. Policymakers require district-level household expenditure breakdowns to allocate social assistance programs and monitor progress toward SDG indicators.

### 3. Data Collection & Source

Survey responses on the importance and quality of public services in 2024.

### 4. Methodology
1. **ETL Pipeline**: Standardized raw SUSENAS variable codes, merged sub-modules (consumption, expenditure, demographics), and applied domain-specific recoding.
2. **Star Schema Design**: Created Fact (household expenditure) and Dimension (region, time, household type) tables for structured KPI aggregation.
3. **Exploratory Analysis**: Distribution of food vs. non-food expenditure share, cross-tabulations by income decile and district.
4. **Dashboard Design**: Interactive KPI visualizations with filters by region, household type, and expenditure category.

### 5. Results & Impact
- **Policy Insight**: Identified districts with food expenditure shares >70% of total household budget — a key food insecurity proxy — and mapped them against regional poverty indicators.
- **Data Infrastructure**: Produced a reusable cleaned dataset enabling future longitudinal comparative analyses.

### 6. Artifacts & Deliverables
- 🖼️ **Research Poster (PDF)**: `Poster.pdf`
- 💾 **Cleaned Survey Dataset**: `Data UAS Fixed.csv`

---

## 🇮🇩 Versi Bahasa Indonesia

### 📌 Ringkasan Eksekutif
- **Tujuan**: Membersihkan, menyusun, dan memvisualisasikan 125.000+ catatan rumah tangga Jawa Barat dari SUSENAS 2023 menjadi dasbor analitik untuk penilaian pengeluaran pangan dan kerentanan gizi regional.
- **Metodologi**: ETL skala besar pada dataset master survei SUSENAS — standardisasi kode variabel, penyelesaian inkonsistensi skema, dan penyusunan model *star-schema* untuk analisis KPI *drill-down*.
- **Hasil Utama**: Dasbor analitik interaktif dengan rincian tingkat kabupaten untuk pangsa pengeluaran pangan, proksi asupan gizi, dan segmentasi sosial-ekonomi rumah tangga.
- **Luaran Proyek**: Dataset survei bersih (`Data UAS Fixed.csv`) dan poster penelitian (PDF).

### 1. Latar Belakang & Masalah
Data SUSENAS 2023 Jawa Barat mencakup 125.000+ responden rumah tangga dengan variabel pengeluaran, konsumsi, dan sosial-ekonomi yang kaya. Namun data mentah SUSENAS memerlukan *recoding*, harmonisasi variabel, dan desain skema yang ekstensif sebelum dapat mendukung analitik kebijakan terkait ketahanan pangan atau kerentanan gizi.

### 2. Urgensi
Pola gizi dan ketahanan pangan regional tidak terlihat tanpa infrastruktur data yang terstandarisasi dan dapat dianalisis. Pengambil kebijakan membutuhkan rincian pengeluaran rumah tangga tingkat kabupaten untuk mengalokasikan program bantuan sosial dan memantau indikator SDGs.

### 3. Pengumpulan Data & Sumber
- **Sumber Data**: SUSENAS 2023 (Survei Sosial Ekonomi Nasional) — BPS, modul Jawa Barat.
- **Skala**: 125.000+ rekaman responden rumah tangga.
- **Variabel Utama**: Total pengeluaran rumah tangga, rincian pengeluaran pangan per kelompok komoditas, proksi kalori/protein, komposisi keluarga, dan klasifikasi sosial-ekonomi.

### 4. Metodologi
1. **Pipeline ETL**: Standardisasi kode variabel SUSENAS mentah, penggabungan submodul (konsumsi, pengeluaran, demografi), dan *recoding* domain-spesifik.
2. **Desain Star Schema**: Tabel Fakta (pengeluaran RT) dan Dimensi (wilayah, waktu, tipe RT) untuk agregasi KPI terstruktur.
3. **Eksplorasi Analitik**: Distribusi pangsa pengeluaran pangan vs. non-pangan, tabulasi silang per desil pendapatan dan kabupaten.
4. **Desain Dasbor**: Visualisasi KPI interaktif dengan filter wilayah, tipe RT, dan kategori pengeluaran.

### 5. Hasil & Dampak
- **Insight Kebijakan**: Mengidentifikasi kabupaten dengan pangsa pengeluaran pangan >70% dari total anggaran RT — proksi utama ketahanan pangan — dan memetakannya terhadap indikator kemiskinan regional.
- **Infrastruktur Data**: Menghasilkan dataset bersih yang dapat digunakan kembali untuk analisis komparatif longitudinal ke depan.

### 6. Luaran Proyek & Artefak
- 🖼️ **Poster Penelitian (PDF)**: `Poster.pdf`
- 💾 **Dataset Survei Bersih**: `Data UAS Fixed.csv`

---
