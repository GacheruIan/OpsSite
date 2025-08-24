import { BrowserRouter, Route, Switch, Redirect } from 'react-router-dom'
import { useAuthContext } from './hooks/useAuthContext'

// styles
import './App.css'

// pages & components
import Dashboard from './pages/dashboard/Dashboard'
import Create from './pages/create/Create'
import Tools from "./pages/tools/Tools";
import Reports from "./pages/reports/Reports";
import About from './pages/about/About'
import Home from './pages/home/Home'
import Login from './pages/login/Login'
import Signup from './pages/signup/Signup'
import ResetPassword from './pages/reset-password/ResetPassword'
import Project from './pages/project/Project'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import OnlineUsers from './components/OnlineUsers'

function App() {
  const { authIsReady, user } = useAuthContext()

  return (
    <div className="App">
      {authIsReady && ( //render our app if auth is ready
        // BrowserRouter is used to handle routing in the app
        <BrowserRouter>
          {user && <Sidebar />}
          <div className="container">
            <Navbar />
            <Switch>
              <Route exact path="/">
                {!user && <Redirect to="/login" />} {/* if not logged in, redirect to login */}
                {user && <Home />}
              </Route>
              <Route path="/dashboard">
                {!user && <Redirect to="/login" />}
                {user && <Dashboard />}
              </Route>
              <Route path="/create">
                {!user && <Redirect to="/login" />}
                {user && <Create />}
              </Route>
              <Route path="/home">
                {!user && <Redirect to="/login" />}
                {user && <Home />}
              </Route>
                <Route path="/about">
                {!user && <Redirect to="/login" />}
                {user && <About />}
              </Route>
              <Route path="/tools">
                {!user && <Redirect to="/login" />}
                {user && <Tools />}
              </Route>
              <Route path="/reports">
                {!user && <Redirect to="/login" />}
                {user && <Reports />}
              </Route>
              <Route path="/projects/:id">
                {!user && <Redirect to="/login" />}
                {user && <Project />}
              </Route>
              <Route path="/login">
                {user && <Redirect to="/" /> }
                {!user && <Login /> }
              </Route>
              <Route path="/signup">
                {user && <Redirect to="/" /> }
                {!user && <Signup /> }
              </Route>
              <Route path="/reset-password">
                {user && <Redirect to="/" /> }
                {!user && <ResetPassword /> }
              </Route>
            </Switch>
          </div>
          {user && <OnlineUsers />} 
        </BrowserRouter>
      )}
    </div>
  );
}

export default App 