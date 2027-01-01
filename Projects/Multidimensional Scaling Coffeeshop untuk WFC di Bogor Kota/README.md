---
id: "coffeeshop"
title: "Bogor Coffee Shops: Workspaces, Ambience and Taste"
category: "Market Intelligence"
period: "2025"
formulaBadge: "Multidimensional scaling and sentiment analysis"
tags: ["Review analysis", "MDS", "Python", "Sentiment analysis", "Google Maps"]

artifacts:
  paper: ""
  r_report: ""
  poster: ""
  slides: ""
  notebooks:
    - "Bogor Coffee Wars Mengungkap Peta Persaingan Segmen Work From Cafe vs Lifestyle Menggunakan Analisis Data Ulasan Google Maps.ipynb"
    - "Text Analysis.ipynb"
  datasets:
    - "MDS Final.xlsx"
    - "Hasil Sentimen Analysis Final.xlsx"
    - "Text Analysis Baseline Result.xlsx"
  cover_image: "Hasil_MDS_CoffeeShop.png"

gallery:
  - "/artifacts/coffeeshop/Hasil_MDS_CoffeeShop.png"
  - "/artifacts/coffeeshop/plot_cell_23_1.png"
  - "/artifacts/coffeeshop/plot_text_analysis_22.png"

portfolio: {"spotlightOrder": 4, "status": {"en": "Personal project", "id": "Proyek pribadi"}, "summary": {"en": "Google Maps reviews reveal which cafés customers describe in similar terms, even when the venues are far apart.", "id": "Peta persepsi dari ulasan Google Maps menunjukkan kedai yang dinilai serupa oleh pelanggan meski letaknya berjauhan."}, "competencyIds": ["statistics", "bi"], "contribution": {"en": "I analyzed customer reviews from Google Maps and mapped similarities between coffee shops in Bogor.", "id": "Saya menganalisis ulasan pelanggan di Google Maps dan memetakan kemiripan antarkedai kopi di Bogor."}, "problem": {"en": "Reviews describe individual visits. I wanted to see which cafés customers described in similar terms.", "id": "Setiap ulasan menceritakan pengalaman satu pengunjung. Saya ingin mengetahui kedai mana saja yang dinilai serupa oleh pelanggan."}, "methodology": {"en": "The notebook scores words associated with taste, ambience and facilities for working.\n\nThe analysis assigned each café an attribute profile based on review sentiment. It calculated Euclidean distances between standardized profiles, then projected those differences onto a two-dimensional map using MDS.", "id": "Notebook memberi skor pada kata yang berkaitan dengan rasa, suasana, dan fasilitas untuk bekerja.\n\nAnalisis ini menyusun profil atribut setiap kedai berdasarkan sentimen ulasan. Jarak Euclidean dihitung untuk setiap pasangan profil yang telah dibakukan, lalu dipetakan ke dua dimensi menggunakan MDS."}, "results": {"en": "Reviewers singled out Titik Kumpul for work facilities and Kopi Wangsa for taste. The map shows how their profiles compare with other cafés in Bogor.", "id": "Ulasan pelanggan menonjolkan fasilitas bekerja di Titik Kumpul dan cita rasa di Kopi Wangsa. Peta memperlihatkan posisi kedua kedai tersebut dibandingkan dengan kedai lain di Bogor."}, "limitations": {"en": "Online reviewers may not represent all customers. Distances on the map reflect only the attributes I analyzed.", "id": "Penulis ulasan daring belum tentu mewakili seluruh pelanggan. Jarak pada peta hanya mencerminkan atribut yang saya analisis."}, "image": "/images/project-covers/coffeeshop.webp", "interpretation": {"en": "Two nearby points represent cafés with similar review profiles, even if the venues are far apart in the city. The distance summarizes several attributes, so individual comments remain useful for identifying which facilities or menu items shaped a rating.", "id": "Dua titik yang berdekatan mewakili kedai dengan profil ulasan serupa meski lokasi fisiknya berjauhan. Jarak pada peta merangkum beberapa atribut. Komentar pelanggan membantu menjelaskan fasilitas atau menu yang mendasari penilaian tersebut."}, "figures": [{"file": "figure-1.webp", "en": "Perceptual map of Bogor cafés", "id": "Peta persepsi kedai kopi di Bogor"}]}
---

