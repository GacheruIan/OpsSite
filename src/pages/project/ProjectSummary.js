import Avatar from "../../components/Avatar"
import { useFirestore } from "../../hooks/useFirestore"
import { useAuthContext } from "../../hooks/useAuthContext"
import './Project.css'

export default function ProjectSummary({ project}) {
const { deleteDocument } = useFirestore('projects') // useFirestore hook to delete documents collection*/
const { user } = useAuthContext() // get the current user from auth context 

console.log('Current user:', user);
console.log('Project creator:', project.createdBy);
console.log('User ID match:', user && user.uid === project.createdBy.id);

const handleClick = (e) => {
  deleteDocument(project.id)    
}   

  return (
    <div>
      <div className="project-summary">
        <h2 className="page-title">{project.name}</h2>
        <p>Created by <b><u>{project.createdBy.displayName}</u></b></p>
        <p className="due-date">
          Project due by {project.dueDate.toDate().toDateString()}
        </p>
        <p className="details">
          {project.details}
        </p>
        <h4>Project assigned to:</h4>
        <div className="assigned-users">
          {project.assignedUsersList.map(user => (
            <div key={user.id}>
              <Avatar src={user.photoURL} />
            </div>
          ))}
        </div>
        {user && user.uid === project.createdBy.id && (
          <button className="btn" onClick={handleClick}>Mark as Complete</button>
        )}
        {/* <button className="btn" onClick={handleClick}>Mark as Complete</button> */}
      </div>
    </div>
  )
} 