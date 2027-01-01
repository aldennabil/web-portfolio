---
id: "skincare-nlp"
title: "Sentiment and Word Use in Indonesian Skincare Reviews"
category: "BI and Analytics"
period: "2025"
formulaBadge: "TextBlob sentiment scores"
tags: ["NLP", "TextBlob", "Python", "Sentiment analysis", "Indonesian"]

artifacts:
  paper: ""
  r_report: ""
  poster: ""
  slides: ""
  notebooks:
    - "textblob_sentiment_review_skincare.ipynb"
  datasets: []
  cover_image: ""

gallery: []

portfolio: {"status": {"en": "Text analysis", "id": "Analisis teks"}, "summary": {"en": "The analysis pairs sentiment scores from English translations with word counts from the original Indonesian reviews.", "id": "Skor sentimen dari terjemahan bahasa Inggris disandingkan dengan frekuensi kata dalam ulasan asli berbahasa Indonesia."}, "competencyIds": ["ml", "bi"], "results": {"en": "“Kulit” appeared nine times in reviews classified as positive. “Pls” was the most frequent token in the negative group, with four occurrences.", "id": "Kata “kulit” muncul sembilan kali dalam ulasan yang diklasifikasikan positif. Singkatan “pls” paling sering muncul dalam kelompok negatif, sebanyak empat kali."}, "limitations": {"en": "Translation can change the meaning of slang or irony. The labels reflect model predictions and may differ from a reader's interpretation.", "id": "Terjemahan dapat mengubah makna bahasa gaul atau sindiran. Label sentimen dari model bisa berbeda dari penafsiran pembaca."}, "problem": {"en": "Informal spelling and slang make it difficult to identify how reviewers feel about a product.", "id": "Ejaan yang beragam dan bahasa gaul menyulitkan penafsiran pendapat pengguna tentang produk."}, "methodology": {"en": "The notebook cleaned the Indonesian reviews and retained the original text alongside each English translation. TextBlob assigned a polarity score to each translation. After grouping reviews by predicted sentiment, the analysis counted Indonesian words separately for each group.", "id": "Teks ulasan bahasa Indonesia dibersihkan dan disimpan bersama terjemahan bahasa Inggrisnya. TextBlob menghitung skor polaritas tiap terjemahan. Setelah ulasan dikelompokkan menurut prediksi sentimen, frekuensi kata dalam bahasa Indonesia dihitung untuk masing-masing kelompok."}, "interpretation": {"en": "A frequent word can identify what people discuss without revealing why they like or dislike a product. For example, the same term for skin can appear in both praise and complaints. The charts provide starting points for reading the underlying reviews in context.", "id": "Kata yang sering muncul memberi petunjuk tentang topik pembicaraan. Kata “kulit”, misalnya, bisa muncul dalam pujian maupun keluhan. Grafik frekuensi membantu memilih ulasan yang perlu dibaca kembali untuk memahami alasan pelanggan memberi penilaian tertentu."}, "image": "/images/project-covers/skincare-nlp.webp", "figures": [{"file": "figure-1.webp", "en": "Frequent terms in positive reviews", "id": "Kata yang sering muncul dalam ulasan positif"}, {"file": "figure-2.webp", "en": "Frequent terms in negative reviews", "id": "Kata yang sering muncul dalam ulasan negatif"}, {"file": "figure-3.webp", "en": "Frequent terms in neutral reviews", "id": "Kata yang sering muncul dalam ulasan netral"}, {"file": "figure-4.webp", "en": "Word cloud for positive reviews", "id": "Awan kata untuk ulasan positif"}]}
---

# Skincare Product Sentiment Analysis (Indonesian Reviews)
> *Analisis Sentimen Ulasan Produk Skincare dalam Bahasa Indonesia menggunakan TextBlob*

---

## 🇬🇧 English Version

### 📌 Executive Summary
- **Objective**: Build and evaluate a lexicon-based NLP pipeline for sentiment classification (Positive/Neutral/Negative) of Indonesian skincare product reviews, including robustness testing against noisy informal text.
- **Methodology**: Adapted TextBlob sentiment scoring to Indonesian informal language via polarity thresholds; tested pipeline on clean and noise-injected (typos, slang) dataset variants.
- **Key Outcome**: Pipeline demonstrated acceptable accuracy on clean data; noise injection testing revealed the performance degradation floor of lexicon-based methods on Bahasa Indonesia informal text, motivating transformer-based alternatives.
- **Deliverables**: Full NLP pipeline notebook (`textblob_sentiment_review_skincare.ipynb`).

### 1. Background & Problem Statement
Indonesian e-commerce platforms (Tokopedia, Shopee) host millions of product reviews containing valuable signals for product quality and customer satisfaction. English-centric tools like TextBlob perform poorly on Bahasa Indonesia without adaptation; formal Indonesian NLP resources are sparse, and informal register (slang, abbreviations) dominates consumer reviews.