# Bogor Coffee Wars: MDS & Sentiment NLP
> *Mengungkap Peta Persaingan Segmen Work-From-Cafe (WFC) vs Lifestyle Menggunakan Analisis Data Ulasan Google Maps dan 2D Multidimensional Scaling*

---

## 🇬🇧 English Version

### 📌 Executive Summary
- **Objective**: Map consumer perceptual positioning and competitive differentiation between Work-From-Cafe (WFC) and Social Lifestyle coffee shop venues in Bogor Kota.
- **Methodology**: Scraped 1,500+ Google Maps customer reviews, conducted Indonesian NLP sentiment and aspect-based keyword extraction, and modeled perceptual competitive proximity using 2D Multidimensional Scaling (MDS).
- **Key Outcome**: Quantified distinct spatial market clustering showing high-productivity venues differentiate strictly on Wi-Fi stability, power outlet density, and ambient noise, whereas lifestyle cafes dominate on aesthetic ambiance and specialty beverages.
- **Deliverables**: End-to-end Jupyter analysis notebooks, processed sentiment datasets, and 2D MDS perceptual map visualizations.

### 1. Background & Problem Statement
The coffee shop industry in Bogor Kota has experienced rapid saturation, splitting consumer demand into two divergent behavioral archetypes: remote workers seeking high-productivity Work-From-Cafe (WFC) spaces versus lifestyle visitors seeking aesthetic social hangouts. Business owners frequently fail to differentiate their marketing and spatial layouts, resulting in mixed-brand confusion and suboptimal customer retention.

### 2. Urgency
With rising commercial real estate lease costs in Bogor, coffee shop operators need empirical market intelligence regarding which functional and emotional attributes drive customer loyalty before choosing venue concepts and equipment investments.

### 3. Data Collection & Source

Customer reviews of coffee shops in Bogor from Google Maps.

### 4. Methodology
1. **Natural Language Processing & Sentiment Scoring**: Built text parsing pipelines in Python to extract attribute mentions and compute polarity sentiment indices across venues.
2. **Euclidean Distance Dissimilarity Matrix**: Constructed symmetric cross-venue dissimilarity matrices based on standardized attribute sentiment ratings.
3. **2D Non-Metric Multidimensional Scaling (MDS)**: Reduced multi-attribute distance spaces into an interpretable 2-dimensional perceptual map while minimizing Kruskal's Stress formula ($S < 0.10$).
4. **Cluster Interpretation**: Mapped orthogonal axes representing *Productivity vs Leisure* and *Affordability vs Premium Specialty Experience*.

### 5. Results & Business Impact
- **Perceptual Separation**: Clear spatial isolation between dedicated WFC brands (clustered tightly around functional utilities) and lifestyle cafes (clustered on visual aesthetics and menu novelty).
- **Actionable Strategy**: Identified an underserved "hybrid niche"—quiet productive spaces with artisanal specialty coffee—representing an open market expansion opportunity.

### 6. Artifacts & Deliverables
- 📓 **Primary Analysis Notebook**: `Bogor Coffee Wars Mengungkap Peta Persaingan Segmen Work From Cafe vs Lifestyle Menggunakan Analisis Data Ulasan Google Maps.ipynb`
- 📓 **Text Analysis Notebook**: `Text Analysis.ipynb`
- 💾 **MDS Distance Matrix Dataset**: `MDS Final.xlsx`
- 💾 **Sentiment Results Dataset**: `Hasil Sentimen Analysis Final.xlsx`
- 🖼️ **2D Perceptual Map**: `Hasil_MDS_CoffeeShop.png`

---

## 🇮🇩 Versi Bahasa Indonesia

