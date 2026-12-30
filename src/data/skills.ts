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
    en: 'Predictive & Decision Intelligence',
    id: 'Predictive & Decision Intelligence',
  },
  shortLabel: {
    en: 'Unique Intersection',
    id: 'Irisan Unik',
  },
  meaning: {
    en: 'Combining statistical rigor, reliable data pipelines, and risk context so predictive models directly guide real business decisions.',
    id: 'Memadukan ketepatan statistik, pipeline data yang andal, dan konteks risiko agar model prediktif langsung mendukung keputusan nyata.',
  },
  directionNote: {
    en: 'Current core: Statistical Modeling, Forecasting, and Data Engineering. Expanding into MLOps and Macroeconomic Risk.',
    id: 'Kekuatan utama saat ini: Pemodelan Statistik, Peramalan, dan Data Engineering. Berkembang ke arah MLOps dan Risiko Makroekonomi.',
  },
  multiplierLabel: { en: 'Multiplier', id: 'Penguat' },
  multiplierTraits: {
    en: 'Communication · Presentation · Leadership',
    id: 'Komunikasi · Presentasi · Kepemimpinan',
  },
  multiplierOutcome: { en: 'Business Impact', id: 'Dampak Bisnis' },
  projectIds: ['gammafest', 'deka', 'commodity-ts', 'finsight'],
  subskillKeys: ['forecasting', 'bayesian', 'etl', 'risk', 'leadership'],
} as const

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'statistical-science',
    label: { en: 'Statistical Science', id: 'Sains Statistika' },
    intersection: {
      en: 'Building valid statistical models, time-series forecasts, and uncertainty estimates rather than relying on black-box predictions.',
      id: 'Membangun model statistik yang valid, peramalan deret waktu, dan estimasi ketidakpastian melampaui sekadar prediksi black-box.',
    },
    subskills: [
      {
        en: 'Time series & forecasting',
        id: 'Deret waktu & peramalan',
        key: 'forecasting',
        projectIds: ['commodity-ts'],
      },
      {
        en: 'Bayesian & spatial modeling',
        id: 'Pemodelan Bayesian & spasial',
        key: 'bayesian',
        projectIds: ['bayesian-spatial'],
      },
      {
        en: 'Hypothesis testing & inference',
        id: 'Pengujian hipotesis & inferensi',
        key: 'inference',
        projectIds: [
          'consulting-anova',
          'cox-heart',
          'hiv-survival',
          'boxcox-gdp',
        ],
      },
      {
        en: 'Model assumptions & diagnostics',
        id: 'Asumsi & diagnostik model',
        key: 'diagnostics',
        projectIds: [
          'consulting-anova',
          'boxcox-gdp',
          'hiv-survival',
          'cox-heart',
        ],
      },
      {
        en: 'Statistical ML & optimization',
        id: 'ML statistik & optimisasi',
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
    label: { en: 'Data & ML Engineering', id: 'Rekayasa Data & ML' },
    intersection: {
      en: 'Turning messy raw sources into reliable ETL pipelines, relational databases, engineered features, and self-service analytical dashboards.',
      id: 'Mengubah data mentah menjadi pipeline ETL yang andal, database relasional, fitur terstruktur, dan dashboard analitis mandiri.',
    },
    subskills: [
      {
        en: 'ETL & data pipelines',
        id: 'ETL & pipeline data',
        key: 'etl',
        projectIds: ['deka', 'finsight', 'susenas'],
      },
      {
        en: 'SQL & relational databases',
        id: 'SQL & database relasional',
        key: 'sql',
        projectIds: ['deka'],
      },
      {
        en: 'Data cleaning & feature engineering',
        id: 'Pembersihan data & rekayasa fitur',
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
        en: 'Python & R workflows',
        id: 'Alur kerja Python & R',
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
    projectIds: ['deka', 'finsight', 'gammafest', 'susenas', 'gsmarena-psd'],
  },
  {
    id: 'risk-decision',
    label: { en: 'Risk & Decision Analytics', id: 'Analitik Risiko & Keputusan' },
    intersection: {
      en: 'Quantifying credit risk, churn, survival patterns, and market trade-offs to turn analytical outputs into concrete recommendations.',
      id: 'Mengukur risiko kredit, churn, pola ketahanan, dan dinamika pasar agar hasil analisis menjadi rekomendasi keputusan yang nyata.',
    },
    subskills: [
      {
        en: 'Credit & survival risk',
        id: 'Risiko kredit & survival',
        key: 'risk',
        projectIds: ['credit-risk-ka', 'hiv-survival', 'cox-heart', 'finsight'],
      },
      {
        en: 'Multivariate & market analysis',
        id: 'Analisis multivariat & pasar',
        key: 'multivariate',
        projectIds: ['coffeeshop', 'stunting-sem', 'minyakita'],
      },
      {
        en: 'Exploratory & economic analysis',
        id: 'Analisis eksploratif & ekonomi',
        key: 'eda',
        projectIds: [
          'gammafest',
          'coffeeshop',
          'susenas',
          'gsmarena-psd',
          'commodity-ts',
        ],
      },
      {
        en: 'Decision benchmarking & visuals',
        id: 'Benchmarking & visualisasi keputusan',
        key: 'visualization',
        projectIds: ['deka', 'finsight', 'coffeeshop', 'susenas', 'minyakita'],
      },
      {
        en: 'Stakeholder communication & leadership',
        id: 'Komunikasi stakeholder & kepemimpinan',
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
  // Languages & querying
  { id: 'python', name: 'Python', logo: 'python', category: 'language' },
  { id: 'r', name: 'R', logo: 'r', category: 'language' },
  { id: 'sql', name: 'SQL', logo: 'sql', category: 'language' },

  // Data & ML libraries
  { id: 'pandas', name: 'pandas', logo: 'pandas', category: 'library' },
  { id: 'numpy', name: 'NumPy', logo: 'numpy', category: 'library' },
  { id: 'scipy', name: 'SciPy', logo: 'scipy', category: 'library' },
  { id: 'scikit-learn', name: 'scikit-learn', logo: 'scikitlearn', category: 'library' },
  { id: 'xgboost', name: 'XGBoost', logo: 'xgboost', category: 'library' },
  { id: 'lightgbm', name: 'LightGBM', logo: 'lightgbm', category: 'library' },

  // BI & analytics software
  { id: 'powerbi', name: 'Power BI', logo: 'powerbi', category: 'software' },
  { id: 'tableau', name: 'Tableau', logo: 'tableau', category: 'software' },
  { id: 'excel', name: 'Microsoft Excel', logo: 'microsoftexcel', category: 'software' },
  { id: 'spss', name: 'IBM SPSS', logo: 'spss', category: 'software' },
  { id: 'streamlit', name: 'Streamlit', logo: 'streamlit', category: 'software' },

  // Databases, environments & platforms
  { id: 'postgresql', name: 'PostgreSQL', logo: 'postgresql', category: 'platform' },
  { id: 'rstudio', name: 'RStudio', logo: 'rstudio', category: 'platform' },
  { id: 'jupyter', name: 'Jupyter', logo: 'jupyter', category: 'platform' },
  { id: 'git', name: 'Git', logo: 'git', category: 'platform' },
  { id: 'docker', name: 'Docker', logo: 'docker', category: 'platform' },
  { id: 'redis', name: 'Redis', logo: 'redis', category: 'platform' },
]
