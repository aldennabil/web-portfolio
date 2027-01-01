import { LocalizedText, TechnicalTool } from '../types'

export interface Subskill extends LocalizedText {
  key: string
  projectIds: string[]
}

export interface SkillCategory {
  id: string
  label: LocalizedText
  intersection: LocalizedText
  subskills: Subskill[]
  projectIds: string[]
}

export const UNIQUE_INTERSECTION = {
  id: 'intersection',
  title: {
    en: 'Applied Data Science',
    id: 'Applied Data Science',
  },
  shortLabel: {
    en: 'Combined skills',
    id: 'Keterkaitan keahlian',
  },
  meaning: {
    en: 'I use statistical models to study patterns and uncertainty. I build data pipelines and dashboards so others can explore the results.',
    id: 'Saya menggunakan model statistik untuk menelaah pola dan mengukur ketidakpastian. Saya juga membangun pipeline data dan dashboard agar orang lain dapat menelusuri hasil analisis.',
  },
  directionNote: {
    en: 'I focus on statistical modeling, forecasting, and data engineering. I am also learning to deploy and monitor machine learning models.',
    id: 'Fokus saya saat ini adalah pemodelan statistik, peramalan, dan rekayasa data. Saya juga sedang mempelajari cara menerapkan dan memantau model machine learning.',
  },
  multiplierLabel: { en: 'Supporting skills', id: 'Keahlian pendukung' },
  multiplierTraits: {
    en: 'Communication · Presentation · Leadership',
    id: 'Komunikasi · Presentasi · Kepemimpinan',
  },
  multiplierOutcome: { en: 'Clearer findings', id: 'Hasil yang mudah dipahami' },
  projectIds: ['gammafest', 'deka', 'commodity-ts', 'finsight'],
  subskillKeys: ['forecasting', 'bayesian', 'etl', 'risk', 'leadership'],
} as const

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'statistical-science',
    label: { en: 'Statistical Science', id: 'Statistika' },
    intersection: {
      en: 'I fit statistical models, check their assumptions, and estimate uncertainty in forecasts.',
      id: 'Saya menyusun model statistik, memeriksa asumsinya, dan mengukur ketidakpastian dalam peramalan.',
    },
    subskills: [
      {
        en: 'Time series and forecasting',
        id: 'Deret waktu and peramalan',
        key: 'forecasting',
        projectIds: ['commodity-ts'],
      },
      {
        en: 'Bayesian and spatial modeling',
        id: 'Pemodelan Bayesian and spasial',
        key: 'bayesian',
        projectIds: ['bayesian-spatial'],
      },
      {
        en: 'Hypothesis testing and inference',
        id: 'Pengujian hipotesis and inferensi',
        key: 'inference',
        projectIds: [
          'consulting-anova',
          'cox-heart',
          'hiv-survival',
          'boxcox-gdp',
        ],
      },
      {
        en: 'Model assumptions and diagnostics',
        id: 'Asumsi and diagnostik model',
        key: 'diagnostics',
        projectIds: [
          'consulting-anova',
          'boxcox-gdp',
          'hiv-survival',
          'cox-heart',
        ],
      },
      {
        en: 'Statistical learning and optimization',
        id: 'Pembelajaran statistik and optimasi',
        key: 'classification',
        projectIds: ['gammafest', 'superconductor', 'bank-insurance', 'agrimine'],
      },
    ],
    projectIds: [
      'commodity-ts',
      'bayesian-spatial',
      'superconductor',
      'gammafest',
      'consulting-anova',
    ],
  },
  {
    id: 'data-ml-engineering',
    label: { en: 'Data and ML Engineering', id: 'Rekayasa Data and ML' },
    intersection: {
      en: 'I build ETL pipelines to clean and combine data from different sources. I use that data to develop features for models and build dashboards.',
      id: 'Saya membangun pipeline ETL untuk membersihkan dan menggabungkan data dari berbagai sumber. Data ini saya gunakan untuk menyusun fitur model dan membuat dashboard.',
    },
    subskills: [
      {
        en: 'ETL and data pipelines',
        id: 'ETL and pipeline data',
        key: 'etl',
        projectIds: ['deka', 'finsight', 'susenas'],
      },
      {
        en: 'SQL and relational databases',
        id: 'SQL and basis data relasional',
        key: 'sql',
        projectIds: ['deka'],
      },
      {
        en: 'Data cleaning and feature engineering',
        id: 'Pembersihan data and rekayasa fitur',
        key: 'cleaning-features',
        projectIds: [
          'gammafest',
          'deka',
          'finsight',
          'bank-insurance',
          'gsmarena-psd',
        ],
      },
      {
        en: 'Dashboard development',
        id: 'Pengembangan dashboard',
        key: 'dashboards',
        projectIds: ['deka', 'finsight', 'susenas'],
      },
      {
        en: 'Python and R workflows',
        id: 'Alur kerja Python and R',
        key: 'python-r',
        projectIds: [
          'gammafest',
          'commodity-ts',
          'coffeeshop',
          'bayesian-spatial',
          'consulting-anova',
        ],
      },
    ],
    projectIds: ['deka', 'finsight', 'gammafest', 'susenas', 'gsmarena-psd', 'olist'],
  },
  {
    id: 'risk-decision',
    label: { en: 'Risk and Decision Analytics', id: 'Analitik Risiko and Keputusan' },
    intersection: {
      en: 'I use survival analysis to study when customers leave a bank and multivariate methods to compare customer preferences.',
      id: 'Saya menggunakan analisis survival untuk mengkaji kapan nasabah berhenti menggunakan layanan bank dan metode multivariat untuk membandingkan preferensi pelanggan.',
    },
    subskills: [
      {
        en: 'Customer retention and survival analysis',
        id: 'Retensi nasabah and analisis survival',
        key: 'risk',
        projectIds: ['credit-risk-ka', 'hiv-survival', 'cox-heart', 'finsight'],
      },
      {
        en: 'Multivariate and market analysis',
        id: 'Analisis multivariat and pasar',
        key: 'multivariate',
        projectIds: ['coffeeshop', 'stunting-sem', 'minyakita'],
      },
      {
        en: 'Exploratory and economic analysis',
        id: 'Analisis eksploratif and ekonomi',
        key: 'eda',
        projectIds: [
          'gammafest',
          'coffeeshop',
          'susenas',
          'olist',
          'gsmarena-psd',
          'commodity-ts',
        ],
      },
      {
        en: 'Benchmarking and data visualization',
        id: 'Benchmarking and visualisasi data',
        key: 'visualization',
        projectIds: ['deka', 'finsight', 'coffeeshop', 'susenas', 'minyakita', 'olist'],
      },
      {
        en: 'Stakeholder communication and leadership',
        id: 'Komunikasi dengan pemangku kepentingan and kepemimpinan',
        key: 'leadership',
        projectIds: ['deka', 'gammafest'],
      },
    ],
    projectIds: [
      'credit-risk-ka',
      'bank-insurance',
      'hiv-survival',
      'cox-heart',
      'boxcox-gdp',
      'stunting-sem',
    ],
  },
]

