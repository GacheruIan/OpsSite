import { useEffect, useState } from 'react'
import Select from 'react-select'
import { useCollection } from '../../hooks/useCollection'
import { timestamp } from '../../firebase/config' // import timestamp from firebase config
import { useAuthContext } from '../../hooks/useAuthContext'
import { useFirestore } from '../../hooks/useFirestore'
import { useHistory } from 'react-router-dom' // import useHistory for navigation
import './Create.css' // import styles for the Create component
import logo from "../../assets/temple.png" // import a logo image

// styles
import './Create.css'

const categories = [
  { value: 'design', label: 'Design' },
  { value: 'development', label: 'Development' },
  { value: 'testing', label: 'Testing' },
  { value: 'production', label: 'Production' }
]

export default function Create() {
  const { addDocument, response } = useFirestore('projects') // useFirestore hook to add documents
  const history = useHistory() // useHistory for navigation`
  const { documents } = useCollection('users')
  const [users, setUsers] = useState([])
  const { user } = useAuthContext() // get the current user from auth context
  // form field values
  const [name, setName] = useState('')
  const [details, setDetails] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [category, setCategory] = useState('')
  const [assignedUsers, setAssignedUsers] = useState([])
  const [formError, setFormError] = useState(null)
  

  useEffect(() => {
    if (documents) {
      const options = documents.map(user => {
        return {value: user.id, label: user.displayName}
      })
      setUsers(options) // set the users state with the options array 
    }
  }, [documents]) /*fire when documents change*/

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError(null)
    
    // Validate due date is in the future
    const selectedDate = new Date(dueDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0) // Reset time to start of day for accurate comparison
    
    if (selectedDate <= today) {
      setFormError('Due date must be in the future')
      return
    }
    
    if (!category) {
      setFormError('Please select a project category')
      return
    }
    if (assignedUsers.length < 1) {
      setFormError('Please assign the project to at least one user')
      return
  }

      const createdBy = {
        displayName: user.displayName,  // get the display name from the user context
        photoURL: user.photoURL, // get the photo URL from the user context
        id: user.uid // get the user ID from the user context 
      }

      const assignedUsersList = assignedUsers.map(selected => {
        const fullUser = documents.find(doc => doc.id === selected.value)
        return {
          displayName: fullUser.displayName,
          photoURL: fullUser.photoURL || null,
          id: fullUser.id
      }
    })

      const project = {
        name,
        details,
        dueDate: timestamp.fromDate(new Date(dueDate)),
        comments: [],
        category: category.value, // get the value from the selected category
        createdBy,
        assignedUsersList    
      }
    // Here you would typically send the project data to your backend or database
    // console.log(project)
 
    await addDocument(project) // call the addDocument function from useFirestore hook
    if (!response.error) {
      // reset form fields
      history.push('/dashboard') // navigate to the dashboard after successful creation
    }
  }

  return (
    <div className='create-container'>
      <div className="create-form">
      <h2 className="page-title">Create a New Project</h2>
      <p className="form-description">
        Fill out the form below to create a new project. Provide clear details to help your team understand the project requirements and objectives.
      </p>
      <form onSubmit={handleSubmit}>
        <label>
          <span>Project Name:</span>
          <input
            required
            type="text"
            onChange={(e) => setName(e.target.value)}
            value={name}
            placeholder="Enter a descriptive project name"
          />
          <small className="field-description">Choose a clear, descriptive name that reflects the project's purpose</small>
        </label>
        <label>
          <span>Project Details:</span>
          <textarea
            required
            onChange={(e) => setDetails(e.target.value)}
            value={details}
            placeholder="Describe the project scope, objectives, and key deliverables"
            rows="4"
          ></textarea>
          <small className="field-description">Provide comprehensive details about what the project aims to achieve</small>
        </label>
        <label>
          <span>Due Date:</span>
          <input
            required
            type="date"
            onChange={(e) => setDueDate(e.target.value)}
            value={dueDate}
            min={(() => {
              const tomorrow = new Date()
              tomorrow.setDate(tomorrow.getDate() + 1)
              return tomorrow.toISOString().split('T')[0]
            })()}
          />
          <small className="field-description">Set a realistic deadline for project completion (must be a future date)</small>
        </label>
        <label>
          <span>Project Category:</span>
          <Select
            classNamePrefix="react-select"
            onChange={(option) => setCategory(option)}
            options={categories}
            placeholder="Select a project category"
            isClearable
          />
          <small className="field-description">Choose the category that best describes your project type</small>
        </label>
        <label>
          <span>Assign Team Members:</span>
          <Select
            classNamePrefix="react-select"
            onChange={(option) => (setAssignedUsers(option))}
            options={users}
            isMulti
            placeholder="Select team members to assign to this project"
            isClearable
          />
          <small className="field-description">Select the team members who will work on this project</small>
        </label>

        <button className="btn">Create Project</button>
        {formError && <div className="error">{formError}</div>}
      </form>
    </div>
      <div className="create-logo">
    <img src={logo} alt="Dummy Logo" />
  </div>

    </div>
    
  )
} 