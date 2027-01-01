---
id: "olist"
title: "Olist: Delivery Delays and Customer Ratings in Brazil"
category: "BI and Analytics"
period: "2016 - 2018"
tags: ["E-commerce", "Python", "pandas", "Customer reviews", "Data visualization"]
artifacts:
  extra:
    - label: "Analysis script"
      file: "olist.py"
portfolio: {"status": {"en": "Order data", "id": "Data pesanan"}, "summary": {"en": "Across 95,824 rated orders, customers gave lower scores to deliveries that missed the estimated date.", "id": "Dari 95.824 pesanan yang mendapat ulasan, pelanggan memberi nilai lebih rendah pada pesanan yang tiba melewati tanggal estimasi."}, "problem": {"en": "A delivery can miss its estimated date by just a few hours or by several days. How do ratings differ between orders that meet the promised date and those that arrive later?", "id": "Pesanan dapat melewati estimasi pengiriman beberapa jam atau beberapa hari. Bagaimana perbedaan penilaian pelanggan antara pesanan yang tiba sesuai estimasi dan yang terlambat?"}, "limitations": {"en": "The rating comparison excludes orders without a review. Product quality, seller performance and the length of the delay may also influence ratings. This comparison alone cannot establish the effect of a delay.", "id": "Perbandingan nilai tidak mencakup pesanan tanpa ulasan. Kualitas produk, kinerja penjual, dan lama keterlambatan juga dapat memengaruhi penilaian. Selisih rata-rata ini belum cukup untuk mengukur pengaruh keterlambatan secara terpisah."}, "competencyIds": ["statistics", "bi", "etl"], "methodology": {"en": "Of 99,441 orders, 96,478 were marked delivered and 96,470 had both relevant dates. An order counted as late if its actual delivery date fell after the estimated calendar date. Reviews were averaged within each order before joining them to deliveries, giving every rated order equal weight.", "id": "Dari 99.441 pesanan, 96.478 berstatus terkirim dan 96.470 memiliki kedua tanggal yang diperlukan. Pesanan dianggap terlambat jika tanggal penerimaan melewati tanggal estimasi. Nilai ulasan dirata-ratakan per pesanan sebelum digabungkan dengan data pengiriman agar tiap pesanan berbobot sama."}, "results": {"en": "On-time orders averaged 4.29 out of 5 across 89,443 rated orders. The 6,381 rated orders that arrived late averaged 2.27.", "id": "Sebanyak 89.443 pesanan tepat waktu mendapat nilai rata-rata 4,29 dari 5. Rata-rata nilai untuk 6.381 pesanan yang terlambat mencapai 2,27."}, "interpretation": {"en": "Across all deliveries with complete dates, 6,534 arrived late (6.77%). The quarterly chart groups orders by purchase date and includes only full quarters from 2017 through June 2018. The late share peaked at 12.88% in the first quarter of 2018 within that window.", "id": "Dari seluruh pesanan terkirim dengan tanggal lengkap, 6.534 terlambat (6,77%). Grafik triwulanan mengelompokkan pesanan berdasarkan tanggal pembelian dan hanya mencakup triwulan penuh dari awal 2017 hingga Juni 2018. Dalam periode itu, proporsi keterlambatan tertinggi mencapai 12,88% pada triwulan pertama 2018."}, "image": "/images/project-covers/olist.webp", "figures": [{"file": "figure-1.svg", "en": "Review scores by delivery status", "id": "Skor ulasan menurut ketepatan waktu pengiriman"}, {"file": "figure-2.svg", "en": "Late delivery rates by quarter", "id": "Persentase pengiriman terlambat menurut triwulan pembelian"}]}
---

# Olist delivery performance

### 3. Data Collection & Source

Brazilian E-Commerce Public Dataset by Olist. Orders and reviews are joined by order ID. All public figures use aggregates.

### Reproduction

Run `python olist.py "<folder containing Olist CSVs>"` with pandas and matplotlib installed. The script reads olist_orders_dataset.csv and olist_order_reviews_dataset.csv. It averages multiple reviews per order and compares delivery dates at calendar-day precision.
