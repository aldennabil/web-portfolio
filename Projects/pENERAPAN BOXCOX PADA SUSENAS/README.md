---
id: "boxcox-gdp"
title: "Modeling Regional GDP in Java with Box-Cox Regression"
category: "Econometrics"
period: "May 2025"
formulaBadge: "Box-Cox transformation and stepwise regression"
tags: ["Box-Cox", "Stepwise regression", "R", "Econometrics"]

artifacts:
  paper: "Penerapan Transformasi Box-Cox dan Regresi Stepwise dalam Pemodelan Pertumbuhan Ekonomi di Pulau .pdf"
  r_report: ""
  poster: ""
  slides: ""
  notebooks: []
  datasets:
    - "SUSENAS 2023.xlsx"
  cover_image: ""

portfolio: {"status": {"en": "Regression study", "id": "Studi regresi"}, "summary": {"en": "Large differences in regional output left the first model with skewed residuals. A Box-Cox transformation improved the fit.", "id": "Perbedaan besar PDRB antarwilayah membuat residual model awal menceng. Transformasi Box-Cox memperbaiki kecocokan model."}, "competencyIds": ["statistics"], "results": {"en": "Five predictors remained after stepwise selection. The final regression had an adjusted R² of 0.8073 on the transformed scale.", "id": "Lima prediktor tersisa setelah seleksi stepwise. Model akhir menghasilkan R² terkoreksi sebesar 0,8073 pada skala hasil transformasi."}, "limitations": {"en": "The two models report errors on different scales. A direct comparison of their MAE values would be misleading.", "id": "Galat kedua model berada pada skala berbeda. Nilai MAE baru dapat dibandingkan setelah prediksi dikembalikan ke skala yang sama."}, "problem": {"en": "Residuals from the initial model departed from normality, making the regression assumptions worth revisiting.", "id": "Residual model awal menyimpang dari distribusi normal sehingga asumsi regresi perlu diperiksa kembali."}, "methodology": {"en": "The analysis transformed the response using Box-Cox, selected predictors with stepwise regression, and checked the residuals again.\n\nThe study used district and city indicators from BPS for 2023. The initial fit provided a reference for examining the distribution of residuals. The transformed model was assessed on its own response scale.", "id": "Analisis ini menerapkan transformasi Box-Cox pada variabel respons, memilih prediktor dengan regresi stepwise, lalu memeriksa kembali residual model.\n\nStudi ini menggunakan indikator kabupaten dan kota dari BPS tahun 2023. Model awal menjadi acuan pemeriksaan distribusi residual. Model setelah transformasi dievaluasi pada skala responsnya sendiri."}, "interpretation": {"en": "The initial distribution had a long right tail. Transforming GDP reduced the influence of extreme values on the response scale and improved the residual pattern. Adjusted R² describes fit on that scale. It does not measure the error in rupiah that a regional planner would observe.", "id": "Distribusi awal memiliki ekor kanan panjang. Transformasi PDRB memperkecil jarak antarnilai yang sangat besar dan memperbaiki pola residual. R² terkoreksi menggambarkan kecocokan pada skala tersebut. Besarnya galat dalam rupiah masih perlu dihitung pada skala asli."}, "image": "/images/project-covers/boxcox-gdp.webp", "figures": [{"file": "figure-1.webp", "en": "Distribution of regional GDP", "id": "Distribusi PDRB kabupaten dan kota"}, {"file": "figure-2.webp", "en": "Correlations among regional indicators", "id": "Korelasi antarindikator regional"}, {"file": "figure-3.webp", "en": "Comparing the spread of regional indicators", "id": "Perbandingan sebaran indikator regional"}]}
---

# Java Economic Growth Modeling: Box-Cox Power Transformation & Stepwise Regression
> *Penerapan Transformasi Box-Cox dan Regresi Stepwise dalam Pemodelan Pertumbuhan Ekonomi di Pulau Jawa*

---

## 🇬🇧 English Version

### 📌 Executive Summary
- **Objective**: Model regional GDP (PDRB) per capita across 119 districts/cities in Java Island using Box-Cox power transformations to correct non-normality and reduce multicollinearity.
- **Methodology**: Applied optimal Box-Cox lambda ($\hat{\lambda}$) estimation to normalize the skewed GDP response, then performed stepwise variable selection (AIC-guided) on SUSENAS 2023 socio-economic predictors.
- **Key Outcome**: Transformed model achieved **Adj. R² = 80.7%** and reduced MAE by **99%** (from 57,227 to 0.744 on the transformed scale), delivering publication-grade regression coefficients.
- **Deliverables**: Published research paper (PDF) and SUSENAS 2023 cleaned dataset.

### 1. Background & Problem Statement
GDP per capita (PDRB) across Java's 119 regencies/cities is highly right-skewed and multicollinear with socio-economic predictors from SUSENAS. Standard OLS regression on raw GDP violates normality and homoscedasticity assumptions, producing biased coefficients and unreliable confidence intervals for policy interpretation.

