import { Experience } from '../types'

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: 'brin',
    role: 'Data Engineer Intern at NAVIGASI Platform',
    organization: 'National Research and Innovation Agency (BRIN)',
    period: 'Sep 2026 - Dec 2026',
    summary:
      'Developed a Deep Learning (LSTM + Optuna) commodity price forecasting pipeline, a 5-indicator BPS Input-Output/AHP scoring model for 23 priority industrial commodities, and multi-source Python and PostgreSQL integration on the live BRIN-NAVIGASI platform.',
    highlights: [
      'Developed and validated a monthly commodity price forecasting pipeline using Deep Learning (LSTM) and Optuna across 1-, 3-, and 5-year horizons, applying automated model benchmarking (MAE vs. naive baseline).',
      'Built a 5-indicator scoring model in Python using BPS Input-Output multipliers and AHP weighting to evaluate and rank 23 priority industrial commodities on the live BRIN-NAVIGASI platform.',
      'Integrated and cleaned multi-source datasets (2.84M+ trade records, 382K+ patents, 54.6K prices) in Python and PostgreSQL within a 10-intern team, enforcing data reliability through 914+ unit tests and 187 PostgreSQL integration tests.',
    ],
    badgeText: 'BRIN NAVIGASI',
    badgeGradient: 'linear-gradient(135deg, #c83709, #21201e)',
    images: [
      {
        src: '/images/experience/brin-1.jpg',
        alt: 'Alden Nabil Wibowo Effendy and IPB Statistics interns at BRIN',
      },
      {
        src: '/images/experience/brin-2.jpg',
        alt: 'NAVIGASI Platform internship cohort at BRIN',
      },
      {
        src: '/images/experience/brin-3.jpg',
        alt: 'Visit at the BJ Habibie aircraft monument at BRIN Serpong',
      },
    ],
  },
]
