---
id: "nox-stacked"
title: "Forecasting NOx Concentrations with Sensor Data"
category: "Predictive ML"
period: "2026"
formulaBadge: "Stacking with ridge regression"
tags: ["Stacking", "Ridge regression", "Python", "Time series", "Air quality"]

artifacts:
  paper: ""
  r_report: ""
  poster: ""
  slides: ""
  notebooks: []
  datasets: []
  cover_image: ""

gallery: []

portfolio: {"status": {"en": "Forecasting study", "id": "Studi peramalan"}, "summary": {"en": "Combining three models improved average accuracy, but sharp pollution spikes remained difficult to predict.", "id": "Gabungan tiga model menurunkan rata-rata galat, tetapi lonjakan polusi yang tajam masih sulit diprediksi."}, "competencyIds": ["ml"], "results": {"en": "The stacked model recorded an RMSE of 50.73 and MAE of 33.90. The best individual model, a multilayer perceptron, recorded 52.52 and 36.19.", "id": "Model stacking mencatat RMSE 50,73 dan MAE 33,90. Model tunggal terbaik, yaitu multilayer perceptron, menghasilkan RMSE 52,52 dan MAE 36,19."}, "limitations": {"en": "The model tended to underestimate extreme spikes in NOx concentration.", "id": "Prediksi model cenderung terlalu rendah saat konsentrasi NOx melonjak tajam."}, "problem": {"en": "Sensor readings contained gaps and sudden peaks. The challenge was to predict fluctuations without using information from future observations.", "id": "Data sensor memuat nilai yang hilang dan lonjakan mendadak. Model perlu memperkirakan perubahan konsentrasi tanpa menggunakan informasi dari masa depan."}, "methodology": {"en": "Before training, the analysis removed rows without measured NOx and excluded other reference measurements that could leak information into the prediction.\n\nThe model used lagged NOx readings and rolling summaries to capture recent conditions. A ridge model learned how to weight the three sets of predictions. RMSE, MAE and R² were compared on the same evaluation data.", "id": "Sebelum pelatihan, baris tanpa pengukuran NOx dan variabel acuan lain yang berpotensi menyebabkan kebocoran informasi dikeluarkan.\n\nModel menggunakan nilai NOx periode sebelumnya dan ringkasan bergerak untuk menangkap kondisi terkini. Regresi ridge menentukan bobot tiga kelompok prediksi. RMSE, MAE, dan R² dibandingkan pada data evaluasi yang sama."}, "interpretation": {"en": "Combining predictions reduced both average absolute error and the error measure most sensitive to large misses. The residual distribution still shows a long tail. A forecast used to flag high concentrations would need a separate assessment of errors during peaks.", "id": "Penggabungan prediksi menurunkan rata-rata galat absolut dan RMSE yang lebih peka terhadap galat besar. Distribusi residual masih memiliki ekor panjang. Jika ramalan digunakan untuk menandai konsentrasi tinggi, galat saat terjadi lonjakan perlu dievaluasi tersendiri."}, "image": "/images/project-covers/nox-stacked.webp", "figures": [{"file": "figure-1.webp", "en": "Distribution of prediction residuals", "id": "Distribusi residual prediksi"}, {"file": "figure-2.webp", "en": "Feature importance for the NOx model", "id": "Tingkat kepentingan fitur model NOx"}, {"file": "figure-3.webp", "en": "How sensor readings influence the model’s predictions", "id": "Kontribusi pembacaan sensor terhadap prediksi model"}]}
---

# NOx Emissions Prediction: Stacked Regression Ensemble
> *Prediksi Emisi NOx dengan Stacked Regression Ensemble — DBS Datamatika 2026*

---

## 🇬🇧 English Version

### 📌 Executive Summary
- **Objective**: Build an ensemble stacking model to predict nitrogen oxide (NOx) emissions for the DBS Datamatika 2026 competition, leveraging the complementary strengths of multiple regression base learners.
- **Methodology**: Stacked generalization combining Ridge, Random Forest, XGBoost, and LightGBM base learners with a Ridge meta-learner; out-of-fold predictions used as meta-features to prevent data leakage.
- **Key Outcome**: Stacked ensemble outperformed all individual base learners on held-out RMSE, consistent with ensemble theory; no single base learner dominated all 5-fold CV folds.
- **Deliverables**: Full competition notebook (`base_model_stacked_regression.ipynb`).

### 1. Background & Problem Statement
Accurate NOx emission prediction supports regulatory compliance and environmental monitoring. Single-model baselines plateau in performance due to the complementary nature of errors across different algorithm families — tree-based vs. linear — creating an opportunity for stacking to extract residual signal.