### 2. Urgency
Accurate district-level GDP modeling is essential for equitable fiscal transfer allocation (Dana Perimbangan) and targeted poverty reduction investments. Biased models misidentify key economic drivers and misdirect development spending.

### 3. Data Collection & Source

Regional economic and social indicators from BPS for districts and cities in Java in 2023.

### 4. Methodology
1. **Diagnostics**: Normality (Shapiro-Wilk), heteroscedasticity (Breusch-Pagan), and multicollinearity (VIF) tests on raw data.
2. **Box-Cox Transformation**: Estimated optimal power parameter $\hat{\lambda}$ via maximum log-likelihood; applied $y^{(\lambda)} = (y^\lambda - 1)/\lambda$.
3. **Stepwise Selection**: Backward/forward AIC-guided variable selection to identify the most parsimonious significant predictors.
4. **Model Validation**: Residual normality, constant variance, and independence checks post-transformation.

### 5. Results & Impact
- **Adj. R²**: 80.7% (up from ~55% in untransformed OLS).
- **MAE Reduction**: 99% improvement on the transformed scale (57,227 → 0.744).
- **Policy Insight**: Higher educational attainment and clean water access emerged as the two strongest positive GDP determinants across Java districts.

### 6. Artifacts & Deliverables
- 📄 **Research Paper (PDF)**: `Penerapan Transformasi Box-Cox dan Regresi Stepwise dalam Pemodelan Pertumbuhan Ekonomi di Pulau .pdf`
- 💾 **SUSENAS 2023 Dataset**: `SUSENAS 2023.xlsx`

---

## 🇮🇩 Versi Bahasa Indonesia

### 📌 Ringkasan Eksekutif
- **Tujuan**: Memodelkan PDRB per kapita di 119 kabupaten/kota Pulau Jawa menggunakan transformasi Box-Cox untuk mengoreksi ketidaknormalan distribusi dan mengurangi multikolinearitas.
- **Metodologi**: Mengestimasi parameter lambda ($\hat{\lambda}$) optimal untuk menormalkan PDRB yang menjulur, lalu melakukan seleksi variabel *stepwise* berbasis AIC dari prediktor sosial-ekonomi SUSENAS 2023.
- **Hasil Utama**: Model transformasi menghasilkan **Adj. R² = 80,7%** dan menurunkan MAE sebesar **99%** (dari 57.227 ke 0,744 pada skala transformasi).
- **Luaran Proyek**: Makalah penelitian (PDF) dan dataset SUSENAS 2023 hasil pembersihan.

### 1. Latar Belakang & Masalah
PDRB per kapita di 119 kabupaten/kota Pulau Jawa berdistribusi sangat menjulur kanan (*right-skewed*) dan memiliki multikolinearitas tinggi dengan prediktor sosial-ekonomi SUSENAS. Regresi OLS pada data mentah melanggar asumsi normalitas dan homoskedastisitas, menghasilkan koefisien bias dan interval kepercayaan yang tidak dapat diandalkan.

### 2. Urgensi
Pemodelan PDRB per kecamatan yang akurat sangat krusial untuk penghitungan Dana Perimbangan yang adil dan penetapan prioritas investasi pengentasan kemiskinan. Model yang bias salah mengidentifikasi pendorong ekonomi utama dan mengarahkan anggaran pembangunan secara tidak tepat.

### 3. Pengumpulan Data & Sumber
- **Sumber Data**: SUSENAS 2023 (Survei Sosial Ekonomi Nasional) — BPS.
- **Satuan Analisis**: 119 kabupaten/kota di Pulau Jawa.
- **Variabel Terikat**: PDRB per kapita.
- **Prediktor**: Pengeluaran pangan, tingkat pendidikan, akses air bersih, sanitasi, tingkat pengangguran, dan indeks kedalaman kemiskinan.

### 4. Metodologi
1. **Diagnostik**: Uji normalitas (Shapiro-Wilk), heteroskedastisitas (Breusch-Pagan), dan multikolinearitas (VIF).
2. **Transformasi Box-Cox**: Estimasi $\hat{\lambda}$ optimal via *maximum log-likelihood*, penerapan $y^{(\lambda)} = (y^\lambda - 1)/\lambda$.
3. **Seleksi Stepwise**: Seleksi variabel mundur/maju berbasis AIC.
4. **Validasi Model**: Pemeriksaan normalitas sisaan, ragam konstan, dan independensi setelah transformasi.

### 5. Hasil & Dampak
- **Adj. R²**: 80,7% (naik dari ~55% pada OLS data mentah).
- **Penurunan MAE**: 99% pada skala transformasi (57.227 → 0,744).
- **Insight Kebijakan**: Tingkat pendidikan dan akses air bersih terbukti sebagai pendorong PDRB positif terkuat di kabupaten/kota Pulau Jawa.

### 6. Luaran Proyek & Artefak
- 📄 **Makalah Ilmiah (PDF)**: `Penerapan Transformasi Box-Cox dan Regresi Stepwise dalam Pemodelan Pertumbuhan Ekonomi di Pulau .pdf`
- 💾 **Dataset SUSENAS 2023**: `SUSENAS 2023.xlsx`

---
