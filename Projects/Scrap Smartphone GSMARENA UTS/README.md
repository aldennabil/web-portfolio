---
id: "gsmarena-psd"
title: "Smartphone Prices: Comparing Specifications and Ratings"
category: "BI and Analytics"
period: "Sep 2025"
formulaBadge: "Linear regression and Lasso"
tags: ["Web scraping", "Lasso", "R", "Python", "Regression"]

artifacts:
  paper: ""
  r_report: "Code.html"
  poster: "Poster UTS.pdf"
  slides: ""
  notebooks:
    - "Scraper.ipynb"
    - "Shopee Scraper.ipynb"
  datasets:
    - "cleaned.csv"
  cover_image: "Poster UTS.png"

gallery:
  - "/artifacts/gsmarena-psd/Poster UTS.png"
  - "/artifacts/gsmarena-psd/plot_Code_9.png"
  - "/artifacts/gsmarena-psd/plot_Code_10.png"
  - "/artifacts/gsmarena-psd/plot_Code_11.png"

portfolio: {"status": {"en": "Price modeling", "id": "Pemodelan harga"}, "summary": {"en": "Models with more predictors explained more price variation, while Lasso offered the best balance of fit and complexity by AIC.", "id": "Model dengan lebih banyak prediktor menjelaskan lebih banyak variasi harga. Berdasarkan AIC, Lasso paling baik menyeimbangkan kecocokan dan kompleksitas model."}, "competencyIds": ["etl", "statistics"], "results": {"en": "Lasso recorded the lowest AIC at 34,214.3. The full and selected linear models explained more variation in listed prices.", "id": "Lasso menghasilkan AIC terendah sebesar 34.214,3. Model regresi linear lengkap dan model hasil seleksi variabel menjelaskan lebih banyak variasi harga yang ditawarkan."}, "limitations": {"en": "The listings reflect prices at the time of collection. Actual transaction prices may differ.", "id": "Harga yang tercantum saat pengumpulan data bisa berbeda dari harga transaksi."}, "problem": {"en": "Comparing phones across listings required matching model names and expressing specifications in the same units.", "id": "Perbandingan harga antarponsel memerlukan pencocokan nama model dan penyeragaman satuan spesifikasi."}, "methodology": {"en": "The analysis combined web data on specifications and prices, then compared multiple linear regression, variable selection, and Lasso in R.\n\nThe workflow standardized numeric fields and checked the regression diagnostics. The comparison examined how much price variation each model explained and how strongly AIC penalized additional parameters.", "id": "Data spesifikasi dan harga dari situs web digabungkan untuk membandingkan regresi linear berganda, regresi dengan seleksi variabel, dan Lasso di R.\n\nPengolahan data mencakup penyeragaman kolom numerik dan pemeriksaan diagnostik regresi. Model dibandingkan berdasarkan proporsi variasi harga yang dapat dijelaskan serta nilai AIC yang memperhitungkan jumlah parameter."}, "interpretation": {"en": "A model can explain more variation by including additional predictors. AIC weighs the fit against the cost of that complexity. The two criteria therefore point to different choices. To select a model for pricing new phones, the next comparison would use unseen listings.", "id": "Penambahan prediktor dapat meningkatkan proporsi variasi harga yang dijelaskan. AIC juga memperhitungkan kompleksitas model sehingga kedua kriteria dapat mengarah pada pilihan berbeda. Untuk memprediksi harga ponsel baru, kinerja model masih perlu diuji pada produk di luar data pelatihan."}, "image": "/images/project-covers/gsmarena-psd.webp", "figures": [{"file": "figure-1.webp", "en": "Price distribution by customer rating", "id": "Sebaran harga menurut penilaian pelanggan"}, {"file": "figure-2.webp", "en": "Median listed price by brand", "id": "Median harga yang ditawarkan per merek"}, {"file": "figure-3.webp", "en": "Outliers and influential smartphone listings", "id": "Pencilan dan pengamatan berpengaruh pada data ponsel"}, {"file": "figure-4.webp", "en": "Regression residuals and leverage diagnostics", "id": "Diagnostik residual dan leverage regresi"}]}
---

# Smartphone Market Scraping & Price Modeling
> *Pengumpulan dan Pemodelan Data Spesifikasi & Harga Smartphone dari GSMArena dan Shopee*

---

## 🇬🇧 English Version

### 📌 Executive Summary
- **Objective**: Scrape smartphone technical specifications from GSMArena and market prices from Shopee, then model the relationship between hardware specs and retail pricing using regression analysis in R.
- **Methodology**: Built Python web scrapers for GSMArena (specs: processor node, RAM, storage, display size, battery, camera) and Shopee (retail price), cleaned and merged multi-source data, then applied regression diagnostics and stepwise modeling in R.
- **Key Outcome**: Identified RAM, processor lithography node (nm), and internal storage as the three strongest determinants of smartphone retail price; delivered a research poster and interactive R diagnostic report.
- **Deliverables**: Python scraper notebooks, cleaned merged dataset (`cleaned.csv`), interactive R HTML report, and UTS research poster.

### 1. Background & Problem Statement
Smartphone pricing in the Indonesian market is determined by a complex interplay of hardware specifications, brand premium, and market positioning. Understanding which technical features most drive retail price enables data-driven purchasing recommendations and competitive brand positioning analysis.

