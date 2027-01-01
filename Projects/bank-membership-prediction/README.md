---
id: "bank-insurance"
title: "Predicting Term Deposit Subscriptions from Bank Campaigns"
category: "Predictive ML"
period: "2025"
formulaBadge: "Sensitivity and specificity"
tags: ["XGBoost", "Classification", "R", "R Markdown", "Decision trees"]

artifacts:
  paper: ""
  r_report: ""
  poster: ""
  slides: ""
  notebooks: []
  datasets: []
  cover_image: ""

gallery: []

portfolio: {"status": {"en": "Classification study", "id": "Studi klasifikasi"}, "summary": {"en": "A decision tree achieved 90.2% accuracy yet missed most subscribers. XGBoost detected more than three times as many.", "id": "Akurasi pohon keputusan mencapai 90,2%, tetapi sebagian besar deposan luput dari prediksi. XGBoost mengenali lebih dari tiga kali lipat jumlah deposan."}, "competencyIds": ["ml"], "results": {"en": "XGBoost had the highest F1 score at 0.56, with 76.7% sensitivity and 88.1% specificity.", "id": "XGBoost mencatat F1 tertinggi sebesar 0,56, dengan sensitivitas 76,7% dan spesifisitas 88,1%."}, "limitations": {"en": "The choice of classification threshold depends on the cost of contacting customers and missing potential subscribers.", "id": "Ambang klasifikasi bergantung pada biaya menghubungi nasabah dan potensi kerugian jika calon deposan terlewat."}, "problem": {"en": "Few customers opened a deposit after the marketing campaign. A model could score well on accuracy while missing most subscribers.", "id": "Hanya sebagian kecil nasabah yang membuka deposito setelah kampanye pemasaran. Akurasi model bisa tinggi meski sebagian besar nasabah tersebut luput dari prediksi."}, "methodology": {"en": "The comparison included logistic regression, a decision tree, random forest and XGBoost. Sensitivity measures the share of subscribers detected. Specificity measures the share of customers who declined and were correctly identified.", "id": "Model yang dibandingkan meliputi regresi logistik, pohon keputusan, random forest, dan XGBoost. Sensitivitas mengukur proporsi deposan yang berhasil dikenali. Spesifisitas mengukur proporsi nasabah yang menolak penawaran dan diprediksi dengan benar."}, "interpretation": {"en": "The decision tree classified 90.2% of all cases correctly but identified only 20.3% of subscribers. A team choosing whom to call would miss most potential subscribers with that model. F1 gives more weight to the quality of the positive predictions.", "id": "Pohon keputusan memprediksi 90,2% seluruh kasus dengan benar, tetapi hanya mengenali 20,3% deposan. Jika model ini dipakai untuk menentukan siapa yang dihubungi, sebagian besar calon deposan akan terlewat. F1 merangkum ketepatan dan cakupan prediksi untuk kelas positif."}, "image": "/images/project-covers/bank-insurance.webp", "figures": [{"file": "figure-1.webp", "en": "Classification metrics by model", "id": "Perbandingan metrik klasifikasi tiap model"}, {"file": "figure-2.webp", "en": "XGBoost feature importance", "id": "Tingkat kepentingan fitur pada XGBoost"}]}
---

# Bank Insurance Membership Prediction
> *Prediksi Kepesertaan Nasabah pada Produk Asuransi Jiwa Bank*

---

## 🇬🇧 English Version

### 📌 Executive Summary
- **Objective**: Build a binary classification model to predict whether a bank customer will subscribe to a term insurance product, enabling targeted marketing to reduce cost per acquisition.
- **Methodology**: Trained Logistic Regression, Decision Tree, and Random Forest classifiers on ~5,300 training records; applied SMOTE for 12% positive class imbalance; optimized via AUC-ROC and precision-recall evaluation.
- **Key Outcome**: Prior campaign outcome (`poutcome = success`) was the single strongest predictor; Random Forest achieved the best AUC; customers contacted via cellular had significantly higher subscription rates than telephone-contacted customers.
- **Deliverables**: Full R Markdown analysis report (HTML).

### 1. Background & Problem Statement
Insurance cross-selling through bank channels (bancassurance) is cost-effective but requires targeting the right customers. A model predicting subscription likelihood allows marketing teams to prioritize outreach, reducing cost per acquisition and improving campaign ROI. The severe class imbalance (~12% positive) requires specialized handling to avoid trivial majority-class prediction.

### 2. Urgency
Without predictive modeling, marketing campaigns must contact all customers, inflating cost per acquisition by ~8× for bancassurance products. Deploying a classification model reduces outreach volume while increasing conversion through better targeting.

