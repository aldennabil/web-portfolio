---
id: "commodity-ts"
title: "West Java Rice Price Forecasts: ETS and LSTM"
category: "Predictive ML"
period: "Dec 2025"
formulaBadge: "ETS test MAPE of 3.26%"
tags: ["Time series", "ETS", "LSTM", "Python", "R"]

artifacts:
  paper: "Kelompok 8 Paralel 1.pdf"
  r_report: "RM.html"
  poster: ""
  slides: ""
  notebooks:
    - "LSTM Final Model.ipynb"
    - "Prophet_MPDW.ipynb"
  datasets: []
  cover_image: "plot_LSTM_Final_Model_1.png"

gallery:
  - "/artifacts/commodity-ts/plot_LSTM_Final_Model_1.png"
  - "/artifacts/commodity-ts/plot_Prophet_MPDW_1.png"
  - "/artifacts/commodity-ts/plot_Prophet_MPDW_2.png"
  - "/artifacts/commodity-ts/plot_RM_1.png"
  - "/artifacts/commodity-ts/Ujian Lisan 1.jpeg"

portfolio: {"status": {"en": "Time series forecasting", "id": "Peramalan deret waktu"}, "summary": {"en": "For medium-grade rice at mills, exponential smoothing tracked test prices more closely than an LSTM.", "id": "Pada data uji harga beras medium di tingkat penggilingan, ramalan pemulusan eksponensial lebih mendekati harga aktual daripada LSTM."}, "competencyIds": ["forecasting", "ml"], "results": {"en": "ETS achieved a test MAPE of 3.26%, compared with 4.54% for the LSTM. Test RMSE was also lower for ETS, at 589.92 versus 762.37.", "id": "MAPE data uji mencapai 3,26% untuk ETS dan 4,54% untuk LSTM. RMSE uji ETS juga lebih rendah, yaitu 589,92 dibandingkan dengan 762,37."}, "limitations": {"en": "The ranking reflects one commodity, one region, and a limited time series. It may change with a longer forecast horizon.", "id": "Hasil ini terbatas pada satu komoditas dan satu wilayah dengan deret waktu yang pendek. Urutan kinerja model dapat berubah untuk horizon peramalan yang lebih panjang."}, "problem": {"en": "With a limited monthly series, would an LSTM capture seasonal price changes more accurately than exponential smoothing?", "id": "Dengan data bulanan yang terbatas, apakah LSTM lebih akurat daripada pemulusan eksponensial dalam memprediksi perubahan harga musiman?"}, "methodology": {"en": "ETS models the level, trend and seasonality of the price series. The LSTM learns sequences from earlier prices.\n\nThe monthly series spans 2013 to 2024. Earlier observations formed the training set, and later months formed the test set. Both models were evaluated on the same prices using percentage error, absolute error and RMSE.", "id": "ETS memodelkan level, tren, dan pola musiman harga. LSTM mempelajari urutan perubahan harga dari pengamatan sebelumnya.\n\nDeret bulanan mencakup 2013 hingga 2024. Pengamatan awal digunakan untuk melatih model, sedangkan bulan-bulan terakhir menjadi data uji. Kedua model dievaluasi pada harga yang sama menggunakan galat persentase, galat absolut, dan RMSE."}, "interpretation": {"en": "Both metrics favor ETS for this series. The monthly data provide relatively few examples of unusual price jumps. Comparing the forecast lines with actual prices shows where a model followed the broader trend but missed the timing of a change.", "id": "Kedua ukuran galat mendukung ETS untuk deret ini. Data bulanan memuat relatif sedikit contoh lonjakan harga yang tidak biasa. Grafik harga aktual dan ramalan memperlihatkan kapan model mengikuti tren umum tetapi meleset dalam memperkirakan waktu perubahan harga."}, "image": "/images/project-covers/commodity-ts.webp", "figures": [{"file": "figure-1.webp", "en": "Monthly rice prices at mills in West Java", "id": "Harga bulanan beras di tingkat penggilingan di Jawa Barat"}, {"file": "figure-2.webp", "en": "LSTM forecasts and observed prices in the test period", "id": "Harga aktual dan ramalan LSTM pada periode uji"}, {"file": "figure-3.webp", "en": "Trend, seasonal pattern and residuals in rice prices", "id": "Tren, pola musiman, dan residual harga beras"}, {"file": "figure-4.webp", "en": "ETS forecasts compared with observed mill prices", "id": "Ramalan ETS dan harga aktual di penggilingan"}]}
---

# Seasonal Commodity Price Forecasting: ETS vs LSTM Deep Learning
> *Peramalan Harga Komoditas Pangan Musiman: Evaluasi ETS vs LSTM Deep Learning*

---

## 🇬🇧 English Version

### 📌 Executive Summary
- **Objective**: Build a 6-month advance price forecasting system for strategic food commodities (West Java rice prices, 2013–2024) to support early inflation warning.
- **Methodology**: Benchmarked classical ETS/ARIMA and Facebook Prophet against a stacked deep LSTM with Optuna tuning on 134 monthly observations with a 107/27 train-test split.
- **Key Outcome**: Optimized ETS achieved the lowest test MAPE of **3.26%**, outperforming LSTM and Prophet on this limited-sample monthly horizon.
- **Deliverables**: Research paper (PDF), full R Markdown analysis report (HTML), and LSTM & Prophet Jupyter notebooks.