### 2. Urgency
Indonesian consumers spend significant income on smartphones without systematic price-spec benchmarking tools. Retailers and brands also lack quantitative evidence of which hardware improvements command the greatest price premiums.

### 3. Data Collection & Source

Smartphone listings, device specifications, ratings, and prices collected online.

### 4. Methodology
1. **Web Scraping**: Custom Python scrapers with HTML parsing (BeautifulSoup/requests) for both GSMArena spec tables and Shopee product listings.
2. **Data Cleaning**: Regex-based extraction of numeric specs from mixed-format strings (e.g., "8/128 GB", "6.7 inch"), storage unit normalization (GB/TB), and price standardization.
3. **Regression Analysis (R)**: Stepwise multiple linear regression; VIF diagnostics for multicollinearity; residual diagnostic plots; model interpretation.
4. **Visualization**: Distribution plots, price-spec scatter plots, and correlation heatmaps.

### 5. Results & Impact
- **Price Drivers**: RAM and processor nm node (lower nm = more premium) were the strongest predictors; storage capacity had a smaller incremental premium effect.
- **Model Fit**: Regression model explained a significant portion of retail price variance across Samsung SKUs.

### 6. Artifacts & Deliverables
- 📊 **Interactive R Report (HTML)**: `Code.html`
- 🖼️ **Research Poster (PDF/PNG)**: `Poster UTS.pdf` / `Poster UTS.png`
- 📓 **GSMArena Scraper**: `Scraper.ipynb`
- 📓 **Shopee Scraper**: `Shopee Scraper.ipynb`
- 💾 **Cleaned Dataset**: `cleaned.csv`

---

## 🇮🇩 Versi Bahasa Indonesia

### 📌 Ringkasan Eksekutif
- **Tujuan**: Mengumpulkan spesifikasi teknis smartphone dari GSMArena dan harga pasar dari Shopee, lalu memodelkan hubungan antara spesifikasi perangkat keras dan harga eceran menggunakan analisis regresi di R.
- **Metodologi**: Membangun *scraper* Python untuk GSMArena (spesifikasi: prosesor nm, RAM, penyimpanan, ukuran layar, baterai, kamera) dan Shopee (harga pasar), membersihkan dan menggabungkan data multisumber, lalu menerapkan diagnostik regresi dan pemodelan stepwise di R.
- **Hasil Utama**: RAM, node litografi prosesor (nm), dan kapasitas penyimpanan internal teridentifikasi sebagai tiga penentu terkuat harga eceran smartphone; disertai poster penelitian dan laporan diagnostik R interaktif.
- **Luaran Proyek**: Notebook scraper Python, dataset gabungan bersih (`cleaned.csv`), laporan R HTML interaktif, dan poster penelitian UTS.

### 1. Latar Belakang & Masalah
Penetapan harga smartphone di pasar Indonesia dipengaruhi oleh kombinasi kompleks spesifikasi perangkat keras, premi merek, dan positioning pasar. Memahami fitur teknis mana yang paling mendorong harga eceran memungkinkan rekomendasi pembelian berbasis data dan analisis positioning merek yang kompetitif.

### 2. Urgensi
Konsumen Indonesia menghabiskan porsi pendapatan yang signifikan untuk smartphone tanpa alat *benchmarking* harga-spesifikasi yang sistematis. Pengecer dan merek juga kekurangan bukti kuantitatif tentang peningkatan perangkat keras mana yang memberikan premi harga terbesar.

### 3. Pengumpulan Data & Sumber
- **Scraper GSMArena**: Python (`Scraper.ipynb`) — scraping 500+ smartphone Samsung: nm prosesor, RAM, penyimpanan, ukuran layar, kapasitas baterai, MP kamera utama.
- **Scraper Shopee**: Python (`Shopee Scraper.ipynb`) — scraping harga eceran pasar dari Shopee Indonesia.
- **Dataset Gabungan**: `cleaned.csv` — spesifikasi GSMArena digabung dengan harga Shopee berdasarkan nama model.

### 4. Metodologi
1. **Web Scraping**: Scraper Python kustom dengan parsing HTML untuk tabel spesifikasi GSMArena dan listing produk Shopee.
2. **Pembersihan Data**: Ekstraksi numerik berbasis regex dari string format campuran (mis. "8/128 GB", "6.7 inci"), normalisasi satuan penyimpanan, dan standardisasi harga.
3. **Analisis Regresi (R)**: Regresi linier berganda stepwise; diagnostik VIF untuk multikolinearitas; plot diagnostik sisaan; interpretasi model.
4. **Visualisasi**: Plot distribusi, *scatter plot* harga-spesifikasi, dan *heatmap* korelasi.

### 5. Hasil & Dampak
- **Pendorong Harga**: RAM dan nm prosesor (nm lebih rendah = lebih premium) adalah prediktor terkuat; kapasitas penyimpanan memiliki efek premi inkremental yang lebih kecil.
- **Kecocokan Model**: Model regresi menjelaskan proporsi signifikan dari variansi harga eceran antar-SKU Samsung.

### 6. Luaran Proyek & Artefak
- 📊 **Laporan R Interaktif (HTML)**: `Code.html`
- 🖼️ **Poster Penelitian (PDF/PNG)**: `Poster UTS.pdf` / `Poster UTS.png`
- 📓 **Scraper GSMArena**: `Scraper.ipynb`
- 📓 **Scraper Shopee**: `Shopee Scraper.ipynb`
- 💾 **Dataset Bersih**: `cleaned.csv`

---
