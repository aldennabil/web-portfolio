export type PageView = 'home' | 'projects' | 'activities' | 'blog';

export interface Profile {
  fullName: string;
  roleTitle: string;
  tagline: string;
  university: string;
  degree: string;
  gpa: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  instagram?: string;
  medium: string;
  resumePath: string;
  avatarPath: string;
}

export interface TechnicalTool {
  id: string;
  name: string;
  logo: string;
  category: 'language' | 'library' | 'software' | 'platform';
}

export interface BlogPost {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  date: string;
  readingMinutes: number;
  tags: string[];
  body: LocalizedText;
}

export interface ProjectArtifacts {
  paperUrl?: string;
  rReportUrl?: string;
  posterUrl?: string;
  slidesUrl?: string;
  notebookUrl?: string;
  datasetUrl?: string;
  extraUrls?: Array<{ label: string; url: string; icon?: string }>;
}

export interface Project {
  id: string;
  title: string;
  category: 'Predictive ML' | 'BI and Analytics' | 'Financial Analytics' | 'Market Intelligence' | 'Decision Science and Risk' | 'Econometrics' | 'Statistical Research' | 'Biostatistics';
  period: string;
  award?: string;
  image?: string;
  formulaBadge?: string;
  summary: string;
  summaryId?: string;
  problem: string;
  methodology: string;
  results: string;
  urgency?: string;
  dataScope?: string;
  tags: string[];
  githubUrl?: string;
  paperUrl?: string;
  demoUrl?: string;
  gallery?: string[];
  artifacts?: ProjectArtifacts;
  portfolio?: ProjectEditorial;
}

export type ProjectCard = Pick<Project,
  'id' | 'title' | 'period' | 'category' | 'image' | 'tags' | 'summary' | 'summaryId'
> & { hasFigures?: boolean; portfolio?: Pick<ProjectEditorial,
  'summary' | 'status' | 'contribution' | 'competencyIds' | 'spotlightOrder'
> }

export type Locale = 'en' | 'id';
export interface LocalizedText { en: string; id?: string }
export interface PublicClaim {
  statement: LocalizedText;
  status: 'verified' | 'estimated';
  publicUrl?: string;
}
export interface ProjectEditorial {
  spotlightOrder?: number;
  status: LocalizedText;
  summary: LocalizedText;
  contribution?: LocalizedText;
  teamContribution?: LocalizedText;
  problem?: LocalizedText;
  methodology?: LocalizedText;
  results?: LocalizedText;
  limitations?: LocalizedText;
  caption?: LocalizedText;
  interpretation?: LocalizedText;
  figures?: Array<LocalizedText & { file: string }>;
  image?: string;
  competencyIds: string[];
  claims?: PublicClaim[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: number;
  category: string;
  tags?: string[];
  image: string;
  pdfUrl?: string;
  isFeatured?: boolean;
  featuredBadge?: string;
  openImageOnly?: boolean;
}

export interface MediaSlide {
  src: string;
  srcSet?: string;
  alt: string;
  altId?: string;
}

interface IndonesianEntry {
  role: string;
  organization?: string;
  period?: string;
  summary: string;
  highlights: string[];
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
  indonesian?: IndonesianEntry;
  badgeText: string;
  badgeGradient: string;
  logo?: string;
  image?: string;
  imageAlt?: string;
  images?: MediaSlide[];
  gallery?: string[];
}

export interface Activity {
  id: string;
  role: string;
  organization: string;
  period: string;
  startDate: string; // YYYY-MM for chronological ordering
  category: 'teaching' | 'organization' | 'committee';
  summary: string;
  highlights: string[];
  indonesian?: IndonesianEntry;
  image?: string;
  imageAlt?: string;
  images?: MediaSlide[];
  logo?: string;
}
