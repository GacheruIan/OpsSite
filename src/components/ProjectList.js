import { Link } from 'react-router-dom'
import Avatar from './Avatar'
import './ProjectList.css'

export default function ProjectList({ projects }) {
  return (
    <div className='project-list'>
        {projects.length === 0 && <p>No projects to load...</p>}

        {projects.map(project => (
          <Link to={`/projects/${project.id }`} key={project.id}>
            <h4>{project.name}</h4>
            <p>Due by {project.dueDate.toDate().toDateString()}</p>
            <div className='assigned-to'>
                <ul>
                    {project.assignedUsersList.map(user => (
                        <li key={user.photoURL}>
                            <Avatar src={user.photoURL} />
                        </li>          
                ))}
                </ul>
            </div>
            
            {/* Comment indicator */}
            {project.comments && project.comments.length > 0 && (
              <div className="comment-indicator">
                <span className="comment-badge">
                  {project.comments.length} comment{project.comments.length !== 1 ? 's' : ''}
                </span>
                {project.comments.length > 0 && (
                  <span className="new-comment-alert">
                    New comment added
                  </span>
                )}
              </div>
            )}
          </Link>
        ))}
    </div>
  )
}