### 3. Data Collection & Source

Bank marketing records with customer characteristics, campaign history, and term deposit subscriptions.

### 4. Methodology
1. **Exploratory Analysis**: Distribution and association analysis; identified prior campaign success as the strongest predictor.
2. **Preprocessing**: One-hot encoding for categorical variables; SMOTE for class imbalance.
3. **Model Training**: Logistic Regression, Decision Tree, Random Forest with cross-validation.
4. **Evaluation**: AUC-ROC, precision-recall curve (prioritized over accuracy for imbalanced data); threshold tuning.

### 5. Results & Impact
- **Top Predictor**: `poutcome = success` (prior campaign success) was the single strongest predictor across all models.
- **Best AUC Model**: Random Forest achieved the best AUC-ROC.
- **Business Insight**: Cellular contact vs. telephone showed significantly higher subscription rates — channel optimization opportunity.
- **Interpretability**: Logistic Regression provided the most interpretable coefficients for business reporting.

### 6. Artifacts & Deliverables
- 📊 **R Markdown Report**: `Prediksi Kepesertaan Nasabah.Rmd` → rendered HTML

---

## 🇮🇩 Versi Bahasa Indonesia

### 📌 Ringkasan Eksekutif
- **Tujuan**: Membangun model klasifikasi biner untuk memprediksi apakah nasabah bank akan berlangganan produk asuransi jiwa, memungkinkan pemasaran bertarget untuk mengurangi biaya per akuisisi.
- **Metodologi**: Melatih Regresi Logistik, Pohon Keputusan, dan Random Forest pada ~5.300 data latih; menerapkan SMOTE untuk ketidakseimbangan kelas positif 12%; optimasi via AUC-ROC dan evaluasi presisi-recall.
- **Hasil Utama**: Hasil kampanye sebelumnya (`poutcome = success`) adalah prediktor tunggal terkuat; Random Forest mencapai AUC terbaik; nasabah yang dihubungi via seluler memiliki tingkat berlangganan jauh lebih tinggi.
- **Luaran Proyek**: Laporan R Markdown (HTML).

### 1. Latar Belakang & Masalah
Cross-selling asuransi melalui saluran bank (bancassurance) hemat biaya namun membutuhkan penargetan nasabah yang tepat. Ketidakseimbangan kelas yang parah (~12% positif) memerlukan penanganan khusus untuk menghindari prediksi kelas mayoritas yang trivial.

### 2. Urgensi
Tanpa pemodelan prediktif, kampanye pemasaran harus menghubungi semua nasabah, menggembungkan biaya per akuisisi ~8× untuk produk bancassurance. Model klasifikasi mengurangi volume jangkauan sambil meningkatkan konversi melalui penargetan yang lebih baik.

### 3. Pengumpulan Data & Sumber
- **Sumber Data**: Dataset pemasaran bank (Moro et al., 2014) — tersedia publik.
- **Skala**: ~5.300 data latih, ~45.000 data uji.
- **Target**: Biner — berlangganan asuransi jiwa (ya/tidak).
- **Fitur Utama**: Usia, pekerjaan, status perkawinan, pendidikan, jenis kontak, hasil kampanye sebelumnya.
- **Ketidakseimbangan**: ~12% kelas positif.

### 4. Metodologi
1. **Eksplorasi Data**: Analisis distribusi dan asosiasi; mengidentifikasi keberhasilan kampanye sebelumnya sebagai prediktor terkuat.
2. **Pra-pemrosesan**: *One-hot encoding* untuk variabel kategorikal; SMOTE untuk ketidakseimbangan kelas.
3. **Pelatihan Model**: Regresi Logistik, Pohon Keputusan, Random Forest dengan *cross-validation*.
4. **Evaluasi**: AUC-ROC, kurva presisi-recall; penyetelan ambang batas.

### 5. Hasil & Dampak
- **Prediktor Teratas**: `poutcome = success` adalah prediktor tunggal terkuat di semua model.
- **Model AUC Terbaik**: Random Forest mencapai AUC-ROC terbaik.
- **Insight Bisnis**: Kontak seluler vs. telepon menunjukkan tingkat berlangganan yang jauh lebih tinggi.
- **Interpretabilitas**: Regresi Logistik memberikan koefisien yang paling mudah diinterpretasi untuk pelaporan bisnis.

### 6. Luaran Proyek & Artefak
- 📊 **Laporan R Markdown**: `Prediksi Kepesertaan Nasabah.Rmd`

---

## References
- Moro, S., Cortez, P. & Rita, P. (2014). *A data-driven approach to predict the success of bank telemarketing.* Decision Support Systems.
