import { Link } from 'react-router-dom'
import { useAuthContext } from '../hooks/useAuthContext'
import { useLogout } from '../hooks/useLogout'
import './Navbar.css'
import Temple from '../assets/temple.png'

export default function Navbar() {
  const {logout, isPending} = useLogout() //useLogout hook to handle logout functionality
  const {user} = useAuthContext() //useAuthContext hook to access user authentication state
  return (
    <div className="navbar">
        <ul>
            <li className="logo">
                <img src={Temple} alt="dojo logo" />
            </li>

            { !user && (
                <>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/signup">Signup</Link></li>
                </>
            )}


            {user && (
              <li>
                {!isPending && <button className="btn" onClick={logout}>Logout</button>}
                {isPending && <button className="btn" disabled>Logging out...</button>}
              </li>

            )}
        </ul>
            <h2 className='opsite'>opsite </h2>
    </div>

  )
}