### 2. Urgency
NOx is a primary regulated air pollutant. Regulatory agencies require accurate real-time monitoring and forecasting models. Competition-grade ensemble methods are directly applicable to industrial sensor systems and emission compliance tracking.

### 3. Data Collection & Source

Air quality sensor observations from the UCI Air Quality dataset.

### 4. Methodology
1. **Baseline Models**: Linear Regression, Ridge, Lasso as performance anchors.
2. **Base Learners**: Random Forest, XGBoost, LightGBM, SVR.
3. **Stacking**: Out-of-fold predictions from base learners → Ridge meta-learner (prevents data leakage).
4. **Cross-Validation**: 5-fold stratified CV for stable performance estimates.
5. **Comparison**: Systematic RMSE and MAE benchmarking across all base and stacked models.

### 5. Results & Impact
- **Winner**: Stacked Ensemble achieved the best RMSE and MAE across all evaluated models.
- **Complementarity**: No single base learner dominated all folds — stacking exploited uncorrelated errors.
- **Feature Importance**: Consistent ranking across tree-based models indicated stable signal in combustion variables.
- **Meta-Learner Efficiency**: Ridge meta-learner required only 5 features (OOF predictions) to surpass any individual model.

### 6. Artifacts & Deliverables
- 📓 **Competition Notebook**: `base_model_stacked_regression.ipynb`

---

## 🇮🇩 Versi Bahasa Indonesia

### 📌 Ringkasan Eksekutif
- **Tujuan**: Membangun model *ensemble stacking* untuk memprediksi emisi nitrogen oksida (NOx) pada kompetisi DBS Datamatika 2026, memanfaatkan kekuatan komplementer beberapa *base learner* regresi.
- **Metodologi**: *Stacked generalization* menggabungkan Ridge, Random Forest, XGBoost, dan LightGBM sebagai *base learner* dengan Ridge *meta-learner*; prediksi *out-of-fold* digunakan sebagai *meta-feature* untuk mencegah kebocoran data.
- **Hasil Utama**: *Ensemble stacked* mengungguli semua *base learner* individual dalam RMSE *hold-out*; tidak ada satu model pun yang mendominasi semua fold 5-fold CV.
- **Luaran Proyek**: Notebook kompetisi lengkap (`base_model_stacked_regression.ipynb`).

### 1. Latar Belakang & Masalah
Prediksi emisi NOx yang akurat mendukung kepatuhan regulasi dan pemantauan lingkungan. *Baseline* model tunggal mencapai batas kinerja karena sifat komplementer kesalahan antar-keluarga algoritma berbeda.

### 2. Urgensi
NOx adalah polutan udara yang diatur secara primer. Lembaga regulasi membutuhkan model pemantauan dan prakiraan *real-time* yang akurat. Metode *ensemble* tingkat kompetisi langsung diterapkan pada sistem sensor industri dan pelacakan kepatuhan emisi.

### 3. Pengumpulan Data & Sumber
- **Sumber Data**: Dataset kompetisi DBS Datamatika 2026 (tidak dapat didistribusikan ulang secara publik).
- **Target**: Tingkat emisi NOx (kontinu).
- **Fitur**: Variabel proses pembakaran, parameter operasional.
- **Metrik Evaluasi**: RMSE pada set uji *hold-out*.

### 4. Metodologi
1. **Model Baseline**: Regresi Linear, Ridge, Lasso sebagai jangkar kinerja.
2. **Base Learner**: Random Forest, XGBoost, LightGBM, SVR.
3. **Stacking**: Prediksi OOF dari *base learner* → Ridge *meta-learner*.
4. **Cross-Validation**: 5-fold stratified CV.
5. **Perbandingan**: Benchmarking RMSE dan MAE sistematis.

### 5. Hasil & Dampak
- **Model Terbaik**: *Stacked Ensemble* mencapai RMSE dan MAE terbaik di antara semua model.
- **Komplementaritas**: Tidak ada *base learner* yang mendominasi semua fold.
- **Efisiensi Meta-Learner**: Ridge *meta-learner* hanya membutuhkan 5 fitur (prediksi OOF) untuk melampaui model individual mana pun.

### 6. Luaran Proyek & Artefak
- 📓 **Notebook Kompetisi**: `base_model_stacked_regression.ipynb`

---

## References
- Wolpert, D.H. (1992). *Stacked generalization.* Neural Networks, 5(2), 241–259.
- DBS Datamatika 2026 Competition.
