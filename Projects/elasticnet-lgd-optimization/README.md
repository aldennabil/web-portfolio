---
id: "superconductor"
title: "Elastic Net Regularization and Optimization"
category: "Predictive ML"
period: "2025"
formulaBadge: "SGD and proximal gradient descent"
tags: ["Elastic Net", "Optimization", "Python", "Regularization", "Regression"]

artifacts:
  paper: ""
  r_report: ""
  poster: ""
  slides: ""
  notebooks:
    - "LGD_ElasticNet.ipynb"
  datasets: []
  cover_image: ""

gallery: []

portfolio: {"status": {"en": "Optimization study", "id": "Studi optimasi"}, "summary": {"en": "Two algorithms used the same 81 material properties to predict the temperature at which a material becomes superconducting.", "id": "Dua algoritma menggunakan 81 sifat material yang sama untuk memprediksi suhu saat bahan mulai bersifat superkonduktif."}, "competencyIds": ["ml", "statistics"], "results": {"en": "After tuning, SGD predicted critical temperature with a test RMSE of 17.72 and R² of 0.733. PGD recorded 18.54 and 0.708 respectively.", "id": "Setelah penyetelan, SGD memprediksi suhu kritis dengan RMSE uji 17,72 dan R² 0,733. Untuk PGD, kedua nilai tersebut masing-masing 18,54 dan 0,708."}, "limitations": {"en": "The comparison applies to the reported training settings. Learning rates and stopping criteria can change how each optimizer converges.", "id": "Hasil ini berlaku untuk pengaturan pelatihan dalam studi. Laju pembelajaran dan kriteria penghentian dapat memengaruhi konvergensi tiap algoritma."}, "problem": {"en": "How does the choice of optimizer affect predictions of critical temperature from material properties?", "id": "Bagaimana pilihan algoritma optimasi memengaruhi prediksi suhu kritis berdasarkan sifat material?"}, "methodology": {"en": "The study compared stochastic gradient descent (SGD) with proximal gradient descent (PGD) for Elastic Net regression.\n\nThe dataset contains 21,197 observations and 81 material properties. Both optimizers fitted the same penalized regression model. Five-fold cross-validation guided the choice of penalty strength, mix of penalties and learning rate before testing on held-out materials.", "id": "Studi ini membandingkan stochastic gradient descent (SGD) dan proximal gradient descent (PGD) untuk regresi Elastic Net.\n\nData mencakup 21.197 pengamatan dan 81 sifat material. Kedua algoritma mengestimasi model regresi berpenalti yang sama. Validasi silang lima lipatan digunakan untuk memilih kekuatan dan kombinasi penalti serta laju pembelajaran sebelum evaluasi pada data uji."}, "interpretation": {"en": "Both searches selected a penalty strength of 0.001 and an L1 ratio of 0.8. SGD had lower error in cross-validation and on the test set. The two tables separate the scores used to select settings from those used to assess the final models.", "id": "Kedua algoritma menghasilkan pilihan kekuatan penalti 0,001 dan rasio L1 sebesar 0,8. SGD mencatat galat lebih rendah saat validasi silang maupun pengujian. Tabel pertama memuat skor pemilihan parameter, sedangkan tabel kedua menunjukkan kinerja akhir."}, "image": "/images/project-covers/superconductor.webp", "figures": [{"file": "figure-1.webp", "en": "Cross-validation results by optimizer", "id": "Hasil validasi silang tiap algoritma optimasi"}, {"file": "figure-2.webp", "en": "Performance on the test set", "id": "Kinerja model pada data uji"}]}
---

# LGD Prediction with ElasticNet Regularization
> *Prediksi Loss Given Default (LGD) dengan Regularisasi ElasticNet*

---

## 🇬🇧 English Version

### 📌 Executive Summary
- **Objective**: Compare Lasso, Ridge, and ElasticNet regularization approaches for predicting Loss Given Default (LGD) in a credit risk context, optimizing model selection via AIC, BIC, and 5-fold CV RMSE.
- **Methodology**: Benchmarked OLS → Lasso (L1) → Ridge (L2) → ElasticNet (L1+L2) on academic credit risk data with 23 features; grid searched α and λ hyperparameters.
- **Key Outcome**: ElasticNet outperformed both Lasso and Ridge on held-out RMSE; L1 penalty zeroed 6 of 23 features, producing a sparse interpretable model consistent across RMSE and AIC criteria.
- **Deliverables**: Full Python analysis notebook (`LGD_ElasticNet.ipynb`).