### 2. Urgency
Businesses lose actionable insight when review analytics systems are either absent or performing below usable accuracy. A validated baseline pipeline — even lexicon-based — quantifies the performance gap, justifying investment in more sophisticated transformer models (IndoBERT).

### 3. Data Collection & Source

Indonesian skincare reviews and their translations for sentiment scoring.

### 4. Methodology
1. **Text Preprocessing**: Lowercasing, punctuation removal, Indonesian stopword filtering.
2. **Sentiment Scoring**: TextBlob polarity applied to translated/adapted text; threshold calibration for Indonesian informal language.
3. **Noise Robustness Testing**: Pipeline tested on noise-injected version (typos, informal slang) to evaluate real-world robustness.
4. **Evaluation**: Accuracy and confusion matrix; comparison against ground-truth labels.

### 5. Results & Impact
- **Clean Data Performance**: Pipeline achieved acceptable accuracy on clean, well-formed reviews.
- **Noise Degradation**: Noise injection measurably reduced accuracy, quantifying the limitation of lexicon-based methods for informal Bahasa Indonesia.
- **Baseline Contribution**: Establishes a reproducible baseline; performance gap justifies IndoBERT fine-tuning as next step.

### 6. Artifacts & Deliverables
- 📓 **Analysis Notebook**: `textblob_sentiment_review_skincare.ipynb`

---

## 🇮🇩 Versi Bahasa Indonesia

### 📌 Ringkasan Eksekutif
- **Tujuan**: Membangun dan mengevaluasi *pipeline* NLP berbasis leksikon untuk klasifikasi sentimen (Positif/Netral/Negatif) ulasan produk skincare dalam Bahasa Indonesia, termasuk pengujian ketahanan terhadap teks informal yang berisik.
- **Metodologi**: Mengadaptasi penilaian sentimen TextBlob ke bahasa informal Indonesia via kalibrasi ambang batas polaritas; menguji *pipeline* pada varian dataset bersih dan yang diinjeksi *noise* (typo, slang).
- **Hasil Utama**: *Pipeline* menunjukkan akurasi yang dapat diterima pada data bersih; pengujian injeksi *noise* mengungkap batas degradasi kinerja metode berbasis leksikon pada teks informal Bahasa Indonesia.
- **Luaran Proyek**: Notebook *pipeline* NLP lengkap.

### 1. Latar Belakang & Masalah
Platform e-commerce Indonesia (Tokopedia, Shopee) menampung jutaan ulasan produk yang mengandung sinyal berharga untuk kualitas produk dan kepuasan pelanggan. Alat yang berpusat pada bahasa Inggris seperti TextBlob berkinerja buruk pada Bahasa Indonesia tanpa adaptasi; sumber daya NLP formal Bahasa Indonesia masih terbatas, dan register informal (slang, singkatan) mendominasi ulasan konsumen.

### 2. Urgensi
Bisnis kehilangan insight yang dapat ditindaklanjuti ketika sistem analitik ulasan absen atau berkinerja di bawah ambang batas yang dapat digunakan. *Pipeline* baseline yang tervalidasi — meski berbasis leksikon — mengkuantifikasi kesenjangan kinerja, membenarkan investasi pada model transformer yang lebih canggih.

### 3. Pengumpulan Data & Sumber
- **Sumber Data**: Ulasan produk skincare Indonesia yang dikurasi (e-commerce).
- **Skala**: Dataset kecil yang dikurasi + varian yang diinjeksi *noise*.
- **Bahasa**: Bahasa Indonesia (register informal).
- **Label**: Positif / Netral / Negatif.

### 4. Metodologi
1. **Pra-pemrosesan Teks**: *Lowercasing*, penghapusan tanda baca, penyaringan *stopword* Indonesia.
2. **Penilaian Sentimen**: Polaritas TextBlob diterapkan pada teks yang diadaptasi; kalibrasi ambang batas.
3. **Pengujian Ketahanan Noise**: *Pipeline* diuji pada versi yang diinjeksi *noise*.
4. **Evaluasi**: Akurasi dan matriks konfusi; perbandingan dengan label kebenaran.

### 5. Hasil & Dampak
- **Kinerja Data Bersih**: *Pipeline* mencapai akurasi yang dapat diterima pada ulasan yang terbentuk dengan baik.
- **Degradasi Noise**: Injeksi *noise* mengurangi akurasi secara terukur, mengkuantifikasi keterbatasan metode berbasis leksikon.
- **Kontribusi Baseline**: Membangun baseline yang dapat direproduksi; kesenjangan kinerja membenarkan fine-tuning IndoBERT sebagai langkah berikutnya.

### 6. Luaran Proyek & Artefak
- 📓 **Notebook Analisis**: `textblob_sentiment_review_skincare.ipynb`

---

## References
- Wongkar, M. & Angdresey, A. (2019). *Sentiment Analysis using Naive Bayes and TextBlob.* ICIC.
- Koto, F. et al. (2020). *IndoLEM and IndoBERT.* COLING.
