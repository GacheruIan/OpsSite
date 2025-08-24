import { NavLink } from 'react-router-dom'
import './Sidebar.css'
import DashboardIcon from '../assets/dashboard_icon.svg'
import  HomeIcon from '../assets/home.svg'
import  AboutIcon from '../assets/about.svg'
import AddIcon from '../assets/add_icon.svg'
import ToolsIcon from '../assets/tools.svg'
import ReportsIcon from '../assets/activity_icon.svg'
import Avatar from './Avatar'
import { useAuthContext } from '../hooks/useAuthContext'

export default function Sidebar() {
    const { user } = useAuthContext() // Access user 
  return (
    <div className="sidebar">
        <div className="sidebar-content">
             <div className="user">
                <Avatar src={user.photoURL}/>
                <p>Hey {user.displayName}</p>
             </div>
             <nav className="links">
                <ul>
                    <li>
                        <NavLink to="/dashboard">
                            <img src={DashboardIcon} alt="dashboard icon" width={40} />
                            <span>Dashboard</span>
                        </NavLink>

                        ----------------------------
                         <NavLink to="/home">
                            <img src={HomeIcon} alt="Home page icon" width={40}/>
                            <span>Home page</span>
                        </NavLink>
                         <NavLink to="/about">
                            <img src={AboutIcon} alt="About page icon"width={40} />
                            <span>About Us</span>
                        </NavLink>
                        <NavLink to="/tools">
                            <img src={ToolsIcon} alt="Tools page icon"width={40}/>
                            <span>Tech & Tools</span>
                        </NavLink>
                        <NavLink to="/reports">
                            <img src={ReportsIcon} alt="Reports page icon" width={40}/>
                            <span>Reports</span>
                        </NavLink>
                        ----------------------------
                         <NavLink to="/create">
                            <img src={AddIcon} alt="add project icon" />
                            <span>New Project</span>
                        </NavLink>

                    </li>
                </ul>
             </nav>
        </div>
    </div>
  )
}