export const TECHNICAL_TOOLS: TechnicalTool[] = [
  // Languages and querying
  { id: 'python', name: 'Python', logo: 'python', category: 'language' },
  { id: 'r', name: 'R', logo: 'r', category: 'language' },
  { id: 'sql', name: 'SQL', logo: 'sql', category: 'language' },

  // Data and ML libraries
  { id: 'pandas', name: 'pandas', logo: 'pandas', category: 'library' },
  { id: 'numpy', name: 'NumPy', logo: 'numpy', category: 'library' },
  { id: 'scipy', name: 'SciPy', logo: 'scipy', category: 'library' },
  { id: 'scikit-learn', name: 'scikit-learn', logo: 'scikitlearn', category: 'library' },
  { id: 'xgboost', name: 'XGBoost', logo: 'xgboost', category: 'library' },
  { id: 'lightgbm', name: 'LightGBM', logo: 'lightgbm', category: 'library' },

  // BI and analytics software
  { id: 'powerbi', name: 'Power BI', logo: 'powerbi', category: 'software' },
  { id: 'tableau', name: 'Tableau', logo: 'tableau', category: 'software' },
  { id: 'excel', name: 'Microsoft Excel', logo: 'microsoftexcel', category: 'software' },
  { id: 'spss', name: 'IBM SPSS', logo: 'spss', category: 'software' },
  { id: 'streamlit', name: 'Streamlit', logo: 'streamlit', category: 'software' },

  // Databases, environments and platforms
  { id: 'postgresql', name: 'PostgreSQL', logo: 'postgresql', category: 'platform' },
  { id: 'rstudio', name: 'RStudio', logo: 'rstudio', category: 'platform' },
  { id: 'jupyter', name: 'Jupyter', logo: 'jupyter', category: 'platform' },
  { id: 'git', name: 'Git', logo: 'git', category: 'platform' },
  { id: 'docker', name: 'Docker', logo: 'docker', category: 'platform' },
  { id: 'redis', name: 'Redis', logo: 'redis', category: 'platform' },
]
