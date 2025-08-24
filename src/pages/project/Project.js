import { useParams, useHistory } from "react-router-dom"
import { useDocument } from '../../hooks/useDocument'

// components
import ProjectComments from "./ProjectComments"
import ProjectSummary from "./ProjectSummary"

// styles
import './Project.css'

export default function Project() {
  const { id } = useParams()
  const history = useHistory()
  const { document, error } = useDocument('projects', id)

  const handleGoBack = () => {
    history.push('/dashboard')
  }

  if (error) {
    return <div className="error">{error}</div>
  }
  if (!document) {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className="project-details">
      <div className="project-header">
        <button onClick={handleGoBack} className="btn back-btn">
          ← Back to Dashboard
        </button>
      </div>
      <ProjectSummary project={document} />
      <ProjectComments project={document} />
    </div>
  )
}