### 📌 Ringkasan Eksekutif
- **Tujuan**: Memetakan persepsi konsumen dan diferensiasi persaingan antara segmen *Work-From-Cafe* (WFC) dan *Lifestyle Coffee Shop* di Kota Bogor.
- **Metodologi**: Melakukan *scraping* ulasan Google Maps, menerapkan *Natural Language Processing* (NLP) untuk analisis sentimen Bahasa Indonesia, dan memodelkan peta persepsi menggunakan *2D Multidimensional Scaling* (MDS).
- **Hasil Utama**: Mengidentifikasi pemisahan klaster yang jelas: kafe WFC bersaing ketat pada keandalan Wi-Fi, colokan listrik, dan ketenangan, sementara kafe gaya hidup unggul pada estetika visual dan variasi menu.
- **Luaran Proyek**: *Jupyter Notebook* lengkap, dataset analisis teks & sentimen, matriks jarak MDS, dan visualisasi peta persepsi 2D.

### 1. Latar Belakang & Masalah
Pertumbuhan kedai kopi di Kota Bogor mengalami saturasi tinggi, membagi konsumen ke dalam dua preferensi utama: pekerja *remote*/mahasiswa yang membutuhkan tempat WFC produktif, serta pengunjung sosial yang mencari suasana estetis untuk berkumpul. Banyak pemilik kafe kesulitan memposisikan mereknya secara tegas, sehingga konsep ruang dan strategi pemasaran menjadi tidak fokus.

### 2. Urgensi
Tingginya biaya sewa lokasi menuntut pemilik bisnis memahami atribut apa yang paling menentukan kepuasan segmen sasarannya sebelum mengalokasikan modal untuk renovasi interior atau fasilitas kerja.

### 3. Pengumpulan Data & Sumber
- **Sumber Data**: Ulasan teks ulasan dan rating bintang 1–5 hasil *scraping* Google Maps pada kedai kopi terkemuka di Kota Bogor.
- **Atribut yang Dianalisis**: Kecepatan Wi-Fi, ketersediaan colokan listrik, tingkat kebisingan (*ambience*), kenyamanan tempat duduk, rasa kopi, dan keterjangkauan harga.
- **Pra-pemrosesan Teks**: Pembersihan *noise*, *stopword removal* Bahasa Indonesia, normalisasi bahasa gaul/singkatan, dan pelabelan sentimen.

### 4. Metodologi
1. **Pemrosesan Bahasa Alami (NLP)**: Ekstraksi frekuensi kata kunci aspek dan kalkulasi skor polaritas sentimen ulasan pengunjung.
2. **Matriks Ketidaksamaan (*Dissimilarity Matrix*)**: Menghitung jarak Euclidean antar-kafe berdasarkan profil sentimen atribut layanan.
3. **Multidimensional Scaling 2D**: Mereduksi dimensi matriks jarak ke dalam ruang koordinat 2 dimensi dengan menjaga nilai *Stress* Kruskal tetap rendah ($S < 0.10$).
4. **Interpretasi Sumbu Perseptual**: Mengidentifikasi sumbu horizontal (Fungsional WFC vs Rekreasi Sosial) dan sumbu vertikal (Ekonomis vs Premium).

### 5. Hasil & Dampak Bisnis
- **Peta Posisi Pasar**: Terpetakannya posisi masing-masing kafe secara objektif, memperlihatkan klaster kafe yang kuat untuk kerja vs kafe yang hanya diminati untuk foto/nongkrong.
- **Peluang Pasar Baru**: Ditemukannya *gap* pasar pada segmen *hybrid*—kafe dengan fasilitas kerja yang tenang namun tetap menyajikan kopi *specialty* berkualitas tinggi.

### 6. Luaran Proyek & Artefak
- 📓 **Notebook Analisis Utama**: `Bogor Coffee Wars Mengungkap Peta Persaingan Segmen Work From Cafe vs Lifestyle Menggunakan Analisis Data Ulasan Google Maps.ipynb`
- 📓 **Notebook Pemrosesan Teks**: `Text Analysis.ipynb`
- 💾 **Dataset Matriks Jarak MDS**: `MDS Final.xlsx`
- 💾 **Dataset Hasil Sentimen**: `Hasil Sentimen Analysis Final.xlsx`
- 🖼️ **Visualisasi Peta Persepsi 2D**: `Hasil_MDS_CoffeeShop.png`

---