### 1. Background & Problem Statement
West Java rice prices exhibit strong upward trends with irregular seasonal spikes driven by monsoon harvest cycles and Ramadhan demand surges. Policymakers need statistically validated medium-term price projections to schedule buffer stock releases before retail crises materialize.

### 2. Urgency
Unforecasted food price spikes disproportionately affect low-income households and trigger localized inflation. A 6-month early-warning window gives food agencies sufficient lead time for supply-side interventions.

### 3. Data Collection & Source

Monthly prices for medium-grade rice at mills in West Java.

### 4. Methodology
1. **ETS (Holt-Winters)**: State-space Exponential Smoothing with MLE parameter estimation.
2. **ARIMA**: ACF/PACF-guided order selection with auto-ARIMA diagnostics.
3. **Facebook Prophet**: Additive seasonality with Indonesian holiday effects and change-point detection.
4. **LSTM**: Multi-layer stacked LSTM with sequence windowing, dropout regularization, and Optuna Bayesian hyperparameter search.
5. **Evaluation**: MAPE, RMSE, and MAE on held-out 27-period test window.

### 5. Results & Impact
- **Best Model**: State-space ETS achieved **3.26% MAPE**, proving superior generalization on limited monthly macro data.
- **LSTM Insight**: Deep learning models overfit on small-sample regimes; classical parametric models remain more stable for monthly economic series.

### 6. Artifacts & Deliverables
- 📄 **Research Paper (PDF)**: `Kelompok 8 Paralel 1.pdf`
- 📊 **Interactive R Report (HTML)**: `RM.html`
- 📓 **LSTM Notebook**: `LSTM Final Model.ipynb`
- 📓 **Prophet Notebook**: `Prophet_MPDW.ipynb`

---

## 🇮🇩 Versi Bahasa Indonesia

### 📌 Ringkasan Eksekutif
- **Tujuan**: Membangun sistem peramalan harga komoditas pangan (harga beras Jawa Barat 2013–2024) sebagai peringatan dini inflasi 6 bulan ke depan.
- **Metodologi**: Membandingkan ETS/ARIMA, Facebook Prophet, dan LSTM *deep learning* dengan tuning Optuna pada 134 observasi bulanan (split latih 107 / uji 27).
- **Hasil Utama**: ETS menghasilkan MAPE terbaik **3.26%**, mengungguli LSTM dan Prophet pada data bulanan berukuran terbatas.
- **Luaran Proyek**: Makalah ilmiah (PDF), laporan R Markdown interaktif (HTML), dan notebook LSTM & Prophet.

### 1. Latar Belakang & Masalah
Harga beras Jawa Barat menunjukkan tren naik dengan lonjakan musiman yang dipicu siklus panen hujan dan lonjakan permintaan Ramadhan. Pembuat kebijakan membutuhkan proyeksi jangka menengah yang tervalidasi secara statistik untuk merencanakan operasi pasar sebelum kelangkaan terjadi.

### 2. Urgensi
Lonjakan harga pangan yang tidak terprediksi menekan daya beli masyarakat berpenghasilan rendah dan memicu inflasi daerah. Jendela peramalan 6 bulan memberikan waktu yang cukup bagi badan pangan untuk intervensi sisi penawaran.

### 3. Pengumpulan Data & Sumber
- **Sumber Data**: Deret waktu harga beras bulanan Jawa Barat (BPS/PIHPS).
- **Observasi**: 134 bulan (2013–2024); set latih n=107, set uji n=27.
- **Pra-pemrosesan**: Imputasi nilai hilang dengan `na.approx`, uji stasioneritas ADF/KPSS, transformasi Box-Cox, dan diferensiasi.

### 4. Metodologi
1. **ETS**: *Exponential Smoothing* berbasis *state-space* dengan estimasi parameter MLE.
2. **ARIMA**: Seleksi ordo berbasis ACF/PACF dan diagnostik *auto-ARIMA*.
3. **Facebook Prophet**: Musiman aditif dengan efek hari libur dan deteksi *change-point*.
4. **LSTM**: Arsitektur *stacked* multi-layer dengan *windowing* sekuens, *dropout*, dan Bayesian Optuna.
5. **Evaluasi**: MAPE, RMSE, dan MAE pada 27 periode uji.

### 5. Hasil & Dampak
- **Model Terbaik**: ETS meraih **MAPE 3.26%**, membuktikan keunggulan metode parametrik pada deret waktu bulanan makro berukuran kecil.
- **Insight LSTM**: Model *deep learning* cenderung *overfit* pada data berukuran kecil; ETS lebih stabil dan mudah diinterpretasi.

### 6. Luaran Proyek & Artefak
- 📄 **Makalah Ilmiah (PDF)**: `Kelompok 8 Paralel 1.pdf`
- 📊 **Laporan R Interaktif (HTML)**: `RM.html`
- 📓 **Notebook LSTM**: `LSTM Final Model.ipynb`
- 📓 **Notebook Prophet**: `Prophet_MPDW.ipynb`

---
