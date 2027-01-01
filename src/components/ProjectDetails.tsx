import { PROJECTS_DATA } from '../data/projects'
import { Navigate } from '../hooks/usePortfolioLocation'
import { Locale } from '../types'
import CaseStudyView from './CaseStudyView'

export default function ProjectDetails({
  projectId, lang, navigate,
}: { projectId: string; lang: Locale; navigate: Navigate }) {
  const project = PROJECTS_DATA.find(item => item.id === projectId)
  return <CaseStudyView project={project} lang={lang} navigate={navigate} />
}
