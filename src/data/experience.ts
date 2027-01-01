import { Experience } from '../types'

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: 'brin',
    role: 'Data Engineering Intern, NAVIGASI Platform',
    organization: 'National Research and Innovation Agency (BRIN)',
    period: 'Sep 2026 - Dec 2026',
    summary: "I worked on commodity price forecasting and data integration for BRIN's NAVIGASI platform. I also developed a model to rank industrial commodities.",
    highlights: [
      'Built an LSTM pipeline to forecast monthly prices one, three, and five years ahead. I tuned the model with Optuna and compared its MAE with a naive forecast.',
      'Ranked 23 priority commodities in Python using five indicators, input-output multipliers from BPS, and AHP weights.',
      'Worked with nine other interns to clean and combine data in Python and PostgreSQL. The datasets covered over 2.84 million trade records, over 382,000 patents, and 54,600 price observations.',
      'The team checked the pipeline with over 914 unit tests and 187 PostgreSQL integration tests.',
    ],
    indonesian: {
      role: 'Peserta Magang Data Engineering, Platform NAVIGASI',
      organization: 'Badan Riset dan Inovasi Nasional (BRIN)',
      period: 'Sep 2026 - Des 2026',
      summary: 'Selama magang di BRIN, saya mengembangkan model peramalan harga dan pemeringkatan komoditas industri untuk platform NAVIGASI. Saya juga membantu tim mengintegrasikan data dari berbagai sumber.',
      highlights: [
        'Saya membangun pipeline LSTM untuk meramalkan harga bulanan satu, tiga, dan lima tahun ke depan. Saya menyetel model dengan Optuna dan membandingkan MAE model dengan MAE peramalan naif.',
        'Saya menyusun peringkat 23 komoditas prioritas di Python menggunakan lima indikator, angka pengganda dari tabel input-output BPS, dan bobot AHP.',
        'Bersama sembilan peserta magang lainnya, saya membersihkan dan menggabungkan data dengan Python dan PostgreSQL. Data tersebut mencakup lebih dari 2,84 juta catatan perdagangan, lebih dari 382 ribu paten, dan 54.600 catatan harga.',
        'Tim melakukan lebih dari 914 uji unit dan 187 uji integrasi PostgreSQL untuk memeriksa hasil pengolahan data.',
      ],
    },
    badgeText: 'BRIN NAVIGASI',
    badgeGradient: 'linear-gradient(135deg, #c83709, #21201e)',
    images: [
      {
        src: '/images/experience/brin-1.jpg',
        srcSet: '/images/experience/brin-1-480.webp 480w, /images/experience/brin-1-960.webp 960w',
        alt: 'Alden Nabil Wibowo Effendy and IPB Statistics interns at BRIN',
        altId: 'Alden dan peserta magang Statistika IPB di BRIN',
      },
      {
        src: '/images/experience/brin-2.jpg',
        srcSet: '/images/experience/brin-2-480.webp 480w, /images/experience/brin-2-960.webp 960w',
        alt: 'NAVIGASI Platform internship cohort at BRIN',
        altId: 'Peserta magang platform NAVIGASI di BRIN',
      },
      {
        src: '/images/experience/brin-3.jpg',
        srcSet: '/images/experience/brin-3-480.webp 480w, /images/experience/brin-3-960.webp 960w',
        alt: 'Visit at the BJ Habibie aircraft monument at BRIN Serpong',
        altId: 'Kunjungan ke monumen pesawat B.J. Habibie di BRIN Serpong',
      },
    ],
  },
]