### 1. Background & Problem Statement
Loss Given Default (LGD) — the fraction of an exposure lost when a borrower defaults — is a key capital input under Basel III. Multicollinearity among credit covariates makes standard OLS unreliable; regularized regression addresses this while enabling feature selection (Lasso) or coefficient shrinkage (Ridge) or both (ElasticNet).

### 2. Urgency
Inaccurate LGD models lead to systematic under- or over-provisioning of capital reserves. Under Basel III, banks must demonstrate model robustness and stability; ElasticNet's combined regularization directly addresses the correlated predictor challenge common in credit datasets.

### 3. Data Collection & Source

Material properties and critical temperatures from the UCI Superconductivity dataset.

### 4. Methodology
1. **Baseline OLS**: Reference model without regularization.
2. **Lasso (L1)**: Feature selection via coefficient shrinkage to zero.
3. **Ridge (L2)**: All-coefficient shrinkage; preferred when all features contribute.
4. **ElasticNet (L1+L2)**: Combined penalty; handles correlated predictors better than Lasso alone.
5. **Hyperparameter Tuning**: Grid search over α and λ with 5-fold cross-validation.
6. **Model Selection**: Compared on RMSE, AIC, and BIC.

### 5. Results & Impact
- **Best Model**: ElasticNet achieved lowest held-out RMSE across all tested α values.
- **Feature Sparsity**: L1 penalty zeroed 6 of 23 features → sparse, interpretable model.
- **Consistency**: Model rankings consistent between RMSE and AIC — validates selection criterion.

### 6. Artifacts & Deliverables
- 📓 **Analysis Notebook**: `LGD_ElasticNet.ipynb`

---

## 🇮🇩 Versi Bahasa Indonesia

### 📌 Ringkasan Eksekutif
- **Tujuan**: Membandingkan pendekatan regularisasi Lasso, Ridge, dan ElasticNet untuk memprediksi *Loss Given Default* (LGD) dalam konteks risiko kredit, mengoptimalkan pemilihan model via AIC, BIC, dan RMSE 5-fold CV.
- **Metodologi**: Membandingkan OLS → Lasso (L1) → Ridge (L2) → ElasticNet (L1+L2) pada data risiko kredit akademik dengan 23 fitur; pencarian grid atas hiperparameter α dan λ.
- **Hasil Utama**: ElasticNet mengungguli Lasso dan Ridge dalam RMSE *hold-out*; penalti L1 menolkan 6 dari 23 fitur, menghasilkan model yang jarang (*sparse*) dan dapat diinterpretasi.
- **Luaran Proyek**: Notebook analisis Python lengkap (`LGD_ElasticNet.ipynb`).

### 1. Latar Belakang & Masalah
*Loss Given Default* (LGD) adalah input modal kunci di bawah Basel III. Multikolinearitas di antara kovariat kredit membuat OLS standar tidak andal; regresi yang diregularisasi mengatasi hal ini sambil memungkinkan seleksi fitur.

### 2. Urgensi
Model LGD yang tidak akurat menyebabkan pencadangan modal yang sistematis kurang atau berlebihan. Di bawah Basel III, bank harus menunjukkan ketahanan dan stabilitas model; regularisasi gabungan ElasticNet langsung mengatasi tantangan prediktor yang berkorelasi.

### 3. Pengumpulan Data & Sumber
- **Sumber Data**: Dataset risiko kredit akademik (diproses).
- **Target**: LGD (kontinu, dibatasi 0–1).
- **Fitur**: 23 kovariat kredit.

### 4. Metodologi
1. **OLS Baseline**: Model referensi tanpa regularisasi.
2. **Lasso (L1)**: Seleksi fitur via penyusutan koefisien ke nol.
3. **Ridge (L2)**: Penyusutan semua koefisien.
4. **ElasticNet (L1+L2)**: Penalti gabungan.
5. **Tuning Hiperparameter**: Pencarian grid α dan λ dengan 5-fold CV.
6. **Pemilihan Model**: RMSE, AIC, BIC.

### 5. Hasil & Dampak
- **Model Terbaik**: ElasticNet mencapai RMSE *hold-out* terendah.
- **Kejarangan Fitur**: Penalti L1 menolkan 6 dari 23 fitur → model jarang dan mudah diinterpretasi.
- **Konsistensi**: Peringkat model konsisten antara RMSE dan AIC.

### 6. Luaran Proyek & Artefak
- 📓 **Notebook Analisis**: `LGD_ElasticNet.ipynb`

---

## References
- Zou, H. & Hastie, T. (2005). *Regularization and variable selection via the elastic net.* JRSS-B.
- Basel Committee on Banking Supervision (2006). *International Convergence of Capital Measurement.*
