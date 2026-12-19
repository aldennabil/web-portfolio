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

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'data-science',
    label: { en: 'Data Science & ML', id: 'Data Science & ML' },
    intersection: {
      en: 'Statistical thinking meets predictive modeling: preparing data, engineering features, and interpreting patterns before choosing a model.',
      id: 'Penalaran statistik bertemu pemodelan prediktif: menyiapkan data, merekayasa fitur, dan menafsirkan pola sebelum memilih model.',
    },
    subskills: [
      {
        en: 'Time series & forecasting',
        id: 'Deret waktu & peramalan',
        key: 'forecasting',
        projectIds: ['commodity-ts'],
      },
      {
        en: 'Exploratory data analysis',
        id: 'Analisis data eksploratif',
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
        en: 'Classification & model evaluation',
        id: 'Klasifikasi & evaluasi model',
        key: 'classification',
        projectIds: ['gammafest', 'bank-insurance', 'agrimine'],
      },
      {
        en: 'Python & R',
        id: 'Python & R',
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
    projectIds: ['gammafest', 'commodity-ts'],
  },
  {
    id: 'statistics-risk',
    label: { en: 'Statistics & Risk', id: 'Statistika & Risiko' },
    intersection: {
      en: 'Inference meets decision context: examining assumptions, uncertainty, and multivariate relationships rather than relying on a single prediction.',
      id: 'Inferensi bertemu konteks keputusan: mengkaji asumsi, ketidakpastian, dan hubungan multivariat, melampaui satu angka prediksi.',
    },
    subskills: [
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
        en: 'Bayesian reasoning',
        id: 'Penalaran Bayesian',
        key: 'bayesian',
        projectIds: ['bayesian-spatial'],
      },
      {
        en: 'Multivariate analysis',
        id: 'Analisis multivariat',
        key: 'multivariate',
        projectIds: ['coffeeshop', 'stunting-sem', 'minyakita'],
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
        en: 'Uncertainty & risk interpretation',
        id: 'Interpretasi ketidakpastian & risiko',
        key: 'risk',
        projectIds: ['credit-risk-ka', 'hiv-survival', 'cox-heart', 'finsight'],
      },
    ],
    projectIds: ['bayesian-spatial', 'consulting-anova'],
  },
  {
    id: 'bi-systems',
    label: { en: 'BI & Data Systems', id: 'BI & Sistem Data' },
    intersection: {
      en: 'Data workflows meet stakeholder needs: building ETL and dashboards while coordinating people, requirements, and analytical delivery.',
      id: 'Alur data bertemu kebutuhan pengguna: membangun ETL dan dashboard sambil mengoordinasikan tim, kebutuhan, dan penyampaian analisis.',
    },
    subskills: [
      {
        en: 'ETL & data preparation',
        id: 'ETL & persiapan data',
        key: 'etl',
        projectIds: ['deka', 'finsight', 'susenas'],
      },
      {
        en: 'SQL & database workflows',
        id: 'SQL & alur database',
        key: 'sql',
        projectIds: ['deka'],
      },
      {
        en: 'Dashboard development',
        id: 'Pengembangan dashboard',
        key: 'dashboards',
        projectIds: ['deka', 'finsight', 'susenas'],
      },
      {
        en: 'Analytical visualization',
        id: 'Visualisasi analitis',
        key: 'visualization',
        projectIds: ['deka', 'finsight', 'coffeeshop', 'susenas', 'minyakita'],
      },
      {
        en: 'Stakeholder communication & team leadership',
        id: 'Komunikasi pengguna & kepemimpinan tim',
        key: 'leadership',
        projectIds: ['deka', 'gammafest'],
      },
    ],
    projectIds: ['deka', 'finsight', 'coffeeshop'],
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
