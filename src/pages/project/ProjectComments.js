import { useState, useEffect } from "react"
import { timestamp } from "../../firebase/config"
import { useAuthContext } from "../../hooks/useAuthContext"
import { useFirestore } from "../../hooks/useFirestore"
import Avatar from "../../components/Avatar"
import './Project.css'

export default function ProjectComments({ project }) {
  const { user } = useAuthContext()
  const { updateDocument, response } = useFirestore('projects')
  const [newComment, setNewComment] = useState('')
  const [message, setMessage] = useState('')

  // Monitor response for success/error messages
  useEffect(() => {
    if (response.success) {
      setMessage('Comment added successfully!')
      setTimeout(() => setMessage(''), 3000)
    }
    if (response.error) {
      setMessage(`Error: ${response.error}`)
      setTimeout(() => setMessage(''), 5000)
    }
  }, [response.success, response.error])

  const handleSubmit = async (e) => {
    e.preventDefault();

    const commentToAdd = {
      displayName: user.displayName,
      photoURL: user.photoURL,
      content: newComment,
      createdAt: timestamp.fromDate(new Date()),
      id: Math.random()
    }

    console.log('Adding comment:', commentToAdd)
    console.log('Project ID:', project.id)
    console.log('Current comments:', project.comments)

    // Add the new comment to the project's comments array
    const updatedComments = [...(project.comments || []), commentToAdd]
    
    console.log('Updated comments array:', updatedComments)
    
    // Update the project document with the new comments array
    const result = await updateDocument(project.id, { comments: updatedComments })
    
    console.log('Update result:', result)
    
    // Clear the form if update was successful
    if (result) {
      setNewComment('')
    }
  }

  return (
    <div className="project-comments">
      <h4>Project Comments</h4>

      <form className="add-comment" onSubmit={handleSubmit}>
        <label>
          <span>Add new comment:</span>
          <textarea 
            onChange={(e) => setNewComment(e.target.value)}
            value={newComment}
            required
          ></textarea>
        </label>
        <button className="btn" disabled={response.isPending}>
          {response.isPending ? 'Adding Comment...' : 'Add Comment'}
        </button>
        {message && (
          <p className={response.error ? 'error' : 'success'}>
            {message}
          </p>
        )}
      </form>

      {/* Display existing comments */}
      <div className="comments-list">
        {project.comments && project.comments.length > 0 ? (
          project.comments.map((comment, index) => (
            <div key={comment.id} className="comment">
              <div className="comment-avatar">
                <Avatar src={comment.photoURL} />
              </div>
              <div className="comment-content-wrapper">
                <div className="comment-header">
                  <span className="comment-author">{comment.displayName}</span>
                  <span className="comment-date">
                    {comment.createdAt.toDate().toLocaleDateString()}
                  </span>
                </div>
                <div className="comment-content">{comment.content}</div>
              </div>
            </div>
          ))
        ) : (
          <p>No comments yet. Be the first to comment!</p>
        )}
      </div>
    </div>
  )
}