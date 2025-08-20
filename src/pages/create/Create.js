import { useEffect, useState } from 'react'
import Select from 'react-select'
import { useCollection } from '../../hooks/useCollection'
import { timestamp } from '../../firebase/config' // import timestamp from firebase config
import { useAuthContext } from '../../hooks/useAuthContext'
import { useFirestore } from '../../hooks/useFirestore'
import { useHistory } from 'react-router-dom' // import useHistory for navigation
import './Create.css' // import styles for the Create component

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
      history.push('/') // navigate to the home page after successful creation
    }
  }

  return (
    <div className="create-form">
      <h2 className="page-title">Create a new Project</h2>
      <form onSubmit={handleSubmit}>
        <label>
          <span>Project name:</span>
          <input
            required
            type="text"
            onChange={(e) => setName(e.target.value)}
            value={name}
          />
        </label>
        <label>
          <span>Project Details:</span>
          <textarea
            required
            onChange={(e) => setDetails(e.target.value)}
            value={details}
          ></textarea>
        </label>
        <label>
          <span>Set due date:</span>
          <input
            required
            type="date"
            onChange={(e) => setDueDate(e.target.value)}
            value={dueDate}
          />
        </label>
        <label>
          <span>Project category:</span>
          <Select
            classNamePrefix="react-select"
            onChange={(option) => setCategory(option)}
            options={categories}/*array of objects*/
 
             />
        </label>
        <label>
          <span>Assign to:</span>
          <Select
            classNamePrefix="react-select"
            onChange={(option) => (setAssignedUsers(option))}
            options={users} // This should be replaced with actual user options
            isMulti // allows multiple selections
          />
        </label>

        <button className="btn">Add Project</button>
        {formError && <div className="error">{formError}</div>}
      </form>
    </div>
  )
} 